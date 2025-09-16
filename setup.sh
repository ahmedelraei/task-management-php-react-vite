#!/bin/bash

# Create Laravel project in backend directory
cd backend
curl -s https://laravel.build/taskmanager | bash

# Move files from taskmanager to current directory
mv taskmanager/* .
mv taskmanager/.* . 2>/dev/null || true
rmdir taskmanager

# Install frontend dependencies
cd ../frontend
npm install

echo "Setup complete! Run 'docker-compose up' to start the application."