/**
 * Desktop Controller
 * Управление рабочим столом, загрузкой, контекстным меню, виджетами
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
            'Инициализация BIOS...',
            'Загрузка ядра Linux 6.8.0-win12...',
            'Монтирование файловой системы WinFS...',
            'Запуск WindowManager...',
            'Инициализация HTML-оболочки...',
            'Загрузка драйверов устройств...',
            'Запуск системных сервисов...',
            'Подготовка рабочего стола...',
            'Добро пожаловать в Windows 12!'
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
                }, 600);
            }
        }, 350);
        
        // Lock screen click
        lockScreen.addEventListener('click', () => {
            lockScreen.style.transition = 'opacity 0.4s, transform 0.4s';
            lockScreen.style.opacity = '0';
            lockScreen.style.transform = 'translateY(-20px)';
            
            setTimeout(() => {
                lockScreen.classList.add('hidden');
                lockScreen.style.opacity = '';
                lockScreen.style.transform = '';
                desktop.classList.add('active');
                this.setupDesktopEvents();
                
                // Welcome notification
                setTimeout(() => {
                    NotificationCenter.addNotification(
                        'Windows 12',
                        'Система загружена. Разработчики: Владеш & Вихрум',
                        '🎉'
                    );
                }, 1500);
            }, 400);
        });
    },
    
    setupDesktopEvents() {
        StartMenu.init();
        NotificationCenter.init();
        this.setupDesktopIcons();
        this.setupContextMenu();
        this.setupWidgetClock();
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
            if (e.target.closest('.app-window') || e.target.closest('#taskbar') || 
                e.target.closest('#start-menu') || e.target.closest('#notification-center')) return;
            
            e.preventDefault();
            contextMenu.classList.remove('hidden');
            
            // Ensure menu stays within viewport
            const menuWidth = 220;
            const menuHeight = 250;
            let x = e.clientX;
            let y = e.clientY;
            
            if (x + menuWidth > window.innerWidth) x = window.innerWidth - menuWidth;
            if (y + menuHeight > window.innerHeight - 48) y = window.innerHeight - 48 - menuHeight;
            
            contextMenu.style.left = x + 'px';
            contextMenu.style.top = y + 'px';
        });
        
        document.addEventListener('click', () => {
            contextMenu.classList.add('hidden');
        });
        
        contextMenu.querySelectorAll('.context-item').forEach(item => {
            item.addEventListener('click', () => {
                const action = item.dataset.action;
                switch(action) {
                    case 'terminal': WindowManager.openApp('terminal'); break;
                    case 'taskmanager': WindowManager.openApp('taskmanager'); break;
                    case 'settings': WindowManager.openApp('settings'); break;
                    case 'personalize': WindowManager.openApp('settings'); break;
                    case 'about': WindowManager.openApp('about'); break;
                    case 'refresh': 
                        NotificationCenter.addNotification('Система', 'Рабочий стол обновлён', '🔄');
                        break;
                }
                contextMenu.classList.add('hidden');
            });
        });
    },
    
    setupWidgetClock() {
        const updateTime = () => {
            const now = new Date();
            const timeStr = now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
            const dateStr = now.toLocaleDateString('ru-RU', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
            
            const widgetTime = document.getElementById('widget-time');
            const widgetDate = document.getElementById('widget-date');
            
            if (widgetTime) widgetTime.textContent = timeStr;
            if (widgetDate) widgetDate.textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
        };
        
        updateTime();
        setInterval(updateTime, 1000);
    }
};

// Start
document.addEventListener('DOMContentLoaded', () => {
    Desktop.init();
});
