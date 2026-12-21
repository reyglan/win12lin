/**
 * Notification Center
 * Управление центром уведомлений Windows 12
 */

const NotificationCenter = {
    isOpen: false,
    notifications: [],
    
    init() {
        const notifBtn = document.getElementById('notif-btn');
        const nc = document.getElementById('notification-center');
        const clearAll = document.getElementById('nc-clear-all');
        
        notifBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.toggle();
        });
        
        clearAll.addEventListener('click', () => {
            this.clearAll();
        });
        
        // Quick tiles
        document.querySelectorAll('.quick-tile').forEach(tile => {
            tile.addEventListener('click', () => {
                tile.classList.toggle('active');
            });
        });
        
        // Close on outside click
        document.addEventListener('click', (e) => {
            if (this.isOpen && !nc.contains(e.target) && !notifBtn.contains(e.target)) {
                this.close();
            }
        });
    },
    
    toggle() {
        if (this.isOpen) this.close();
        else this.open();
    },
    
    open() {
        document.getElementById('notification-center').classList.remove('hidden');
        this.isOpen = true;
    },
    
    close() {
        document.getElementById('notification-center').classList.add('hidden');
        this.isOpen = false;
    },
    
    addNotification(title, text, icon = '📢') {
        const ncList = document.getElementById('nc-list');
        const item = document.createElement('div');
        item.className = 'nc-item';
        item.innerHTML = `
            <div class="nc-icon">${icon}</div>
            <div class="nc-content">
                <div class="nc-title">${title}</div>
                <div class="nc-text">${text}</div>
                <div class="nc-time">Только что</div>
            </div>
        `;
        ncList.insertBefore(item, ncList.firstChild);
        
        // Show toast
        this.showToast(title, text, icon);
    },
    
    showToast(title, text, icon) {
        const toast = document.createElement('div');
        toast.className = 'toast-notification';
        toast.innerHTML = `
            <span class="toast-icon">${icon}</span>
            <div class="toast-content">
                <div class="toast-title">${title}</div>
                <div class="toast-text">${text}</div>
            </div>
        `;
        
        // Add toast styles dynamically
        if (!document.getElementById('toast-styles')) {
            const style = document.createElement('style');
            style.id = 'toast-styles';
            style.textContent = `
                .toast-notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: rgba(30, 30, 42, 0.95);
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 10px;
                    padding: 12px 16px;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    z-index: 9999;
                    animation: toastSlide 0.3s ease;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.4);
                    max-width: 300px;
                }
                @keyframes toastSlide {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                .toast-icon { font-size: 22px; }
                .toast-content { flex: 1; }
                .toast-title { color: white; font-size: 12px; font-weight: 600; font-family: 'Segoe UI', sans-serif; }
                .toast-text { color: rgba(255,255,255,0.6); font-size: 11px; font-family: 'Segoe UI', sans-serif; margin-top: 2px; }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.transition = 'all 0.3s';
            toast.style.transform = 'translateX(100%)';
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    },
    
    clearAll() {
        const ncList = document.getElementById('nc-list');
        ncList.innerHTML = '<div style="text-align:center;padding:30px;color:#6c7086;font-size:12px;">Нет уведомлений</div>';
    }
};
