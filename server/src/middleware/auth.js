const jwt = require('jsonwebtoken');
const { obtenerSecretoJwt } = require('../lib/seguridad');

module.exports = function (req, res, next) {
	/* Leer el token del encabezado */
	const token = req.header('uptos-auth-token');

	if (!token) {
		return res.status(401).json({ message: 'Usuario no autenticado', msg: 'No hay token, permiso no válido' });
	}

	let secreto;
	try {
		secreto = obtenerSecretoJwt();
	} catch (error) {
		console.error(error.message);
		return res.status(500).json({ message: 'Configuración del servidor incompleta' });
	}

	/* Validar el token */
	try {
		const cifrado = jwt.verify(token, secreto);
		req.usuario = cifrado.usuario;
		next();
	} catch (error) {
		return res.status(401).json({ message: 'Sesión no válida o expirada', msg: 'token no válido' });
	}
};
