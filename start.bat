@echo off
REM Windows 12 - Скрипт запуска для Windows
REM Разработчики: Владеш & Вихрум

echo.
echo ╔══════════════════════════════════════════════════╗
echo ║                                                  ║
echo ║   ████████  ██████  ███████ ███    ██            ║
echo ║      ██    ██    ██ ██      ████   ██            ║
echo ║      ██    ██    ██ █████   ██ ██  ██            ║
echo ║      ██    ██    ██ ██      ██  ██ ██            ║
echo ║      ██     ██████  ███████ ██   ████            ║
echo ║                                                  ║
echo ║   Windows 12 v12.0.1                             ║
echo ║   by Владеш ^& Вихрум                            ║
echo ║                                                  ║
echo ╚══════════════════════════════════════════════════╝
echo.

REM Проверка Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Ошибка: Node.js не установлен!
    echo 📦 Установите Node.js с https://nodejs.org/
    pause
    exit /b 1
)

REM Проверка npm
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Ошибка: npm не установлен!
    pause
    exit /b 1
)

echo ✅ Node.js найден
echo ✅ npm найден
echo.

REM Проверка node_modules
if not exist "node_modules\" (
    echo 📦 Установка зависимостей...
    call npm install
    echo.
)

echo 🚀 Запуск Windows 12...
echo 🌐 Откройте браузер: http://localhost:3000
echo.
echo Нажмите Ctrl+C для остановки сервера
echo ──────────────────────────────────────────────────
echo.

REM Запуск сервера
node server.js
