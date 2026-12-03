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
        
        // Taskbar search
        const searchInput = document.getElementById('search-input');
        searchInput.addEventListener('input', (e) => {
            this.filterApps(e.target.value);
        });
        
        searchInput.addEventListener('focus', () => {
            if (!this.isOpen) this.open();
        });
        
        // Start menu search
        const startSearchInput = document.getElementById('start-search-input');
        if (startSearchInput) {
            startSearchInput.addEventListener('input', (e) => {
                this.filterApps(e.target.value);
            });
        }
        
        // Keyboard shortcut
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.close();
            }
        });
    },
    
    toggle() {
        if (this.isOpen) this.close();
        else this.open();
    },
    
    open() {
        document.getElementById('start-menu').classList.remove('hidden');
        this.isOpen = true;
        const searchInput = document.getElementById('start-search-input');
        if (searchInput) setTimeout(() => searchInput.focus(), 100);
    },
    
    close() {
        document.getElementById('start-menu').classList.add('hidden');
        this.isOpen = false;
        // Clear search
        const searchInput = document.getElementById('start-search-input');
        const taskbarSearch = document.getElementById('search-input');
        if (searchInput) searchInput.value = '';
        if (taskbarSearch) taskbarSearch.value = '';
        this.filterApps('');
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
                    <div style="margin-bottom:30px;">
                        <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;width:40px;height:40px;margin:0 auto;">
                            <div style="background:#0078d4;border-radius:2px;"></div>
                            <div style="background:#0078d4;border-radius:2px;"></div>
                            <div style="background:#0078d4;border-radius:2px;"></div>
                            <div style="background:#0078d4;border-radius:2px;"></div>
                        </div>
                    </div>
                    <p style="font-size:16px;margin-bottom:10px;">Завершение работы...</p>
                    <p style="font-size:11px;color:#444;">Windows 12 by Владеш & Вихрум</p>
                    <p style="font-size:11px;color:#333;margin-top:30px;cursor:pointer;padding:8px 16px;border:1px solid #333;border-radius:4px;" onclick="location.reload()">Перезагрузить</p>
                </div>
            `;
            document.body.style.opacity = '1';
        }, 1000);
    }
};
