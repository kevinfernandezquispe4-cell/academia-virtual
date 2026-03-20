// ============================================
// SISTEMA DE ANÁLISIS Y ESTADÍSTICAS
// ============================================

class Analytics {
    constructor() {
        this.events = [];
        this.loadEvents();
    }

    logEvent(eventName, data = {}) {
        const event = {
            name: eventName,
            data,
            timestamp: new Date(),
            user: academia.currentUser?.id
        };

        this.events.push(event);
        this.saveEvents();

        console.log(`📊 Evento: ${eventName}`, data);
    }

    getTeacherStats(teacherId) {
        const alumnos = JSON.parse(localStorage.getItem('alumnos')) || [];
        const tareas = JSON.parse(localStorage.getItem('tareas')) || [];
        const horarios = JSON.parse(localStorage.getItem('horarios')) || [];

        return {
            totalAlumnos: alumnos.length,
            alumnosPorPlan: {
                basico: alumnos.filter(a => a.plan === 'basico').length,
                intensivo: alumnos.filter(a => a.plan === 'intensivo').length,
                personalizado: alumnos.filter(a => a.plan === 'personalizado').length
            },
            totalTareas: tareas.length,
            totalHorarios: horarios.length,
            coinsDistribuidos: alumnos.reduce((sum, a) => sum + a.coins, 0),
            alumnosActivos: alumnos.filter(a => a.coins > 0).length
        };
    }

    getStudentStats(studentId) {
        const alumnos = JSON.parse(localStorage.getItem('alumnos')) || [];
        const alumno = alumnos.find(a => a.id == studentId);

        if (!alumno) return null;

        return {
            nombre: alumno.nombre,
            plan: alumno.plan,
            coins: alumno.coins,
            posicionRanking: this.getStudentRanking(studentId),
            historicoCoins: this.getCoinsHistory(studentId),
            tasaCompletacion: 80,
            asistencia: 12,
            tareasCompletadas: 8
        };
    }

    getStudentRanking(studentId) {
        const alumnos = JSON.parse(localStorage.getItem('alumnos')) || [];
        const sorted = alumnos.sort((a, b) => b.coins - a.coins);
        return sorted.findIndex(a => a.id == studentId) + 1;
    }

    getCoinsHistory(studentId) {
        return this.events.filter(e =>
            e.name.includes('coins') && e.data.studentId === studentId
        );
    }

    saveEvents() {
        localStorage.setItem('academia_events', JSON.stringify(this.events));
    }

    loadEvents() {
        const saved = localStorage.getItem('academia_events');
        if (saved) {
            try {
                this.events = JSON.parse(saved);
            } catch (e) {
                this.events = [];
            }
        }
    }

    generateReport(type, data) {
        const report = {
            type,
            data,
            generatedAt: new Date(),
            generatedBy: academia.currentUser?.nombre
        };

        localStorage.setItem(`report_${Date.now()}`, JSON.stringify(report));
        return report;
    }
}

const analytics = new Analytics();