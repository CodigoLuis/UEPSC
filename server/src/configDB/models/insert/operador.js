const moment = require('moment');
const bcryptjs = require('bcryptjs');
const Database = globalDataBaseUEPSC;

const usuarioInicial = process.env.OPERADOR_USUARIO;
const claveInicial = process.env.OPERADOR_CLAVE_INICIAL;

/**
 * Crea el operador inicial solo si la tabla está vacía.
 * Las credenciales se toman de server/.env, nunca del código fuente.
 */
async function iniciar() {
	if (!usuarioInicial || !claveInicial) {
		console.warn('Semilla de operador omitida: define OPERADOR_USUARIO y OPERADOR_CLAVE_INICIAL en server/.env');
		return;
	}

	moment.locale('es');
	const today = moment().format();
	const salt = await bcryptjs.genSalt(10);
	const claveCifrada = await bcryptjs.hash(claveInicial, salt);

	Database.getData('SELECT * FROM operador', [], function (resdb) {
		if (resdb && resdb.length >= 1) {
			console.log('La tabla operador ya tiene datos; se omite la semilla.');
			return;
		}

		Database.getData(
			'INSERT INTO operador(id, usuario, clave, fecha, pnf, pnf_num) VALUES($1, $2, $3, $4, $5, $6)',
			['1', usuarioInicial, claveCifrada, today, 'INGENIERIA EN INFORMÁTICA', 14],
			function () {
				console.log('Operador inicial creado desde las variables de entorno.');
			}
		);
	});
}

iniciar().catch((error) => {
	console.error('Error al crear el operador inicial:', error.message);
});
