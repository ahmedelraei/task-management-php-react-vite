<?php

use App\Services\Router;
use App\Controllers\AuthController;
use App\Controllers\TaskController;

$router = new Router();

// Test route
$router->get('/api/test', function() {
    return ['message' => 'API is working', 'timestamp' => date('Y-m-d H:i:s')];
});

// Auth routes
$router->post('/api/auth/register', [new AuthController(), 'register']);
$router->post('/api/auth/login', [new AuthController(), 'login']);
$router->get('/api/user', [new AuthController(), 'user']);
$router->get('/api/users', [new AuthController(), 'users']);

// Task routes
$router->get('/api/tasks', [new TaskController(), 'index']);
$router->get('/api/tasks/all', [new TaskController(), 'all']);
$router->post('/api/tasks', [new TaskController(), 'store']);
$router->put('/api/tasks/(\d+)', [new TaskController(), 'update']);
$router->delete('/api/tasks/(\d+)', [new TaskController(), 'destroy']);
$router->patch('/api/tasks/(\d+)/toggle-complete', [new TaskController(), 'toggleComplete']);

return $router;