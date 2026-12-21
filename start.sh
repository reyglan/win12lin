#!/bin/bash

# Windows 12 - Скрипт запуска для Linux/macOS
# Разработчики: Владеш & Вихрум

echo ""
echo "╔══════════════════════════════════════════════════╗"
echo "║                                                  ║"
echo "║   ████████  ██████  ███████ ███    ██            ║"
echo "║      ██    ██    ██ ██      ████   ██            ║"
echo "║      ██    ██    ██ █████   ██ ██  ██            ║"
echo "║      ██    ██    ██ ██      ██  ██ ██            ║"
echo "║      ██     ██████  ███████ ██   ████            ║"
echo "║                                                  ║"
echo "║   Windows 12 v12.0.1                             ║"
echo "║   by Владеш & Вихрум                             ║"
echo "║                                                  ║"
echo "╚══════════════════════════════════════════════════╝"
echo ""

# Проверка Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Ошибка: Node.js не установлен!"
    echo "📦 Установите Node.js с https://nodejs.org/"
    exit 1
fi

# Проверка npm
if ! command -v npm &> /dev/null; then
    echo "❌ Ошибка: npm не установлен!"
    exit 1
fi

echo "✅ Node.js версия: $(node --version)"
echo "✅ npm версия: $(npm --version)"
echo ""

# Проверка node_modules
if [ ! -d "node_modules" ]; then
    echo "📦 Установка зависимостей..."
    npm install
    echo ""
fi

echo "🚀 Запуск Windows 12..."
echo "🌐 Откройте браузер: http://localhost:3000"
echo ""
echo "Нажмите Ctrl+C для остановки сервера"
echo "──────────────────────────────────────────────────"
echo ""

# Запуск сервера
node server.js
