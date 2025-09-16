#!/bin/bash

echo "Starting Task Management System..."

# Build and start containers
docker-compose up --build -d

echo "Waiting for services to start..."
sleep 10

echo "Application is ready!"
echo "Frontend: http://localhost:5173"
echo "Backend API: http://localhost:8000"

# Show logs
docker-compose logs -f