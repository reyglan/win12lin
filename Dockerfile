# Windows 12 - Docker Image
# Разработчики: Владеш & Вихрум

FROM node:18-alpine

LABEL maintainer="Владеш & Вихрум"
LABEL version="12.0.1"
LABEL description="Windows 12 - HTML-оболочка поверх ядра Linux"

# Рабочая директория
WORKDIR /app

# Копирование package.json
COPY package.json ./

# Установка зависимостей
RUN npm install --production

# Копирование исходного кода
COPY . .

# Открытие порта
EXPOSE 3000

# Переменные окружения
ENV NODE_ENV=production
ENV PORT=3000

# Запуск приложения
CMD ["node", "server.js"]
