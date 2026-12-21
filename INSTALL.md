# 📦 Установка Windows 12

Добро пожаловать в Windows 12! Это инструкция по установке и запуску системы.

---

## 🚀 Быстрый старт

### 1. Клонирование репозитория

```bash
git clone https://github.com/your-repo/windows12.git
cd windows12
```

### 2. Установка зависимостей

```bash
npm install
```

### 3. Запуск системы

```bash
npm start
```

Откройте браузер и перейдите по адресу: **http://localhost:3000**

---

## 📋 Системные требования

### Минимальные:
- **Node.js** версии 14.0.0 или выше
- **npm** версии 6.0.0 или выше
- **Современный браузер** (Chrome, Firefox, Edge, Safari)
- **RAM**: 512 MB
- **Диск**: 50 MB свободного места

### Рекомендуемые:
- **Node.js** версии 18.0.0 или выше
- **RAM**: 2 GB или больше
- **Разрешение экрана**: 1280x720 или выше

---

## 🛠️ Установка по шагам

### Шаг 1: Установка Node.js

#### Windows:
1. Скачайте установщик с [nodejs.org](https://nodejs.org/)
2. Запустите установщик и следуйте инструкциям
3. Проверьте установку:
   ```bash
   node --version
   npm --version
   ```

#### macOS:
```bash
# Через Homebrew
brew install node

# Или скачайте с nodejs.org
```

#### Linux (Ubuntu/Debian):
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Linux (CentOS/RHEL):
```bash
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs
```

### Шаг 2: Клонирование проекта

```bash
git clone https://github.com/your-repo/windows12.git
cd windows12
```

Или скачайте ZIP-архив и распакуйте его.

### Шаг 3: Установка зависимостей

```bash
npm install
```

Эта команда установит все необходимые пакеты из `package.json`.

### Шаг 4: Запуск

```bash
npm start
```

Вы увидите сообщение:
```
╔══════════════════════════════════════════════════╗
║   Windows 12 v12.0.1                             ║
║   Ядро: Linux 6.8.0-win12                        ║
║   Разработчики: Владеш & Вихрум                  ║
║                                                  ║
║   Сервер запущен: http://localhost:3000          ║
╚══════════════════════════════════════════════════╝
```

Откройте браузер и перейдите по адресу **http://localhost:3000**

---

## 🔧 Альтернативные методы запуска

### Использование скриптов

#### Linux/macOS:
```bash
chmod +x start.sh
./start.sh
```

#### Windows:
```cmd
start.bat
```

### Глобальная установка (опционально)

```bash
npm link
windows12
```

---

## 🐳 Docker (для продвинутых пользователей)

### Сборка образа

```bash
docker build -t windows12 .
```

### Запуск контейнера

```bash
docker run -p 3000:3000 windows12
```

---

## ⚙️ Конфигурация

### Изменение порта

Отредактируйте файл `server.js`:

```javascript
const PORT = 3000; // Измените на нужный порт
```

Или используйте переменную окружения:

```bash
PORT=8080 npm start
```

### Режим разработки

```bash
npm run dev
```

Этот режим включает автоматическую перезагрузку при изменении файлов.

---

## 📱 Доступ к системе

### Локальный доступ
- Откройте браузер
- Перейдите по адресу: `http://localhost:3000`

### Сетевой доступ (для других устройств)

1. Узнайте IP-адрес вашего компьютера:
   - **Windows**: `ipconfig`
   - **Linux/macOS**: `ifconfig` или `ip addr`

2. Запустите сервер с привязкой к всем интерфейсам:
   ```bash
   HOST=0.0.0.0 npm start
   ```

3. С другого устройства откройте:
   ```
   http://YOUR_IP:3000
   ```

---

## 🐛 Решение проблем

### Проблема: `npm: command not found`

**Решение**: Установите Node.js (см. Шаг 1)

### Проблема: Порт 3000 уже используется

**Решение**: Измените порт в `server.js` или используйте:
```bash
PORT=3001 npm start
```

### Проблема: Белый экран в браузере

**Решение**:
1. Очистите кэш браузера (Ctrl+Shift+R)
2. Проверьте консоль браузера (F12) на наличие ошибок
3. Убедитесь, что сервер запущен

### Проблема: Приложения не загружаются

**Решение**:
1. Проверьте, что все файлы в папке `public/apps/` присутствуют
2. Перезапустите сервер
3. Проверьте пути в `window-manager.js`

---

## 📂 Структура проекта

```
windows12/
├── public/                 # Публичные файлы
│   ├── index.html         # Главная оболочка
│   ├── favicon.svg        # Иконка
│   ├── css/               # Стили
│   │   ├── desktop.css
│   │   ├── window.css
│   │   ├── taskbar.css
│   │   ├── startmenu.css
│   │   └── widgets.css
│   ├── js/                # JavaScript
│   │   ├── kernel.js
│   │   ├── window-manager.js
│   │   ├── taskbar.js
│   │   ├── start-menu.js
│   │   ├── notifications.js
│   │   └── desktop.js
│   └── apps/              # Приложения
│       ├── terminal.html
│       ├── filemanager.html
│       ├── browser.html
│       ├── editor.html
│       ├── calculator.html
│       ├── settings.html
│       ├── paint.html
│       ├── music.html
│       ├── snake.html
│       ├── taskmanager.html
│       ├── weather.html
│       └── about.html
├── server.js              # HTTP-сервер
├── package.json           # Зависимости
├── README.md              # Документация
├── INSTALL.md             # Инструкция по установке
├── CHANGELOG.md           # История изменений
├── start.sh               # Скрипт запуска (Linux/Mac)
└── start.bat              # Скрипт запуска (Windows)
```

---

## 🔄 Обновление

```bash
git pull origin main
npm install
npm start
```

---

## 🗑️ Удаление

```bash
# Остановите сервер (Ctrl+C)
cd ..
rm -rf windows12  # Linux/macOS
# или удалите папку вручную в Windows
```

---

## 📞 Поддержка

Если у вас возникли проблемы:

1. Проверьте [README.md](README.md)
2. Проверьте [CHANGELOG.md](CHANGELOG.md)
3. Создайте issue в репозитории
4. Свяжитесь с разработчиками: Владеш & Вихрум

---

## 🎉 Готово!

Теперь вы готовы использовать Windows 12! Наслаждайтесь! 🚀

---

*Windows 12 v12.0.1 — by Владеш & Вихрум*
