/**
 * Start Menu Manager
 * Управление меню "Пуск"
 */

const StartMenu = {
    isOpen: false,
    
    init() {
        const startBtn = document.getElementById('start-btn');
        const startMenu = document.getElementById('start-menu');
        const powerBtn = document.getElementById('power-btn');
        
        startBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggle();
        });
        
        // App clicks in start menu
        startMenu.querySelectorAll('.pinned-app').forEach(app => {
            app.addEventListener('click', () => {
                const appId = app.dataset.app;
                WindowManager.openApp(appId);
                this.close();
            });
        });
        
        // Power button
        powerBtn.addEventListener('click', () => {
            this.shutdown();
        });
        
        // Close on outside click
        document.addEventListener('click', (e) => {
            if (this.isOpen && !startMenu.contains(e.target) && !startBtn.contains(e.target)) {
                this.close();
            }
        });
        
        // Search
        const searchInput = document.getElementById('search-input');
        searchInput.addEventListener('input', (e) => {
            this.filterApps(e.target.value);
        });
        
        searchInput.addEventListener('focus', () => {
            if (!this.isOpen) this.open();
        });
    },
    
    toggle() {
        if (this.isOpen) this.close();
        else this.open();
    },
    
    open() {
        document.getElementById('start-menu').classList.remove('hidden');
        this.isOpen = true;
    },
    
    close() {
        document.getElementById('start-menu').classList.add('hidden');
        this.isOpen = false;
    },
    
    filterApps(query) {
        const apps = document.querySelectorAll('.pinned-app');
        const q = query.toLowerCase();
        apps.forEach(app => {
            const name = app.querySelector('span').textContent.toLowerCase();
            app.style.display = name.includes(q) ? '' : 'none';
        });
    },
    
    shutdown() {
        this.close();
        const desktop = document.getElementById('desktop');
        desktop.style.transition = 'opacity 1s';
        desktop.style.opacity = '0';
        
        setTimeout(() => {
            document.body.innerHTML = `
                <div style="display:flex;align-items:center;justify-content:center;height:100vh;background:#000;color:#888;font-family:sans-serif;flex-direction:column;">
                    <p style="font-size:18px;margin-bottom:10px;">Завершение работы...</p>
                    <p style="font-size:12px;color:#555;">Windows 12 by Владеш & Вихрум</p>
                    <p style="font-size:12px;color:#444;margin-top:20px;cursor:pointer;" onclick="location.reload()">Нажмите для перезагрузки</p>
                </div>
            `;
            document.body.style.opacity = '1';
        }, 1000);
    }
};
