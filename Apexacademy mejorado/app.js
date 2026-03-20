// ============================================
// APLICACIÓN CENTRAL - ACADEMIA VIRTUAL PRO
// ============================================

class AcademiaVirtual {
    constructor() {
        this.currentUser = null;
        this.userType = null; // 'profesor', 'alumno', 'padre'
        this.init();
    }

    init() {
        console.log('✅ Academia Virtual Pro iniciada');
        this.setupListeners();
        this.checkAutoLogin();
    }

    setupListeners() {
        window.addEventListener('loginSuccess', (e) => {
            this.currentUser = e.detail.user;
            this.userType = e.detail.type;
            this.saveSession();
        });

        window.addEventListener('logout', () => {
            this.currentUser = null;
            this.userType = null;
            this.clearSession();
        });
    }

    checkAutoLogin() {
        const session = this.getSession();
        if (session) {
            this.currentUser = session.user;
            this.userType = session.type;
        }
    }

    saveSession() {
        const session = {
            user: this.currentUser,
            type: this.userType,
            timestamp: Date.now()
        };
        localStorage.setItem('academia_session', JSON.stringify(session));
    }

    getSession() {
        const session = localStorage.getItem('academia_session');
        if (session) {
            try {
                const parsed = JSON.parse(session);
                if (Date.now() - parsed.timestamp < 24 * 60 * 60 * 1000) {
                    return parsed;
                }
            } catch (e) {
                console.error('Error al leer sesión:', e);
            }
        }
        return null;
    }

    clearSession() {
        localStorage.removeItem('academia_session');
    }

    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return Math.abs(hash).toString(16);
    }

    hasPermission(permission, userType = this.userType) {
        const permissions = {
            'profesor': ['crear_alumno', 'editar_horario', 'calificar', 'ver_reportes', 'gestionar_coins'],
            'alumno': ['enviar_tareas', 'canjear_coins', 'ver_calificaciones', 'ver_ranking'],
            'padre': ['ver_progreso', 'ver_calificaciones', 'descargar_reportes']
        };
        return permissions[userType]?.includes(permission) || false;
    }

    isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    isStrongPassword(password) {
        return password.length >= 8 &&
               /[A-Z]/.test(password) &&
               /[0-9]/.test(password);
    }
}

const academia = new AcademiaVirtual();