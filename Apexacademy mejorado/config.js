// ============================================
// CONFIGURACIÓN DE FIREBASE - REAL
// ============================================

import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAnalytics } from "firebase/analytics";

// Tu configuración de Firebase (REAL)
const firebaseConfig = {
  apiKey: "AIzaSyB3nIwPT5tYzMRt33qxvzQcfuWQbiebVEc",
  authDomain: "academia-virtual-64f4c.firebaseapp.com",
  databaseURL: "https://academia-virtual-64f4c-default-rtdb.firebaseio.com",
  projectId: "academia-virtual-64f4c",
  storageBucket: "academia-virtual-64f4c.firebasestorage.app",
  messagingSenderId: "60983790311",
  appId: "1:60983790311:web:422eeb1e8fe41e99477042",
  measurementId: "G-1E1HNEBZNH"
};

// ============================================
// INICIALIZAR FIREBASE
// ============================================

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const analytics = getAnalytics(app);

console.log('✅ Firebase inicializado correctamente');

// ============================================
// FUNCIONES DE ALMACENAMIENTO EN FIREBASE
// ============================================

import { ref, set, get, update, remove, onValue } from "firebase/database";

// CREAR ALUMNO
function crearAlumnoFirebase(alumno) {
    return new Promise((resolve, reject) => {
        const id = Date.now().toString();
        const alumnoRef = ref(database, 'alumnos/' + id);
        
        set(alumnoRef, {
            id: id,
            nombre: alumno.nombre,
            email: alumno.email,
            usuario: alumno.usuario,
            password: alumno.password,
            plan: alumno.plan,
            coins: alumno.coins,
            createdAt: new Date().toISOString()
        })
        .then(() => {
            console.log('✅ Alumno guardado en Firebase');
            resolve(id);
        })
        .catch(error => {
            console.error('❌ Error guardando alumno:', error);
            reject(error);
        });
    });
}

// OBTENER TODOS LOS ALUMNOS
function obtenerAlumnosFirebase(callback) {
    const alumnosRef = ref(database, 'alumnos');
    onValue(alumnosRef, (snapshot) => {
        const datos = snapshot.val();
        if (datos) {
            const alumnos = Object.values(datos);
            callback(alumnos);
        } else {
            callback([]);
        }
    }, (error) => {
        console.error('❌ Error obteniendo alumnos:', error);
        callback([]);
    });
}

// OBTENER UN ALUMNO ESPECÍFICO
function obtenerAlumnoFirebase(alumnoId, callback) {
    const alumnoRef = ref(database, 'alumnos/' + alumnoId);
    get(alumnoRef)
        .then((snapshot) => {
            if (snapshot.exists()) {
                callback(snapshot.val());
            } else {
                callback(null);
            }
        })
        .catch((error) => {
            console.error('❌ Error obteniendo alumno:', error);
            callback(null);
        });
}

// ACTUALIZAR COINS DE UN ALUMNO
function actualizarCoinsFirebase(alumnoId, nuevosMonto) {
    return new Promise((resolve, reject) => {
        const coinsRef = ref(database, 'alumnos/' + alumnoId + '/coins');
        set(coinsRef, nuevosMonto)
            .then(() => {
                console.log('✅ Coins actualizados en Firebase');
                resolve();
            })
            .catch(error => {
                console.error('❌ Error actualizando coins:', error);
                reject(error);
            });
    });
}

// GUARDAR TAREA
function guardarTareaFirebase(tarea) {
    return new Promise((resolve, reject) => {
        const id = Date.now().toString();
        const tareaRef = ref(database, 'tareas/' + id);
        
        set(tareaRef, {
            id: id,
            titulo: tarea.titulo,
            descripcion: tarea.descripcion,
            dias: tarea.dias,
            tipo: tarea.tipo,
            link: tarea.link,
            createdAt: new Date().toISOString()
        })
        .then(() => {
            console.log('✅ Tarea guardada en Firebase');
            resolve(id);
        })
        .catch(error => {
            console.error('❌ Error guardando tarea:', error);
            reject(error);
        });
    });
}

// OBTENER TODAS LAS TAREAS
function obtenerTareasFirebase(callback) {
    const tareasRef = ref(database, 'tareas');
    onValue(tareasRef, (snapshot) => {
        const datos = snapshot.val();
        if (datos) {
            const tareas = Object.values(datos);
            callback(tareas);
        } else {
            callback([]);
        }
    }, (error) => {
        console.error('❌ Error obteniendo tareas:', error);
        callback([]);
    });
}

// GUARDAR PRODUCTO
function guardarProductoFirebase(producto) {
    return new Promise((resolve, reject) => {
        const id = Date.now().toString();
        const productoRef = ref(database, 'productos/' + id);
        
        set(productoRef, {
            id: id,
            nombre: producto.nombre,
            precio: producto.precio,
            icono: producto.icono,
            descripcion: producto.descripcion
        })
        .then(() => {
            console.log('✅ Producto guardado en Firebase');
            resolve(id);
        })
        .catch(error => {
            console.error('❌ Error guardando producto:', error);
            reject(error);
        });
    });
}

// OBTENER TODOS LOS PRODUCTOS
function obtenerProductosFirebase(callback) {
    const productosRef = ref(database, 'productos');
    onValue(productosRef, (snapshot) => {
        const datos = snapshot.val();
        if (datos) {
            const productos = Object.values(datos);
            callback(productos);
        } else {
            callback([]);
        }
    }, (error) => {
        console.error('❌ Error obteniendo productos:', error);
        callback([]);
    });
}

// GUARDAR HORARIO
function guardarHorarioFirebase(horario) {
    return new Promise((resolve, reject) => {
        const id = Date.now().toString();
        const horarioRef = ref(database, 'horarios/' + id);
        
        set(horarioRef, {
            id: id,
            materia: horario.materia,
            plan: horario.plan,
            dia: horario.dia,
            hora: horario.hora,
            link: horario.link,
            createdAt: new Date().toISOString()
        })
        .then(() => {
            console.log('✅ Horario guardado en Firebase');
            resolve(id);
        })
        .catch(error => {
            console.error('❌ Error guardando horario:', error);
            reject(error);
        });
    });
}

// OBTENER TODOS LOS HORARIOS
function obtenerHorariosFirebase(callback) {
    const horariosRef = ref(database, 'horarios');
    onValue(horariosRef, (snapshot) => {
        const datos = snapshot.val();
        if (datos) {
            const horarios = Object.values(datos);
            callback(horarios);
        } else {
            callback([]);
        }
    }, (error) => {
        console.error('❌ Error obteniendo horarios:', error);
        callback([]);
    });
}

// GUARDAR CALIFICACIÓN
function guardarCalificacionFirebase(calificacion) {
    return new Promise((resolve, reject) => {
        const id = Date.now().toString();
        const calificacionRef = ref(database, 'calificaciones/' + id);
        
        set(calificacionRef, {
            id: id,
            studentId: calificacion.studentId,
            materia: calificacion.materia,
            calificacion: calificacion.calificacion,
            comentario: calificacion.comentario,
            fecha: new Date().toISOString(),
            profesor: calificacion.profesor
        })
        .then(() => {
            console.log('✅ Calificación guardada en Firebase');
            resolve(id);
        })
        .catch(error => {
            console.error('❌ Error guardando calificación:', error);
            reject(error);
        });
    });
}

// OBTENER CALIFICACIONES POR ALUMNO
function obtenerCalificacionesAlumnoFirebase(alumnoId, callback) {
    const calificacionesRef = ref(database, 'calificaciones');
    onValue(calificacionesRef, (snapshot) => {
        const datos = snapshot.val();
        if (datos) {
            const calificaciones = Object.values(datos)
                .filter(c => c.studentId === alumnoId);
            callback(calificaciones);
        } else {
            callback([]);
        }
    }, (error) => {
        console.error('❌ Error obteniendo calificaciones:', error);
        callback([]);
    });
}

// ELIMINAR UN DOCUMENTO
function eliminarDocumentoFirebase(ruta, id) {
    return new Promise((resolve, reject) => {
        const docRef = ref(database, ruta + '/' + id);
        remove(docRef)
            .then(() => {
                console.log('✅ Documento eliminado');
                resolve();
            })
            .catch(error => {
                console.error('❌ Error eliminando:', error);
                reject(error);
            });
    });
}

// ACTUALIZAR UN DOCUMENTO
function actualizarDocumentoFirebase(ruta, id, datos) {
    return new Promise((resolve, reject) => {
        const docRef = ref(database, ruta + '/' + id);
        update(docRef, datos)
            .then(() => {
                console.log('✅ Documento actualizado');
                resolve();
            })
            .catch(error => {
                console.error('❌ Error actualizando:', error);
                reject(error);
            });
    });
}

// SINCRONIZAR DATOS LOCALES CON FIREBASE
function sincronizarConFirebase() {
    console.log('📤 Sincronizando datos con Firebase...');

    const alumnos = JSON.parse(localStorage.getItem('alumnos')) || [];
    const tareas = JSON.parse(localStorage.getItem('tareas')) || [];
    const horarios = JSON.parse(localStorage.getItem('horarios')) || [];
    const productos = JSON.parse(localStorage.getItem('productos')) || [];

    alumnos.forEach(alumno => {
        crearAlumnoFirebase(alumno);
    });

    tareas.forEach(tarea => {
        guardarTareaFirebase(tarea);
    });

    horarios.forEach(horario => {
        guardarHorarioFirebase(horario);
    });

    productos.forEach(producto => {
        guardarProductoFirebase(producto);
    });

    if (typeof notificationSystem !== 'undefined') {
        notificationSystem.add('✅ Sincronización completa', 'Todos los datos están en Firebase', 'success');
    }
}

// DESCARGAR TODOS LOS DATOS DE FIREBASE
function descargarTodosLosDatosFirebase() {
    console.log('📥 Descargando todos los datos de Firebase...');

    Promise.all([
        new Promise(resolve => {
            const alumnosRef = ref(database, 'alumnos');
            get(alumnosRef).then(snapshot => {
                const alumnos = snapshot.val() || {};
                localStorage.setItem('alumnos', JSON.stringify(Object.values(alumnos)));
                resolve();
            });
        }),
        new Promise(resolve => {
            const tareasRef = ref(database, 'tareas');
            get(tareasRef).then(snapshot => {
                const tareas = snapshot.val() || {};
                localStorage.setItem('tareas', JSON.stringify(Object.values(tareas)));
                resolve();
            });
        }),
        new Promise(resolve => {
            const horariosRef = ref(database, 'horarios');
            get(horariosRef).then(snapshot => {
                const horarios = snapshot.val() || {};
                localStorage.setItem('horarios', JSON.stringify(Object.values(horarios)));
                resolve();
            });
        }),
        new Promise(resolve => {
            const productosRef = ref(database, 'productos');
            get(productosRef).then(snapshot => {
                const productos = snapshot.val() || {};
                localStorage.setItem('productos', JSON.stringify(Object.values(productos)));
                resolve();
            });
        })
    ]).then(() => {
        if (typeof notificationSystem !== 'undefined') {
            notificationSystem.add('✅ Descarga completa', 'Los datos están en tu dispositivo', 'success');
        }
    }).catch(error => {
        console.error('❌ Error descargando:', error);
    });
}

// CREAR BACKUP EN FIREBASE
function crearBackupFirebase() {
    const backup = {
        alumnos: JSON.parse(localStorage.getItem('alumnos')) || [],
        tareas: JSON.parse(localStorage.getItem('tareas')) || [],
        horarios: JSON.parse(localStorage.getItem('horarios')) || [],
        productos: JSON.parse(localStorage.getItem('productos')) || [],
        calificaciones: JSON.parse(localStorage.getItem('calificaciones')) || [],
        timestamp: new Date().toISOString()
    };

    const id = Date.now().toString();
    const backupRef = ref(database, 'backups/' + id);
    set(backupRef, backup)
        .then(() => {
            if (typeof notificationSystem !== 'undefined') {
                notificationSystem.add('✅ Backup creado', 'Guardado en Firebase', 'success');
            }
        })
        .catch(error => {
            console.error('❌ Error creando backup:', error);
        });
}

// VERIFICAR CONEXIÓN CON FIREBASE
function verificarConexionFirebase() {
    const connectedRef = ref(database, '.info/connected');
    onValue(connectedRef, (snapshot) => {
        if (snapshot.val() === true) {
            console.log('✅ Conectado a Firebase');
            if (typeof notificationSystem !== 'undefined') {
                notificationSystem.add('✅ Conectado', 'Conectado a Firebase correctamente', 'success');
            }
        } else {
            console.log('❌ Desconectado de Firebase');
            if (typeof notificationSystem !== 'undefined') {
                notificationSystem.add('❌ Desconectado', 'No hay conexión con Firebase', 'error');
            }
        }
    });
}

console.log('✅ Funciones de Firebase cargadas correctamente');