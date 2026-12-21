/**
 * Window Manager
 * Управляет окнами приложений — создание, перемещение, изменение размера, фокус
 */

const WindowManager = {
    windows: [],
    activeWindow: null,
    zIndex: 100,
    dragState: null,
    resizeState: null,
    
    apps: {
        terminal: { title: 'Терминал', icon: '🖥️', url: 'apps/terminal.html', width: 700, height: 450 },
        filemanager: { title: 'Файловый менеджер', icon: '📁', url: 'apps/filemanager.html', width: 750, height: 500 },
        browser: { title: 'Браузер', icon: '🌐', url: 'apps/browser.html', width: 900, height: 600 },
        editor: { title: 'Редактор', icon: '📝', url: 'apps/editor.html', width: 700, height: 500 },
        settings: { title: 'Настройки', icon: '⚙️', url: 'apps/settings.html', width: 650, height: 480 },
        calculator: { title: 'Калькулятор', icon: '🧮', url: 'apps/calculator.html', width: 320, height: 450 },
        about: { title: 'О системе', icon: 'ℹ️', url: 'apps/about.html', width: 500, height: 420 },
        paint: { title: 'Рисовалка', icon: '🎨', url: 'apps/paint.html', width: 700, height: 520 },
        music: { title: 'Музыка', icon: '🎵', url: 'apps/music.html', width: 400, height: 500 },
        snake: { title: 'Змейка', icon: '🐍', url: 'apps/snake.html', width: 460, height: 560 },
        taskmanager: { title: 'Диспетчер задач', icon: '📊', url: 'apps/taskmanager.html', width: 650, height: 480 },
        weather: { title: 'Погода', icon: '🌤️', url: 'apps/weather.html', width: 400, height: 500 }
    },
    
    openApp(appId) {
        const app = this.apps[appId];
        if (!app) {
            console.error(`[WM] Приложение "${appId}" не найдено`);
            return;
        }
        
        // Создаём процесс
        const process = Kernel.createProcess(app.title, 'gui', { appId });
        
        // Создаём окно
        const winId = 'win-' + process.pid;
        const offsetX = 50 + (this.windows.length * 30) % 200;
        const offsetY = 30 + (this.windows.length * 30) % 150;
        
        const winEl = document.createElement('div');
        winEl.className = 'app-window';
        winEl.id = winId;
        winEl.style.width = app.width + 'px';
        winEl.style.height = app.height + 'px';
        winEl.style.left = offsetX + 'px';
        winEl.style.top = offsetY + 'px';
        winEl.style.zIndex = ++this.zIndex;
        
        winEl.innerHTML = `
            <div class="window-titlebar">
                <span class="window-icon">${app.icon}</span>
                <span class="window-title">${app.title}</span>
                <div class="window-controls">
                    <button class="window-btn minimize" title="Свернуть">─</button>
                    <button class="window-btn maximize" title="Развернуть">□</button>
                    <button class="window-btn close" title="Закрыть">✕</button>
                </div>
            </div>
            <div class="window-content">
                <iframe src="${app.url}" sandbox="allow-scripts allow-same-origin"></iframe>
            </div>
            <div class="resize-handle top"></div>
            <div class="resize-handle bottom"></div>
            <div class="resize-handle left"></div>
            <div class="resize-handle right"></div>
            <div class="resize-handle top-left"></div>
            <div class="resize-handle top-right"></div>
            <div class="resize-handle bottom-left"></div>
            <div class="resize-handle bottom-right"></div>
        `;
        
        document.getElementById('windows-container').appendChild(winEl);
        
        const winData = {
            id: winId,
            pid: process.pid,
            appId,
            element: winEl,
            title: app.title,
            icon: app.icon,
            minimized: false,
            maximized: false,
            prevBounds: null
        };
        
        this.windows.push(winData);
        this.setActive(winData);
        this.setupWindowEvents(winData);
        Taskbar.addAppItem(winData);
        
        return winData;
    },
    
    setupWindowEvents(winData) {
        const el = winData.element;
        const titlebar = el.querySelector('.window-titlebar');
        
        // Drag
        titlebar.addEventListener('mousedown', (e) => {
            if (e.target.closest('.window-btn')) return;
            if (winData.maximized) return;
            
            this.setActive(winData);
            this.dragState = {
                win: winData,
                startX: e.clientX - el.offsetLeft,
                startY: e.clientY - el.offsetTop
            };
        });
        
        // Double click to maximize
        titlebar.addEventListener('dblclick', (e) => {
            if (e.target.closest('.window-btn')) return;
            this.toggleMaximize(winData);
        });
        
        // Click to focus
        el.addEventListener('mousedown', () => {
            this.setActive(winData);
        });
        
        // Window controls
        el.querySelector('.close').addEventListener('click', () => this.closeWindow(winData));
        el.querySelector('.minimize').addEventListener('click', () => this.minimizeWindow(winData));
        el.querySelector('.maximize').addEventListener('click', () => this.toggleMaximize(winData));
        
        // Resize handles
        const handles = el.querySelectorAll('.resize-handle');
        handles.forEach(handle => {
            handle.addEventListener('mousedown', (e) => {
                e.stopPropagation();
                if (winData.maximized) return;
                this.setActive(winData);
                const direction = handle.className.replace('resize-handle ', '');
                this.resizeState = {
                    win: winData,
                    direction,
                    startX: e.clientX,
                    startY: e.clientY,
                    startWidth: el.offsetWidth,
                    startHeight: el.offsetHeight,
                    startLeft: el.offsetLeft,
                    startTop: el.offsetTop
                };
            });
        });
    },
    
    setActive(winData) {
        if (this.activeWindow) {
            this.activeWindow.element.classList.remove('active');
        }
        this.activeWindow = winData;
        winData.element.classList.add('active');
        winData.element.style.zIndex = ++this.zIndex;
        Taskbar.updateActive(winData);
    },
    
    closeWindow(winData) {
        Kernel.killProcess(winData.pid);
        winData.element.remove();
        this.windows = this.windows.filter(w => w.id !== winData.id);
        Taskbar.removeAppItem(winData);
        
        if (this.activeWindow === winData) {
            this.activeWindow = this.windows[this.windows.length - 1] || null;
            if (this.activeWindow) this.setActive(this.activeWindow);
        }
    },
    
    minimizeWindow(winData) {
        winData.minimized = true;
        winData.element.classList.add('minimized');
        Taskbar.updateActive(null);
    },
    
    restoreWindow(winData) {
        winData.minimized = false;
        winData.element.classList.remove('minimized');
        this.setActive(winData);
    },
    
    toggleMaximize(winData) {
        if (winData.maximized) {
            winData.maximized = false;
            winData.element.classList.remove('maximized');
            if (winData.prevBounds) {
                winData.element.style.left = winData.prevBounds.left;
                winData.element.style.top = winData.prevBounds.top;
                winData.element.style.width = winData.prevBounds.width;
                winData.element.style.height = winData.prevBounds.height;
            }
        } else {
            winData.prevBounds = {
                left: winData.element.style.left,
                top: winData.element.style.top,
                width: winData.element.style.width,
                height: winData.element.style.height
            };
            winData.maximized = true;
            winData.element.classList.add('maximized');
        }
    }
};

// Global mouse events for drag and resize
document.addEventListener('mousemove', (e) => {
    if (WindowManager.dragState) {
        const { win, startX, startY } = WindowManager.dragState;
        const el = win.element;
        el.style.left = (e.clientX - startX) + 'px';
        el.style.top = (e.clientY - startY) + 'px';
    }
    if (WindowManager.resizeState) {
        const { win, direction, startX, startY, startWidth, startHeight, startLeft, startTop } = WindowManager.resizeState;
        const el = win.element;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        
        if (direction.includes('right')) {
            el.style.width = Math.max(300, startWidth + dx) + 'px';
        }
        if (direction.includes('bottom')) {
            el.style.height = Math.max(200, startHeight + dy) + 'px';
        }
        if (direction.includes('left')) {
            const newWidth = Math.max(300, startWidth - dx);
            if (newWidth > 300) {
                el.style.width = newWidth + 'px';
                el.style.left = (startLeft + dx) + 'px';
            }
        }
        if (direction.includes('top')) {
            const newHeight = Math.max(200, startHeight - dy);
            if (newHeight > 200) {
                el.style.height = newHeight + 'px';
                el.style.top = (startTop + dy) + 'px';
            }
        }
    }
});

document.addEventListener('mouseup', () => {
    WindowManager.dragState = null;
    WindowManager.resizeState = null;
});
