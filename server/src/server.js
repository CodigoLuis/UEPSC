const path = require('path');

/* Cargar variables de entorno desde server/.env sin depender del directorio actual */
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const express = require('express');
const cors = require('cors');
const limitarIntentos = require('./middleware/limitarIntentos');

/* Validación temprana de configuración: mejor fallar al arrancar que en una petición */
const variablesRequeridas = [
	'SERVER_PORT', 'CLIENT_PORT_URL',
	'PG_HOST', 'PG_PORT', 'PG_DATABASE', 'PG_USER', 'PG_PASSWORD',
	'JWT_SECRET'
];
const variablesFaltantes = variablesRequeridas.filter((nombre) => !process.env[nombre]);
if (variablesFaltantes.length > 0) {
	console.error('Faltan variables de entorno en server/.env: ' + variablesFaltantes.join(', '));
	process.exit(1);
}

const app = express();
app.disable('x-powered-by');

/* Encabezados básicos de seguridad */
app.use((req, res, next) => {
	res.setHeader('X-Content-Type-Options', 'nosniff');
	res.setHeader('X-Frame-Options', 'SAMEORIGIN');
	res.setHeader('Referrer-Policy', 'no-referrer');
	res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
	next();
});

app.use(cors({
	origin: process.env.CLIENT_PORT_URL
}));

/*base de datos*/
const DB = require('./configDB/index');
global.globalDataBaseUEPSC = new DB();

/* Datos iniciales (tipos de usuario, operador, municipios, tipos de proyecto, líneas) */
require('./configDB/models/insert/typeUsers');
require('./configDB/models/insert/operador');
require('./configDB/models/insert/municipalities');
require('./configDB/models/insert/typeProjects');
require('./configDB/models/insert/lineOfResearch');

/*Habilitar express.json*/
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));
app.use(express.static(path.join(__dirname, '../public')));

/* Estado del servicio */
app.get('/api/salud', (req, res) => {
	global.globalDataBaseUEPSC.getData('SELECT 1 AS ok', [], (filas) => {
		const baseDatosOk = Array.isArray(filas) && filas.length > 0;
		res.status(baseDatosOk ? 200 : 503).json({
			servicio: 'ok',
			baseDatos: baseDatosOk ? 'ok' : 'sin conexión'
		});
	});
});

/* Límite de intentos en los inicios de sesión */
const limitarSesion = limitarIntentos({ ventanaMs: 15 * 60 * 1000, maximo: 20 });
app.use('/api/auth/session', limitarSesion);
app.use('/api/operator/session', limitarSesion);

/*rutas importadas*/
/*rutas operador*/
app.use('/api/operator', require('./routes/operatorAuth'));

/*rutas de opciones*/
app.use('/api/options', require('./routes/options'));

/*rutas usuario*/
app.use('/api', require('./routes/auth'));
app.use('/api/session', require('./routes/group'));
app.use('/api/session', require('./routes/project'));
// SC
app.use('/api/session', require('./routes/groupSC'));
app.use('/api/session', require('./routes/projectSC'));
// Reportes
app.use('/api/session/reports', require('./routes/reports'));

/* Ruta no encontrada */
app.use((req, res) => {
	res.status(404).json({ message: 'Ruta no encontrada' });
});

/* Manejador central de errores: no expone detalles internos al cliente */
app.use((err, req, res, next) => {
	if (res.headersSent) return next(err);

	if (err.type === 'entity.parse.failed' || (err instanceof SyntaxError && err.status === 400)) {
		return res.status(400).json({ message: 'El cuerpo de la petición no es un JSON válido' });
	}
	if (err.type === 'entity.too.large') {
		return res.status(413).json({ message: 'La petición supera el tamaño permitido' });
	}

	console.error('Error no controlado:', err.message);
	res.status(500).json({ message: 'Error interno del servidor' });
});

/*puerto de la app*/
const PORT = process.env.SERVER_PORT;

/*arracando servidor*/
app.listen(PORT, () => {
	console.log(`El servidor está escuchando en el puerto ${PORT}`);
});

/*
 * Red de seguridad: algunos controladores antiguos ejecutan bases de datos dentro
 * de callbacks. Si uno lanza una excepción no controlada, se registra el error
 * pero el servidor sigue atendiendo el resto de peticiones.
 */
process.on('uncaughtException', (error) => {
	console.error('Excepción no controlada:', error.message);
});
process.on('unhandledRejection', (motivo) => {
	console.error('Promesa rechazada sin manejar:', motivo && motivo.message ? motivo.message : motivo);
});

/* Apagado ordenado del pool de conexiones */
process.on('SIGINT', async () => {
	await global.globalDataBaseUEPSC.cerrar();
	process.exit(0);
});
