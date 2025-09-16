<?php

return [
    'name' => 'Task Manager API',
    'version' => '1.0.0',
    'debug' => true,
    
    'database' => [
        'host' => $_ENV['DB_HOST'] ?? 'mysql',
        'port' => $_ENV['DB_PORT'] ?? 3306,
        'database' => $_ENV['DB_DATABASE'] ?? 'taskmanager',
        'username' => $_ENV['DB_USERNAME'] ?? 'root',
        'password' => $_ENV['DB_PASSWORD'] ?? 'password',
    ],
    
    'cors' => [
        'allowed_origins' => ['http://localhost:5173'],
        'allowed_methods' => ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        'allowed_headers' => ['Content-Type', 'Authorization'],
    ],
];