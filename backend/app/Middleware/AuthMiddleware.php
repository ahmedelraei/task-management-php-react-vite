<?php

namespace App\Middleware;

use App\Models\User;

class AuthMiddleware {
    
    public static function authenticate() {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? '';
        
        if (!$authHeader || strpos($authHeader, 'Bearer ') !== 0) {
            http_response_code(401);
            echo json_encode(['error' => 'Unauthorized - No token provided']);
            exit();
        }
        
        $token = substr($authHeader, 7);
        $userModel = new User();
        $user = $userModel->verifyToken($token);
        
        if (!$user) {
            http_response_code(401);
            echo json_encode(['error' => 'Unauthorized - Invalid token']);
            exit();
        }
        
        return $user;
    }
    
    public static function requireManager() {
        $user = self::authenticate();
        
        if ($user['role'] !== 'manager') {
            http_response_code(403);
            echo json_encode(['error' => 'Access denied - Manager role required']);
            exit();
        }
        
        return $user;
    }
}