@echo off
setlocal enabledelayedexpansion

echo 🚀 Starting Vakinha Docker containers...

REM Verificar se o Docker está rodando
docker info >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Docker is not running. Please start Docker first.
    exit /b 1
)

REM Função para mostrar ajuda
:show_help
if "%1"=="-h" goto help
if "%1"=="--help" goto help
if "%1"=="" goto run_prod
if "%1"=="-d" goto run_dev
if "%1"=="--dev" goto run_dev
if "%1"=="-p" goto run_prod_proxy
if "%1"=="--prod" goto run_prod_proxy
if "%1"=="-s" goto stop_containers
if "%1"=="--stop" goto stop_containers
if "%1"=="-r" goto restart_containers
if "%1"=="--restart" goto restart_containers
if "%1"=="-l" goto show_logs
if "%1"=="--logs" goto show_logs
goto unknown_option

:help
echo Usage: %0 [OPTION]
echo.
echo Options:
echo   -d, --dev      Run in development mode
echo   -p, --prod     Run in production mode with nginx proxy
echo   -s, --stop     Stop all containers
echo   -r, --restart  Restart all containers
echo   -l, --logs     Show logs
echo   -h, --help     Show this help message
echo.
echo Examples:
echo   %0              # Run in production mode
echo   %0 --dev        # Run in development mode
echo   %0 --prod       # Run in production mode with nginx proxy
goto end

:run_dev
echo 🔧 Starting development environment...
docker-compose --profile dev up -d
if %ERRORLEVEL% EQU 0 (
    echo ✅ Development environment started!
    echo 🌐 Access at: http://localhost:3001
) else (
    echo ❌ Failed to start development environment!
)
goto end

:run_prod
echo 🚀 Starting production environment...
docker-compose up -d
if %ERRORLEVEL% EQU 0 (
    echo ✅ Production environment started!
    echo 🌐 Access at: http://localhost:3000
) else (
    echo ❌ Failed to start production environment!
)
goto end

:run_prod_proxy
echo 🚀 Starting production environment with nginx proxy...
docker-compose --profile production up -d
if %ERRORLEVEL% EQU 0 (
    echo ✅ Production environment with proxy started!
    echo 🌐 Access at: http://localhost ^(redirects to https^)
    echo 🔒 HTTPS at: https://localhost
) else (
    echo ❌ Failed to start production environment with proxy!
)
goto end

:stop_containers
echo 🛑 Stopping all containers...
docker-compose down
if %ERRORLEVEL% EQU 0 (
    echo ✅ All containers stopped!
) else (
    echo ❌ Failed to stop containers!
)
goto end

:restart_containers
echo 🔄 Restarting containers...
docker-compose restart
if %ERRORLEVEL% EQU 0 (
    echo ✅ Containers restarted!
) else (
    echo ❌ Failed to restart containers!
)
goto end

:show_logs
echo 📋 Showing logs...
docker-compose logs -f
goto end

:unknown_option
echo ❌ Unknown option: %1
goto help

:end
endlocal
