@echo off
REM Windows 12 - Build Script для Windows
REM Разработчики: Владеш & Вихрум

echo.
echo ╔══════════════════════════════════════════════════╗
echo ║   Windows 12 - Build System                      ║
echo ║   by Владеш ^& Вихрум                            ║
echo ╚══════════════════════════════════════════════════╝
echo.

echo 📦 Сборка Windows 12 v12.0.1...
echo.

REM Проверка структуры
echo 🔍 Проверка структуры проекта...
if not exist "package.json" (
    echo ❌ package.json не найден!
    pause
    exit /b 1
)

if not exist "public" (
    echo ❌ Папка public не найдена!
    pause
    exit /b 1
)

if not exist "server.js" (
    echo ❌ server.js не найден!
    pause
    exit /b 1
)

echo ✅ Структура проекта корректна
echo.

REM Проверка зависимостей
echo 📦 Проверка зависимостей...
if not exist "node_modules\" (
    echo    Установка зависимостей...
    call npm install --silent
)
echo ✅ Зависимости установлены
echo.

REM Валидация файлов
echo 🔍 Валидация файлов...
set ERRORS=0

if not exist "public\index.html" (
    echo ❌ Отсутствует: public\index.html
    set /a ERRORS+=1
)

if not exist "public\apps\terminal.html" (
    echo ❌ Отсутствует: terminal.html
    set /a ERRORS+=1
)

if not exist "public\apps\filemanager.html" (
    echo ❌ Отсутствует: filemanager.html
    set /a ERRORS+=1
)

if %ERRORS% EQU 0 (
    echo ✅ Все файлы на месте
) else (
    echo ❌ Найдено ошибок: %ERRORS%
    pause
    exit /b 1
)
echo.

REM Создание директорий
echo 📁 Подготовка к запуску...
if not exist "logs" mkdir logs
echo ✅ Готово к запуску
echo.

REM Финальное сообщение
echo ╔══════════════════════════════════════════════════╗
echo ║                                                  ║
echo ║   ✅ Сборка завершена успешно!                   ║
echo ║                                                  ║
echo ║   Для запуска выполните:                         ║
echo ║   npm start                                      ║
echo ║                                                  ║
echo ║   Или используйте:                               ║
echo ║   start.bat                                      ║
echo ║                                                  ║
echo ╚══════════════════════════════════════════════════╝
echo.
