#!/bin/bash

# Windows 12 - Build Script
# Разработчики: Владеш & Вихрум

echo ""
echo "╔══════════════════════════════════════════════════╗"
echo "║   Windows 12 - Build System                      ║"
echo "║   by Владеш & Вихрум                             ║"
echo "╚══════════════════════════════════════════════════╝"
echo ""

# Цвета для вывода
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}📦 Сборка Windows 12 v12.0.1...${NC}"
echo ""

# Проверка структуры
echo "🔍 Проверка структуры проекта..."
if [ ! -f "package.json" ]; then
    echo "❌ package.json не найден!"
    exit 1
fi

if [ ! -d "public" ]; then
    echo "❌ Папка public не найдена!"
    exit 1
fi

if [ ! -f "server.js" ]; then
    echo "❌ server.js не найден!"
    exit 1
fi

echo -e "${GREEN}✅ Структура проекта корректна${NC}"
echo ""

# Подсчёт файлов
echo "📊 Статистика проекта:"
echo "   HTML файлы: $(find public -name "*.html" | wc -l)"
echo "   CSS файлы: $(find public -name "*.css" | wc -l)"
echo "   JS файлы: $(find public -name "*.js" | wc -l)"
echo "   Приложения: $(find public/apps -name "*.html" | wc -l)"
echo ""

# Проверка зависимостей
echo "📦 Проверка зависимостей..."
if [ ! -d "node_modules" ]; then
    echo "   Установка зависимостей..."
    npm install --silent
fi
echo -e "${GREEN}✅ Зависимости установлены${NC}"
echo ""

# Валидация HTML
echo "🔍 Валидация файлов..."
ERRORS=0

# Проверка основных файлов
for file in public/index.html server.js package.json; do
    if [ ! -f "$file" ]; then
        echo "❌ Отсутствует: $file"
        ERRORS=$((ERRORS+1))
    fi
done

# Проверка приложений
APPS=(
    "terminal.html"
    "filemanager.html"
    "browser.html"
    "editor.html"
    "calculator.html"
    "settings.html"
    "paint.html"
    "music.html"
    "snake.html"
    "taskmanager.html"
    "weather.html"
    "about.html"
)

for app in "${APPS[@]}"; do
    if [ ! -f "public/apps/$app" ]; then
        echo "❌ Отсутствует приложение: $app"
        ERRORS=$((ERRORS+1))
    fi
done

if [ $ERRORS -eq 0 ]; then
    echo -e "${GREEN}✅ Все файлы на месте${NC}"
else
    echo "❌ Найдено ошибок: $ERRORS"
    exit 1
fi
echo ""

# Создание build директории (опционально)
echo "📁 Подготовка к запуску..."
mkdir -p logs 2>/dev/null
echo -e "${GREEN}✅ Готово к запуску${NC}"
echo ""

# Финальное сообщение
echo "╔══════════════════════════════════════════════════╗"
echo "║                                                  ║"
echo "║   ✅ Сборка завершена успешно!                   ║"
echo "║                                                  ║"
echo "║   Для запуска выполните:                         ║"
echo "║   npm start                                      ║"
echo "║                                                  ║"
echo "║   Или используйте:                               ║"
echo "║   ./start.sh                                     ║"
echo "║                                                  ║"
echo "╚══════════════════════════════════════════════════╝"
echo ""
