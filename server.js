const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

const server = http.createServer((req, res) => {
    let filePath = path.join(PUBLIC_DIR, req.url === '/' ? 'index.html' : req.url);
    
    const ext = path.extname(filePath);
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    
    fs.readFile(filePath, (err, data) => {
        if (err) {
            if (err.code === 'ENOENT') {
                res.writeHead(404);
                res.end('404 — Файл не найден');
            } else {
                res.writeHead(500);
                res.end('500 — Внутренняя ошибка сервера');
            }
            return;
        }
        
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
});

server.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════════════╗
║                                                  ║
║   ████████  ██████  ███████ ███    ██            ║
║      ██    ██    ██ ██      ████   ██            ║
║      ██    ██    ██ █████   ██ ██  ██            ║
║      ██    ██    ██ ██      ██  ██ ██            ║
║      ██     ██████  ███████ ██   ████            ║
║                                                  ║
║   Windows 12 v12.0.1                             ║
║   Ядро: Linux 6.8.0-win12                        ║
║   Разработчики: Владеш & Вихрум                  ║
║                                                  ║
║   Сервер запущен: http://localhost:${PORT}          ║
║                                                  ║
╚══════════════════════════════════════════════════╝
    `);
});
