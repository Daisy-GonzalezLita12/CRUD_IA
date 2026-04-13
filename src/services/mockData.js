/**
 * Servicio de datos mock - Genera 1000 registros simulados
 * y maneja las operaciones CRUD del dashboard
 */

// Nombres y apellidos para generar datos realistas
const nombres = [
  'Carlos', 'María', 'Juan', 'Ana', 'Pedro', 'Laura', 'Miguel', 'Sofía',
  'Diego', 'Valentina', 'Andrés', 'Camila', 'Ricardo', 'Isabella', 'Fernando',
  'Daniela', 'Roberto', 'Lucía', 'Alejandro', 'Gabriela', 'José', 'Mariana',
  'Luis', 'Paula', 'David', 'Natalia', 'Javier', 'Andrea', 'Francisco', 'Elena'
]

const apellidos = [
  'García', 'Rodríguez', 'Martínez', 'López', 'González', 'Hernández',
  'Pérez', 'Sánchez', 'Ramírez', 'Torres', 'Flores', 'Rivera', 'Gómez',
  'Díaz', 'Cruz', 'Morales', 'Reyes', 'Gutiérrez', 'Ortiz', 'Ramos'
]

const descripciones = [
  'Registro de actividad principal del sistema',
  'Operación de mantenimiento programada',
  'Actualización de datos del módulo',
  'Revisión de seguridad completada',
  'Backup automático del servidor',
  'Sincronización de base de datos',
  'Auditoría de acceso realizada',
  'Configuración de parámetros actualizada',
  'Reporte generado exitosamente',
  'Proceso de validación finalizado',
  'Migración de datos completada',
  'Optimización de rendimiento aplicada',
  'Registro de monitoreo del servicio',
  'Verificación de integridad de datos',
  'Notificación del sistema procesada',
  'Tarea de limpieza ejecutada',
  'Evento de seguridad registrado',
  'Análisis de métricas completado',
  'Proceso de integración finalizado',
  'Checkpoint del sistema creado'
]

const categorias = ['Sistema', 'Usuario', 'Seguridad', 'Datos', 'Red', 'Aplicación']
const estados = ['Activo', 'Inactivo', 'Pendiente', 'Completado']

/**
 * Genera una fecha aleatoria dentro del último año
 */
function randomDate () {
  const end = new Date()
  const start = new Date()
  start.setFullYear(start.getFullYear() - 1)
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
  return date.toISOString().split('T')[0]
}

/**
 * Genera un nombre completo aleatorio
 */
function randomName () {
  const nombre = nombres[Math.floor(Math.random() * nombres.length)]
  const apellido = apellidos[Math.floor(Math.random() * apellidos.length)]
  return `${nombre} ${apellido}`
}

/**
 * Genera los 1000 registros mock
 */
function generateRecords () {
  const records = []
  for (let i = 1; i <= 1000; i++) {
    records.push({
      id: i,
      nombre: randomName(),
      descripcion: descripciones[Math.floor(Math.random() * descripciones.length)],
      fecha: randomDate(),
      categoria: categorias[Math.floor(Math.random() * categorias.length)],
      estado: estados[Math.floor(Math.random() * estados.length)]
    })
  }
  return records
}

// Cache de registros para mantener consistencia
let cachedRecords = null

/**
 * Simula delay de red
 */
function delay (ms = 600) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// ============================================
// API MOCK - Endpoints simulados
// ============================================

/**
 * GET /api/records - Obtiene los 1000 registros
 * Soporta paginación y búsqueda
 */
export async function fetchRecords ({ page = 1, perPage = 20, search = '', categoria = '' } = {}) {
  await delay(Math.random() * 400 + 300)

  if (!cachedRecords) {
    cachedRecords = generateRecords()
  }

  let filtered = [...cachedRecords]

  // Filtro de búsqueda
  if (search) {
    const term = search.toLowerCase()
    filtered = filtered.filter(
      r =>
        r.nombre.toLowerCase().includes(term) ||
        r.descripcion.toLowerCase().includes(term) ||
        r.id.toString().includes(term)
    )
  }

  // Filtro de categoría
  if (categoria) {
    filtered = filtered.filter(r => r.categoria === categoria)
  }

  const total = filtered.length
  const totalPages = Math.ceil(total / perPage)
  const start = (page - 1) * perPage
  const data = filtered.slice(start, start + perPage)

  return {
    data,
    meta: {
      page,
      perPage,
      total,
      totalPages
    }
  }
}

/**
 * POST /api/users - Crear usuario
 */
export async function createUser (userData) {
  try {
    const response = await fetch('http://localhost:8080/api/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Error al crear usuario');
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || 'Error de conexión con el servidor');
  }
}

/**
 * POST /api/products - Crear producto
 */
export async function createProduct (productData) {
  try {
    const response = await fetch('http://localhost:8080/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(productData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Error al crear producto');
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || 'Error de conexión con el servidor');
  }
}

/**
 * POST /api/orders - Crear orden
 */
export async function createOrder (orderData) {
  try {
    const response = await fetch('http://localhost:8080/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(orderData)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Error al crear orden');
    }

    return await response.json();
  } catch (error) {
    throw new Error(error.message || 'Error de conexión con el servidor');
  }
}

export { categorias, estados }
