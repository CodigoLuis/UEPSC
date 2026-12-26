const Database = globalDataBaseUEPSC;
const { validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');
const { obtenerSecretoJwt } = require('../lib/seguridad');

exports.authenticateUser = (req, res) => {

	/*revisar si hay errores*/
	const mistakes = validationResult(req);

	if (!mistakes.isEmpty()) {
		return res.status(400).json({ "message": "Datos erróneos", "mistakes": mistakes.array() })
	}

	/*Extraer el nombre del usuario y su contraseña*/ 
	const { username, password } = req.body;

	let secreto;
	try {
		secreto = obtenerSecretoJwt();
	} catch (error) {
		console.error(error.message);
		return res.status(500).json({ message: 'Configuración del servidor incompleta' });
	}

	try {

		// busco a ver si existe el dato username y password relacionado con un usuario
		Database.getData("SELECT U.id, U.pnf, U.clave, U.cedula, U.nombre, U.apellido, T.nombre AS tipo FROM usuario AS U LEFT JOIN tipo_usuario AS T ON T.id = U.id_tipo_usuario WHERE usuario = $1", [username], async function (resdb) {

			if (resdb && resdb.length >= 1) {

				const passwordDB = resdb[0].clave;

				/*revisar que la clave suministrada por el usuario coincida con la que esta en la bd*/
				const passCorrecto = await bcryptjs.compare(password, passwordDB);

				if (!passCorrecto) {
					return res.status(400).json({ "message": "Datos erróneos", "msg": 'contraseña incorrecta' });
				}
				else {

					/*si todo es correcto crear y firmar el jwt*/
					const payload = {
						usuario: {
							id: resdb[0].id,
							pnf: resdb[0].pnf,
							cedula: resdb[0].cedula,
							nombre: resdb[0].nombre,
							apellido: resdb[0].apellido,
							correo: resdb[0].correo,
							telefono: resdb[0].telefono,
						}
					};

					/*firmar el jwt*/
					jwt.sign(payload, secreto, {
						/* expires in 24 hours*/
						expiresIn: 60 * 60 * 24,
					},
						(error, token) => {
							if (error) throw error;

							/*mensaje de confirmacion*/
							res.json({
								token,
								pnf: resdb[0].pnf,
								cedula: resdb[0].cedula,
								firstname: resdb[0].nombre,
								surname: resdb[0].apellido,
								type: resdb[0].tipo
							});
						});
				}

			}
			else {
				return res.status(400).json({ "message": "Datos erróneos", "msg": 'El usuario no existe' });
			}

		});

	} catch (error) {
		console.log(error);
	}

}

exports.confirmUserAuthentication = (req, res) => {

	try {

		// busco a ver si existe un usuario relacionado al id suministrado
		Database.getData("SELECT pnf, cedula, nombre, apellido FROM usuario WHERE id = $1", [req.usuario.id], async function (resdb) {

			if (resdb && resdb.length >= 1) {

				res.json({
					"pnf": resdb[0].pnf,
					"cedula": resdb[0].cedula,
					"firstname": resdb[0].nombre,
					"surname": resdb[0].apellido,
				});

			}
			else {
				return res.status(400).json({ "message": "Datos erróneos", "msg": 'El usuario no existe' });
			}

		});

	} catch (error) {
		console.log(error);
		res.status(500).json({ "message": "Hubo un error" });
	}
}

