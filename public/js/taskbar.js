/**
 * Taskbar Manager
 * Управление элементами панели задач
 */

const Taskbar = {
    appItems: {},
    
    addAppItem(winData) {
        const container = document.getElementById('taskbar-apps');
        const item = document.createElement('div');
        item.className = 'taskbar-app-item active';
        item.dataset.winId = winData.id;
        item.innerHTML = winData.icon;
        item.title = winData.title;
        
        item.addEventListener('click', () => {
            if (winData.minimized) {
                WindowManager.restoreWindow(winData);
            } else if (WindowManager.activeWindow === winData) {
                WindowManager.minimizeWindow(winData);
            } else {
                WindowManager.setActive(winData);
            }
        });
        
        container.appendChild(item);
        this.appItems[winData.id] = item;
    },
    
    removeAppItem(winData) {
        const item = this.appItems[winData.id];
        if (item) {
            item.remove();
            delete this.appItems[winData.id];
        }
    },
    
    updateActive(winData) {
        Object.values(this.appItems).forEach(item => {
            item.classList.remove('active');
        });
        if (winData && this.appItems[winData.id]) {
            this.appItems[winData.id].classList.add('active');
        }
    }
};
