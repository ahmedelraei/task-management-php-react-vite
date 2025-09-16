@echo off
echo Starting Task Management System...

docker-compose up --build -d

echo Waiting for services to start...
timeout /t 10 /nobreak > nul

echo Application is ready!
echo Frontend: http://localhost:5173
echo Backend API: http://localhost:8000

docker-compose logs -f