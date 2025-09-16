<?php

namespace App\Services;

use PDO;
use PDOException;

class Database {
    private static $instance = null;
    private $connection;
    
    private function __construct() {
        $host = $_ENV['DB_HOST'] ?? 'mysql';
        $dbname = $_ENV['DB_DATABASE'] ?? 'taskmanager';
        $username = $_ENV['DB_USERNAME'] ?? 'root';
        $password = $_ENV['DB_PASSWORD'] ?? 'password';
        
        // Wait for MySQL to be ready
        $maxRetries = 30;
        $retryCount = 0;
        
        while ($retryCount < $maxRetries) {
            try {
                $this->connection = new PDO(
                    "mysql:host=$host;dbname=$dbname;charset=utf8mb4",
                    $username,
                    $password,
                    [
                        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                        PDO::ATTR_EMULATE_PREPARES => false,
                    ]
                );
                break;
            } catch (PDOException $e) {
                $retryCount++;
                if ($retryCount >= $maxRetries) {
                    error_log("Database connection failed after $maxRetries attempts: " . $e->getMessage());
                    die(json_encode(['error' => 'Database connection failed']));
                }
                sleep(2);
            }
        }
    }
    
    public static function getInstance() {
        if (self::$instance === null) {
            self::$instance = new self();
        }
        return self::$instance;
    }
    
    public function getConnection() {
        return $this->connection;
    }
    
    public function createTables() {
        $createUsersTable = "
        CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            role ENUM('user', 'manager') DEFAULT 'user',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        )";

        $createTasksTable = "
        CREATE TABLE IF NOT EXISTS tasks (
            id INT AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(255) NOT NULL,
            description TEXT,
            due_date DATE NOT NULL,
            priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
            is_completed BOOLEAN DEFAULT FALSE,
            creator_id INT NOT NULL,
            assignee_id INT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            FOREIGN KEY (creator_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (assignee_id) REFERENCES users(id) ON DELETE CASCADE
        )";

        try {
            $this->connection->exec($createUsersTable);
            $this->connection->exec($createTasksTable);
            
            // Add role column to existing users table if it doesn't exist
            $checkRoleColumn = "SHOW COLUMNS FROM users LIKE 'role'";
            $result = $this->connection->query($checkRoleColumn);
            
            if ($result->rowCount() == 0) {
                $addRoleColumn = "ALTER TABLE users ADD COLUMN role ENUM('user', 'manager') DEFAULT 'user' AFTER password";
                $this->connection->exec($addRoleColumn);
                error_log("Added role column to users table");
            }
            
        } catch (PDOException $e) {
            error_log("Database setup failed: " . $e->getMessage());
        }
    }
}