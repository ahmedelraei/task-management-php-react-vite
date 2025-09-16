<?php

namespace App\Controllers;

use App\Models\Task;
use App\Models\User;
use Exception;

class TaskController {
    private $taskModel;
    private $userModel;
    
    public function __construct() {
        $this->taskModel = new Task();
        $this->userModel = new User();
    }
    
    public function index() {
        $user = $this->getCurrentUser();
        if (!$user) {
            http_response_code(401);
            return ['error' => 'Unauthorized'];
        }
        
        $tasks = $this->taskModel->findByAssigneeId($user['id']);
        return ['tasks' => $tasks];
    }
    
    public function all() {
        $user = $this->getCurrentUser();
        if (!$user || $user['role'] !== 'manager') {
            http_response_code(403);
            return ['error' => 'Access denied. Manager role required.'];
        }
        
        try {
            $tasks = $this->taskModel->findAllTasks();
            return ['tasks' => $tasks];
        } catch (Exception $e) {
            http_response_code(500);
            return ['error' => 'Failed to fetch tasks'];
        }
    }
    
    public function store() {
        $user = $this->getCurrentUser();
        if (!$user) {
            http_response_code(401);
            return ['error' => 'Unauthorized'];
        }
        
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$this->validateTaskInput($input)) {
            http_response_code(400);
            return ['error' => 'Invalid input data'];
        }
        
        // Find assignee by email
        $assignee = $this->taskModel->findUserByEmail($input['assignee_email']);
        if (!$assignee) {
            http_response_code(400);
            return ['error' => 'Assignee email not found'];
        }
        
        $taskData = [
            'title' => $input['title'],
            'description' => $input['description'] ?? '',
            'due_date' => $input['due_date'],
            'priority' => $input['priority'] ?? 'medium',
            'creator_id' => $user['id'],
            'assignee_id' => $assignee['id']
        ];
        
        try {
            $task = $this->taskModel->create($taskData);
            return ['task' => $task];
        } catch (Exception $e) {
            http_response_code(500);
            return ['error' => 'Failed to create task'];
        }
    }
    
    public function update($id) {
        $user = $this->getCurrentUser();
        if (!$user) {
            http_response_code(401);
            return ['error' => 'Unauthorized'];
        }
        
        $task = $this->taskModel->findById($id);
        if (!$task) {
            http_response_code(404);
            return ['error' => 'Task not found'];
        }
        
        // Only assignee or creator can update
        if ($task['assignee_id'] != $user['id'] && $task['creator_id'] != $user['id']) {
            http_response_code(403);
            return ['error' => 'Access denied'];
        }
        
        $input = json_decode(file_get_contents('php://input'), true);
        
        if (!$this->validateTaskInput($input)) {
            http_response_code(400);
            return ['error' => 'Invalid input data'];
        }
        
        // Find assignee by email
        $assignee = $this->taskModel->findUserByEmail($input['assignee_email']);
        if (!$assignee) {
            http_response_code(400);
            return ['error' => 'Assignee email not found'];
        }
        
        $taskData = [
            'title' => $input['title'],
            'description' => $input['description'] ?? '',
            'due_date' => $input['due_date'],
            'priority' => $input['priority'] ?? 'medium',
            'assignee_id' => $assignee['id']
        ];
        
        try {
            $task = $this->taskModel->update($id, $taskData);
            return ['task' => $task];
        } catch (Exception $e) {
            http_response_code(500);
            return ['error' => 'Failed to update task'];
        }
    }
    
    public function destroy($id) {
        $user = $this->getCurrentUser();
        if (!$user) {
            http_response_code(401);
            return ['error' => 'Unauthorized'];
        }
        
        $task = $this->taskModel->findById($id);
        if (!$task) {
            http_response_code(404);
            return ['error' => 'Task not found'];
        }
        
        // Only assignee or creator can delete
        if ($task['assignee_id'] != $user['id'] && $task['creator_id'] != $user['id']) {
            http_response_code(403);
            return ['error' => 'Access denied'];
        }
        
        try {
            $this->taskModel->delete($id);
            return ['message' => 'Task deleted successfully'];
        } catch (Exception $e) {
            http_response_code(500);
            return ['error' => 'Failed to delete task'];
        }
    }
    
    public function toggleComplete($id) {
        $user = $this->getCurrentUser();
        if (!$user) {
            http_response_code(401);
            return ['error' => 'Unauthorized'];
        }
        
        $task = $this->taskModel->findById($id);
        if (!$task) {
            http_response_code(404);
            return ['error' => 'Task not found'];
        }
        
        // Only assignee can toggle completion
        if ($task['assignee_id'] != $user['id']) {
            http_response_code(403);
            return ['error' => 'Only assignee can toggle task completion'];
        }
        
        try {
            $task = $this->taskModel->toggleComplete($id);
            return ['task' => $task];
        } catch (Exception $e) {
            http_response_code(500);
            return ['error' => 'Failed to toggle task completion'];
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
    
    private function validateTaskInput($input) {
        return isset($input['title']) && 
               isset($input['due_date']) && 
               isset($input['assignee_email']) &&
               !empty($input['title']) &&
               !empty($input['due_date']) &&
               !empty($input['assignee_email']);
    }
}