@echo off
echo 🐳 Building Vakinha Docker image...

REM Build da imagem
docker build -t vakinha-app:latest .

if %ERRORLEVEL% EQU 0 (
    echo ✅ Build completed successfully!
    echo 📦 Image: vakinha-app:latest
    echo.
    echo 🚀 To run the container:
    echo    docker run -p 3000:80 vakinha-app:latest
    echo.
    echo 🔧 To run with docker-compose:
    echo    docker-compose up
) else (
    echo ❌ Build failed!
    exit /b 1
)
