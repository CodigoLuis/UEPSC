/**
 * Limitador de intentos en memoria (sin dependencias externas).
 * Pensado para frenar ataques de fuerza bruta en los inicios de sesión.
 * En un despliegue con varias instancias se reemplaza por un almacén compartido.
 */

/**
 * Crea un middleware de Express que limita peticiones por IP dentro de una ventana de tiempo.
 * @param {{ ventanaMs?: number, maximo?: number }} [opciones]
 * @returns {import('express').RequestHandler}
 */
function limitarIntentos({ ventanaMs = 15 * 60 * 1000, maximo = 20 } = {}) {
  const registros = new Map();

  return function (req, res, next) {
    const ahora = Date.now();
    const clave = req.ip || (req.socket && req.socket.remoteAddress) || 'desconocido';
    let registro = registros.get(clave);

    if (!registro || ahora > registro.expira) {
      registro = { cuenta: 0, expira: ahora + ventanaMs };
      registros.set(clave, registro);
    }

    registro.cuenta += 1;

    // Limpieza periódica para no crecer sin control.
    if (registros.size > 5000) {
      for (const [llave, valor] of registros) {
        if (ahora > valor.expira) registros.delete(llave);
      }
    }

    if (registro.cuenta > maximo) {
      const segundos = Math.max(1, Math.ceil((registro.expira - ahora) / 1000));
      res.setHeader('Retry-After', String(segundos));
      return res.status(429).json({
        message: 'Demasiados intentos. Espera unos minutos antes de volver a intentarlo.'
      });
    }

    next();
  };
}

module.exports = limitarIntentos;
