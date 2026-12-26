const { Pool } = require('pg');

let pool = null;

/**
 * Devuelve el pool de conexiones de PostgreSQL y lo crea la primera vez.
 * Reutilizar el pool evita abrir una conexión por cada consulta.
 */
function obtenerPool() {
  if (!pool) {
    pool = new Pool({
      user: process.env.PG_USER,
      host: process.env.PG_HOST,
      database: process.env.PG_DATABASE,
      password: process.env.PG_PASSWORD,
      port: Number(process.env.PG_PORT) || 5432,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    });

    pool.on('error', (error) => {
      console.error('Error inesperado en el pool de PostgreSQL:', error.message);
    });
  }
  return pool;
}

/**
 * Interfaz de acceso a datos usada por los controladores.
 * Conserva la firma `getData(consulta, parametros, callback)`.
 * En caso de error registra el mensaje y devuelve una lista vacía para que
 * el controlador pueda responder en lugar de dejar la petición colgada.
 */
function DB(config) {
  config = config || {};
}

DB.prototype.getData = async function (Query, Data, callback) {
  if (typeof Data === 'function') {
    callback = Data;
    Data = [];
  }
  try {
    const resultado = await obtenerPool().query(Query, Data || []);
    // Se difiere el callback para que el código que espera la consulta termine de
    // inicializar sus funciones antes de que el callback las use.
    setImmediate(() => callback(resultado.rows));
  } catch (error) {
    console.error('Error al ejecutar consulta en PostgreSQL:', error.message);
    setImmediate(() => callback([]));
  }
};

/** Cierra el pool de conexiones (usado al apagar el servidor). */
DB.prototype.cerrar = async function () {
  if (pool) {
    await pool.end();
    pool = null;
  }
};

module.exports = DB;
