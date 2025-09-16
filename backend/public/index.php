<?php

// Simple CORS headers that were working before
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, PATCH, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Access-Control-Allow-Credentials: true');

// Handle preflight OPTIONS requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Load autoloader
require_once __DIR__ . '/../bootstrap/autoload.php';

// Initialize database and create tables
use App\Services\Database;
$database = Database::getInstance();
$database->createTables();

// Load and dispatch routes
$router = require_once __DIR__ . '/../routes/api.php';
$router->dispatch();