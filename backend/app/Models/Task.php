<?php

namespace App\Models;

use App\Services\Database;

class Task {
    private $db;
    
    public function __construct() {
        $this->db = Database::getInstance()->getConnection();
    }
    
    public function create($data) {
        $stmt = $this->db->prepare("
            INSERT INTO tasks (title, description, due_date, priority, creator_id, assignee_id) 
            VALUES (?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            $data['title'],
            $data['description'],
            $data['due_date'],
            $data['priority'],
            $data['creator_id'],
            $data['assignee_id']
        ]);
        
        return $this->findById($this->db->lastInsertId());
    }
    
    public function findById($id) {
        $stmt = $this->db->prepare("
            SELECT t.*, u.email as assignee_email 
            FROM tasks t 
            JOIN users u ON t.assignee_id = u.id 
            WHERE t.id = ?
        ");
        $stmt->execute([$id]);
        $task = $stmt->fetch();
        
        if ($task) {
            $task['status'] = $this->calculateStatus($task);
        }
        
        return $task;
    }
    
    public function findByAssigneeId($assigneeId) {
        $stmt = $this->db->prepare("
            SELECT t.*, u.email as assignee_email 
            FROM tasks t 
            JOIN users u ON t.assignee_id = u.id 
            WHERE t.assignee_id = ? 
            ORDER BY t.due_date ASC
        ");
        $stmt->execute([$assigneeId]);
        $tasks = $stmt->fetchAll();
        
        foreach ($tasks as &$task) {
            $task['status'] = $this->calculateStatus($task);
        }
        
        return $tasks;
    }
    
    public function findAllTasks() {
        $stmt = $this->db->prepare("
            SELECT t.*, u.email as assignee_email 
            FROM tasks t 
            JOIN users u ON t.assignee_id = u.id 
            ORDER BY t.created_at DESC
        ");
        $stmt->execute();
        $tasks = $stmt->fetchAll();
        
        foreach ($tasks as &$task) {
            $task['status'] = $this->calculateStatus($task);
        }
        
        return $tasks;
    }
    
    public function update($id, $data) {
        $stmt = $this->db->prepare("
            UPDATE tasks 
            SET title = ?, description = ?, due_date = ?, priority = ?, assignee_id = ?
            WHERE id = ?
        ");
        
        $stmt->execute([
            $data['title'],
            $data['description'],
            $data['due_date'],
            $data['priority'],
            $data['assignee_id'],
            $id
        ]);
        
        return $this->findById($id);
    }
    
    public function delete($id) {
        $stmt = $this->db->prepare("DELETE FROM tasks WHERE id = ?");
        return $stmt->execute([$id]);
    }
    
    public function toggleComplete($id) {
        $stmt = $this->db->prepare("UPDATE tasks SET is_completed = NOT is_completed WHERE id = ?");
        $stmt->execute([$id]);
        return $this->findById($id);
    }
    
    public function findUserByEmail($email) {
        $stmt = $this->db->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$email]);
        return $stmt->fetch();
    }
    
    private function calculateStatus($task) {
        if ($task['is_completed']) {
            return 'done';
        }
        
        $today = date('Y-m-d');
        $dueDate = date('Y-m-d', strtotime($task['due_date']));
        
        if ($dueDate < $today) {
            return 'missed';
        } elseif ($dueDate === $today) {
            return 'due_today';
        } else {
            return 'upcoming';
        }
    }
}