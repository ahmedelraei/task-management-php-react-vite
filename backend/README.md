# Task Manager Backend API

A clean, structured PHP backend API for the Task Management System.

## 📁 Project Structure

```
backend/
├── app/
│   ├── Controllers/        # HTTP Controllers
│   │   ├── AuthController.php
│   │   └── TaskController.php
│   ├── Models/            # Data Models
│   │   ├── User.php
│   │   └── Task.php
│   ├── Services/          # Business Logic Services
│   │   ├── Database.php
│   │   └── Router.php
│   └── Middleware/        # HTTP Middleware
│       └── AuthMiddleware.php
├── bootstrap/
│   └── autoload.php       # PSR-4 Autoloader
├── config/
│   ├── app.php           # Application Configuration
│   └── database.php      # Database Configuration (legacy)
├── public/
│   └── index.php         # Application Entry Point
├── routes/
│   └── api.php           # API Route Definitions
├── database/             # Database Migrations (future)
├── Dockerfile            # Docker Configuration
└── README.md
```

## 🚀 Features

- **PSR-4 Autoloading**: Proper namespace-based class loading
- **MVC Architecture**: Separation of concerns with Controllers, Models, Services
- **Middleware Support**: Authentication and authorization middleware
- **Role-based Access**: User and Manager roles with different permissions
- **RESTful API**: Clean API endpoints following REST conventions
- **Database Abstraction**: PDO-based database layer with connection pooling
- **Error Handling**: Comprehensive error logging and user-friendly responses
- **CORS Support**: Configured for frontend integration

## 🔧 API Endpoints

### Authentication

- `POST /api/auth/register` - User registration with role selection
- `POST /api/auth/login` - User authentication
- `GET /api/user` - Get current user profile
- `GET /api/users` - Get all users (Manager only)

### Tasks

- `GET /api/tasks` - Get tasks assigned to current user
- `GET /api/tasks/all` - Get all tasks (Manager only)
- `POST /api/tasks` - Create new task (Manager only)
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task
- `PATCH /api/tasks/{id}/toggle-complete` - Toggle task completion

### Utility

- `GET /api/test` - API health check

## 🛡️ Security Features

- **Password Hashing**: Using PHP's `password_hash()` function
- **JWT-like Tokens**: Custom token-based authentication
- **SQL Injection Prevention**: PDO prepared statements
- **Role-based Authorization**: Middleware-enforced permissions
- **Input Validation**: Comprehensive request validation
- **CORS Configuration**: Secure cross-origin requests

## 🗄️ Database Schema

### Users Table

- `id` - Primary key
- `email` - Unique email address
- `password` - Hashed password
- `role` - User role (user/manager)
- `created_at`, `updated_at` - Timestamps

### Tasks Table

- `id` - Primary key
- `title` - Task title
- `description` - Task description
- `due_date` - Due date
- `priority` - Priority level (low/medium/high)
- `is_completed` - Completion status
- `creator_id` - Foreign key to users
- `assignee_id` - Foreign key to users
- `created_at`, `updated_at` - Timestamps

## 🔄 Development

The backend uses a simple but effective architecture:

1. **Entry Point**: `public/index.php` handles all requests
2. **Autoloading**: PSR-4 compliant autoloader loads classes
3. **Routing**: Custom router dispatches requests to controllers
4. **Controllers**: Handle HTTP requests and responses
5. **Models**: Interact with database and business logic
6. **Services**: Shared functionality and utilities
7. **Middleware**: Cross-cutting concerns like authentication

## 🐳 Docker

The backend runs in a PHP 8.2 CLI container with:

- PDO MySQL extension
- Document root set to `public/` directory
- Built-in PHP development server
- Automatic database table creation on startup
