// ============================================
// SISTEMA DE NOTIFICACIONES
// ============================================

class NotificationSystem {
    constructor() {
        this.notifications = [];
        this.maxNotifications = 50;
        this.loadNotifications();
    }

    add(title, message, type = 'info', action = null) {
        const notification = {
            id: Date.now(),
            title,
            message,
            type,
            action,
            timestamp: new Date(),
            read: false
        };

        this.notifications.unshift(notification);

        if (this.notifications.length > this.maxNotifications) {
            this.notifications.pop();
        }

        this.saveNotifications();
        this.showToast(notification);
        return notification;
    }

    showToast(notification) {
        const toast = document.createElement('div');
        toast.className = `notification-toast notification-${notification.type}`;
        toast.innerHTML = `
            <div class="toast-icon">${this.getIcon(notification.type)}</div>
            <div class="toast-content">
                <strong>${notification.title}</strong>
                <p>${notification.message}</p>
            </div>
            <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
        `;

        const container = document.getElementById('notificationContainer') ||
                         this.createContainer();
        container.appendChild(toast);

        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, 5000);
    }

    createContainer() {
        const container = document.createElement('div');
        container.id = 'notificationContainer';
        container.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            max-width: 400px;
        `;
        document.body.appendChild(container);
        return container;
    }

    getIcon(type) {
        const icons = {
            'info': 'ℹ️',
            'success': '✅',
            'warning': '⚠️',
            'error': '❌'
        };
        return icons[type] || 'ℹ️';
    }

    getAll() {
        return this.notifications;
    }

    getUnread() {
        return this.notifications.filter(n => !n.read);
    }

    markAsRead(id) {
        const notif = this.notifications.find(n => n.id === id);
        if (notif) {
            notif.read = true;
            this.saveNotifications();
        }
    }

    saveNotifications() {
        localStorage.setItem('academia_notifications', JSON.stringify(this.notifications));
    }

    loadNotifications() {
        const saved = localStorage.getItem('academia_notifications');
        if (saved) {
            try {
                this.notifications = JSON.parse(saved);
            } catch (e) {
                console.error('Error cargando notificaciones:', e);
                this.notifications = [];
            }
        }
    }

    clearAll() {
        this.notifications = [];
        this.saveNotifications();
    }
}

const notificationSystem = new NotificationSystem();

const style = document.createElement('style');
style.textContent = `
    .notification-toast {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        background: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        margin-bottom: 1rem;
        animation: slideIn 0.3s ease;
        border-left: 4px solid #0066CC;
    }

    .notification-toast.notification-success {
        border-left-color: #4CAF50;
    }

    .notification-toast.notification-warning {
        border-left-color: #FFC107;
    }

    .notification-toast.notification-error {
        border-left-color: #F44336;
    }

    .toast-icon {
        font-size: 1.5rem;
        flex-shrink: 0;
    }

    .toast-content {
        flex: 1;
    }

    .toast-content strong {
        display: block;
        color: #0066CC;
        margin-bottom: 0.25rem;
    }

    .toast-content p {
        margin: 0;
        color: #666;
        font-size: 0.9rem;
    }

    .toast-close {
        background: none;
        border: none;
        font-size: 1.2rem;
        cursor: pointer;
        color: #999;
        flex-shrink: 0;
    }

    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);