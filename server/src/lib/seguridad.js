/**
 * Utilidades de seguridad compartidas por el servidor.
 * Sin dependencias externas para que puedan probarse con `node --test`.
 */
const EXTENSIONES_PERMITIDAS = ['pdf', 'png', 'jpg', 'jpeg', 'doc', 'docx', 'xls', 'xlsx', 'txt'];

/**
 * Devuelve el secreto JWT desde las variables de entorno.
 * Falla de forma explícita si no existe o es demasiado corto.
 * @returns {string}
 */
function obtenerSecretoJwt() {
  const secreto = process.env.JWT_SECRET;
  if (typeof secreto !== 'string' || secreto.trim().length < 32) {
    throw new Error('JWT_SECRET no está definido o tiene menos de 32 caracteres. Configúralo en server/.env');
  }
  return secreto;
}

/**
 * Limpia un valor para usarlo como parte de una ruta o nombre de carpeta.
 * Quita acentos, separadores de ruta y caracteres no alfanuméricos.
 * @param {unknown} valor - Valor de entrada (por ejemplo, un encabezado HTTP).
 * @param {string} [respaldo='general'] - Valor a devolver si quedó vacío.
 * @returns {string}
 */
function sanearSegmentoRuta(valor, respaldo = 'general') {
  if (typeof valor !== 'string') return respaldo;
  const limpio = valor
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 64);
  return limpio || respaldo;
}

/**
 * Indica si una extensión está en la lista blanca de archivos permitidos.
 * @param {string} extension - Extensión sin punto (por ejemplo, "pdf").
 * @returns {boolean}
 */
function extensionPermitida(extension) {
  if (typeof extension !== 'string') return false;
  return EXTENSIONES_PERMITIDAS.includes(extension.toLowerCase().trim());
}

module.exports = {
  EXTENSIONES_PERMITIDAS,
  obtenerSecretoJwt,
  sanearSegmentoRuta,
  extensionPermitida
};
