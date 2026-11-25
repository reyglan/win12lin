/**
 * Desktop Controller
 * Управление рабочим столом, загрузкой, контекстным меню
 */

const Desktop = {
    init() {
        this.bootSequence();
    },
    
    bootSequence() {
        const bootScreen = document.getElementById('boot-screen');
        const lockScreen = document.getElementById('lock-screen');
        const desktop = document.getElementById('desktop');
        
        // Simulate boot
        const bootText = bootScreen.querySelector('.boot-text');
        const messages = [
            'Загрузка ядра Linux 6.8.0...',
            'Инициализация драйверов...',
            'Монтирование файловой системы...',
            'Запуск WindowManager...',
            'Загрузка оболочки Windows 12...',
            'Готово!'
        ];
        
        let i = 0;
        const bootInterval = setInterval(() => {
            if (i < messages.length) {
                bootText.textContent = messages[i];
                i++;
            } else {
                clearInterval(bootInterval);
                bootScreen.classList.add('fade-out');
                
                setTimeout(() => {
                    bootScreen.style.display = 'none';
                    lockScreen.classList.remove('hidden');
                }, 500);
            }
        }, 400);
        
        // Lock screen click
        lockScreen.addEventListener('click', () => {
            lockScreen.classList.add('hidden');
            desktop.classList.add('active');
            this.setupDesktopEvents();
        });
    },
    
    setupDesktopEvents() {
        StartMenu.init();
        this.setupDesktopIcons();
        this.setupContextMenu();
        Kernel.init();
    },
    
    setupDesktopIcons() {
        document.querySelectorAll('.desktop-icon').forEach(icon => {
            icon.addEventListener('dblclick', () => {
                const appId = icon.dataset.app;
                WindowManager.openApp(appId);
            });
        });
    },
    
    setupContextMenu() {
        const contextMenu = document.getElementById('context-menu');
        
        document.getElementById('desktop').addEventListener('contextmenu', (e) => {
            if (e.target.closest('.app-window') || e.target.closest('#taskbar') || e.target.closest('#start-menu')) return;
            
            e.preventDefault();
            contextMenu.classList.remove('hidden');
            contextMenu.style.left = e.clientX + 'px';
            contextMenu.style.top = e.clientY + 'px';
        });
        
        document.addEventListener('click', () => {
            contextMenu.classList.add('hidden');
        });
        
        contextMenu.querySelectorAll('.context-item').forEach(item => {
            item.addEventListener('click', () => {
                const action = item.dataset.action;
                switch(action) {
                    case 'terminal': WindowManager.openApp('terminal'); break;
                    case 'settings': WindowManager.openApp('settings'); break;
                    case 'about': WindowManager.openApp('about'); break;
                    case 'refresh': location.reload(); break;
                }
                contextMenu.classList.add('hidden');
            });
        });
    }
};

// Start
document.addEventListener('DOMContentLoaded', () => {
    Desktop.init();
});
