<?php

namespace App\Models;

use App\Services\Database;
use PDOException;

class User {
    private $db;
    
    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }
    
    public function create($email, $password, $role = 'user') {
        try {
            $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
            
            $stmt = $this->db->prepare("INSERT INTO users (email, password, role) VALUES (?, ?, ?)");
            $stmt->execute([$email, $hashedPassword, $role]);
            
            return $this->findById($this->db->lastInsertId());
        } catch (PDOException $e) {
            error_log("User creation failed: " . $e->getMessage());
            throw $e;
        }
    }
    
    public function findByEmail($email) {
        $stmt = $this->db->prepare("SELECT * FROM users WHERE email = ?");
        $stmt->execute([$email]);
        return $stmt->fetch();
    }
    
    public function findById($id) {
        $stmt = $this->db->prepare("SELECT id, email, role, created_at, updated_at FROM users WHERE id = ?");
        $stmt->execute([$id]);
        return $stmt->fetch();
    }
    
    public function getAllUsers() {
        $stmt = $this->db->prepare("SELECT id, email, role, created_at FROM users ORDER BY email");
        $stmt->execute();
        return $stmt->fetchAll();
    }
    
    public function verifyPassword($email, $password) {
        $stmt = $this->db->prepare("SELECT * FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch();
        
        if ($user && password_verify($password, $user['password'])) {
            unset($user['password']);
            return $user;
        }
        
        return false;
    }
    
    public function generateToken($userId) {
        return base64_encode($userId . ':' . time() . ':' . bin2hex(random_bytes(16)));
    }
    
    public function verifyToken($token) {
        $decoded = base64_decode($token);
        $parts = explode(':', $decoded);
        
        if (count($parts) !== 3) {
            return false;
        }
        
        $userId = $parts[0];
        $timestamp = $parts[1];
        
        // Token expires after 24 hours
        if (time() - $timestamp > 86400) {
            return false;
        }
        
        return $this->findById($userId);
    }
}