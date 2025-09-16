<?php

// Router script for PHP built-in server
// This ensures all requests go through our application

$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

// If it's a real file, serve it
if ($uri !== '/' && file_exists(__DIR__ . $uri)) {
    return false;
}

// Otherwise, route through our application
require_once __DIR__ . '/index.php';