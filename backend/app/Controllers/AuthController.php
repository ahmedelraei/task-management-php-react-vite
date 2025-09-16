<?php

namespace App\Controllers;

use App\Models\User;
use Exception;

class AuthController {
    private $userModel;
    
    public function __construct() {
        $this->userModel = new User();
    }
    
    public function register() {
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$input || !isset($input['email']) || !isset($input['password'])) {
            http_response_code(400);
            return ['error' => 'Email and password are required'];
        }
        
        $email = filter_var($input['email'], FILTER_VALIDATE_EMAIL);
        if (!$email) {
            http_response_code(400);
            return ['error' => 'Invalid email format'];
        }
        
        if (strlen($input['password']) < 6) {
            http_response_code(400);
            return ['error' => 'Password must be at least 6 characters'];
        }
        
        $role = isset($input['role']) && in_array($input['role'], ['user', 'manager']) ? $input['role'] : 'user';
        
        // Check if user already exists
        if ($this->userModel->findByEmail($email)) {
            http_response_code(409);
            return ['error' => 'User already exists'];
        }
        
        try {
            $user = $this->userModel->create($email, $input['password'], $role);
            $token = $this->userModel->generateToken($user['id']);
            
            return [
                'user' => $user,
                'token' => $token
            ];
        } catch (Exception $e) {
            error_log("Registration failed: " . $e->getMessage());
            http_response_code(500);
            return ['error' => 'Registration failed: ' . $e->getMessage()];
        }
    }
    
    public function login() {
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$input || !isset($input['email']) || !isset($input['password'])) {
            http_response_code(400);
            return ['error' => 'Email and password are required'];
        }
        
        $user = $this->userModel->verifyPassword($input['email'], $input['password']);
        
        if (!$user) {
            http_response_code(401);
            return ['error' => 'Invalid credentials'];
        }
        
        $token = $this->userModel->generateToken($user['id']);
        
        return [
            'user' => $user,
            'token' => $token
        ];
    }
    
    public function user() {
        $user = $this->getCurrentUser();
        
        if (!$user) {
            http_response_code(401);
            return ['error' => 'Unauthorized'];
        }
        
        return ['user' => $user];
    }
    
    public function users() {
        $user = $this->getCurrentUser();
        
        if (!$user || $user['role'] !== 'manager') {
            http_response_code(403);
            return ['error' => 'Access denied. Manager role required.'];
        }
        
        try {
            $users = $this->userModel->getAllUsers();
            return ['users' => $users];
        } catch (Exception $e) {
            http_response_code(500);
            return ['error' => 'Failed to fetch users'];
        }
    }
    
    private function getCurrentUser() {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? '';
        
        if (!$authHeader || strpos($authHeader, 'Bearer ') !== 0) {
            return null;
        }
        
        $token = substr($authHeader, 7);
        return $this->userModel->verifyToken($token);
    }
}