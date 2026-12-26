const bcryptjs = require('bcryptjs');
const Database = globalDataBaseUEPSC;
const { validationResult } = require('express-validator');
const uuid = require('uuid');
const jwt = require('jsonwebtoken');
const { obtenerSecretoJwt } = require('../lib/seguridad');

const moment = require('moment');

// inicio de sesion del operador
exports.autenticarOperator = async (req, res) => {

	moment.locale("es");
	moment().format("L"); // 16/02/2021
	const today = moment().format();   // obtenemos la fecha actual

	/*revisar si hay errores*/
	const mistakes = validationResult(req);

	if (!mistakes.isEmpty()) {
		return res.status(400).json({ "message": "Datos erróneos", "mistakes": mistakes.array() })
	}

	if (!req.authenticatedIdentificationUPTOS.pin) {

		if (req.authenticatedIdentificationUPTOS == "500") {

			return res.status(500).json({ "message": "No hay conexión con el servidor UPTOS" })
		} else {

			return res.status(404).json({ "message": "Datos erróneos" })
		}
	}

	/*extraer el user y password*/
	const { username, password } = req.body;

	let secreto;
	try {
		secreto = obtenerSecretoJwt();
	} catch (error) {
		console.error(error.message);
		return res.status(500).json({ message: 'Configuración del servidor incompleta' });
	}

	try {

		const functionInit = async () => {

			// busco a ver si existe el dato username y password relacionado con un operador
			await Database.getData("SELECT * FROM operador WHERE usuario = $1", [username], async function (resdb) {

				if (resdb && resdb.length >= 1) {

					const passwordDB = resdb[0].clave;

					/*revisar que la clave suministrada por el usuario coincida con la que esta en la bd*/
					const passCorrecto = await bcryptjs.compare(password, passwordDB);

					if (!passCorrecto) {
						return res.status(400).json({ "message": "Datos erróneos", "msg": 'Datos erróneos' });
					} else {

						let uniqueId = await uuid.v4(); // mi id aleatorio

						// verifico que no exista el id que voy a guardar 
						await Database.getData("SELECT id FROM operador_registro WHERE id = $1", [uniqueId], async function (resdb2) {

							if (resdb2 && resdb2.length >= 1) {

								functionInit();

							} else {

								// dejo un registro de la persona que inicio sesion como operador
								await Database.getData("INSERT INTO operador_registro(id, cedula, fecha, accion, id_operador, id_usuario) VALUES($1, $2, $3, $4, $5, $6)", [uniqueId, req.authenticatedIdentificationUPTOS.pin, today, "inicio de sesion", resdb[0].id, null], async function (resdb3) {


									/*si todo es correcto crear y firmar el jwt*/
									const payload = {
										usuario: {
											id: resdb[0].id,
											pnf: resdb[0].pnf,
											pin: req.authenticatedIdentificationUPTOS.pin,
										}
									};

									/*firmar el jwt*/
									jwt.sign(payload, secreto, {
										/* expires in 24 hours*/
										expiresIn: 60 * 60 * 24,
									},
										(error, token) => {
											if (error) throw error;

											/*respuesta del servidor*/
											res.json({
												token,
												type: "operator",
											});
										});

								});

							}

						});

					}

				}
				else {
					return res.status(400).json({ "message": "Datos erróneos", "msg": 'Datos erróneos' });
				}

			});
		}

		functionInit();

	} catch (error) {
		console.log(error);
	}

}


// crear usuario 
exports.createUser = async (req, res) => {

	moment.locale("es");
	moment().format("L"); // 16/02/2021
	const today = moment().format(); // obtenemos la fecha actual

	/*revisar si hay errores*/
	const mistakes = validationResult(req);

	if (!mistakes.isEmpty()) {
		return res.status(400).json({ "message": "Datos erróneos", "mistakes": mistakes.array() })
	}

	if (!req.authenticatedIdentificationUPTOS.pin) {

		if (req.authenticatedIdentificationUPTOS == "500") {

			return res.status(500).json({ "message": "No hay conexión con el servidor UPTOS" })
		} else {

			return res.status(404).json({ "message": "Cédula errónea" })
		}
	}

	let uniqueId = await uuid.v4(); // mi id aleatorio
	let uniqueId2 = await uuid.v4(); // mi id aleatorio

	/*extraer el user y password*/
	const { username, password, type, correo, telefono } = req.body;

	const salt = await bcryptjs.genSalt(10);
	const encryptedPassword = await bcryptjs.hash(password, salt);

	try {

		// valido que la cedula no existe
		await Database.getData("SELECT * FROM usuario WHERE pnf = $1 and cedula = $2 ", [req.usuario.pnf, req.authenticatedIdentificationUPTOS.pin], async function (resdb001) {

			if (resdb001 && resdb001.length >= 1) {

				res.status(400).json({ "message": `El propietario de la cedula ${req.authenticatedIdentificationUPTOS.pin} ya tiene un usuario` })
			} else {

				// valido que el nombre de usuario no exista
				await Database.getData("SELECT * FROM usuario WHERE pnf = $1 and usuario = $2 ", [req.usuario.pnf, username], async function (resdb002) {

					if (resdb002 && resdb002.length >= 1) {

						res.status(400).json({ "message": "Nombre de usuario ya existe" })
					} else {

						// valido que el correo del usuario no exista
						await Database.getData("SELECT * FROM usuario WHERE pnf = $1 and correo = $2 ", [req.usuario.pnf, correo], async function (resdb0002) {

							if (resdb0002 && resdb0002.length >= 1) {

								res.status(400).json({ "message": `Este correo: ${correo}, ya esta en uso` })
							} else {

								const functionInit = async () => {

									await Database.getData("SELECT * FROM operador_registro WHERE id = $1", [uniqueId], async function (resdb) {

										if (resdb && resdb.length >= 1) {

											uniqueId = await uuid.v4();
											functionInit();

										} else {

											const functionInit2 = async () => {

												// busco a ver si existe un usuario relacinado con el id aleatorio que le estoy pasando 
												await Database.getData("SELECT * FROM usuario WHERE id = $1", [uniqueId2], async function (resdb2) {

													if (resdb2 && resdb2.length >= 1) {

														uniqueId2 = await uuid.v4();
														functionInit2();

													}
													else {

														// guardar usuario 
														await Database.getData("INSERT INTO usuario(id, usuario, clave, pnf, nombre, apellido, cedula, telefono, correo, fecha_creacion, fecha_modificacion, estado, id_operador, id_tipo_usuario, registrado_por) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)", [uniqueId2, username, encryptedPassword, req.usuario.pnf, req.authenticatedIdentificationUPTOS.firstnames, req.authenticatedIdentificationUPTOS.lastnames, req.authenticatedIdentificationUPTOS.pin, telefono, correo, today, null, true, req.usuario.id, type, req.usuario.pin], async function (resdb3) {

															// dejo un registro de la persona que creo un usuario como operador
															await Database.getData("INSERT INTO operador_registro(id, cedula, fecha, accion, id_operador, id_usuario) VALUES($1, $2, $3, $4, $5, $6)", [uniqueId, req.usuario.pin, today, "Crear usuario", req.usuario.id, uniqueId2], async function (resdb3) {

																res.json({ "message": "Usuario creado con éxito" })
															});

														});

													}

												});

											}

											functionInit2();
										}
									});
								}

								functionInit();

							}

						});

					}

				});


			}

		});

	} catch (error) {
		console.log(error);
	}

}


// Muestro los usuario
exports.showUser = async (req, res) => {

	try {
		// busco usuarios
		Database.getData("SELECT U.id, U.usuario, T.nombre AS tipo, U.cedula, U.nombre, U.apellido, U.correo, U.telefono, U.fecha_creacion, U.estado FROM usuario AS U LEFT JOIN tipo_usuario AS T ON T.id = U.id_tipo_usuario WHERE pnf = $1", [req.usuario.pnf], async function (resdb) {
			res.json(resdb)
		});

	} catch (error) {
		console.log(error);
	}

}


// Editar usuario 
exports.editUser = async (req, res) => {

	moment.locale("es");
	moment().format("L"); // 16/02/2021
	const today = moment().format(); // obtenemos la fecha actual

	/*revisar si hay errores*/
	const mistakes = validationResult(req);

	if (!mistakes.isEmpty()) {
		return res.status(400).json({ "message": "Datos erróneos", "mistakes": mistakes.array() })
	}

	let uniqueId = await uuid.v4(); // mi id aleatorio

	/*extraer el user y password*/
	const { id, username, password, type, status, correo, telefono } = req.body;

	const functionEncrypted = async () => {

		if (!!password) {

			const salt = await bcryptjs.genSalt(10);
			return bcryptjs.hash(password, salt);

		} else {

			return null;
		}

	}

	const encryptedPassword = await functionEncrypted();

	try {

		const functionInit = async () => {

			// En esta consulta reviso que el id aleatorio no exista en la tabla operador_registro
			await Database.getData("SELECT * FROM operador_registro WHERE id = $1", [uniqueId], async function (resdb) {

				if (resdb && resdb.length >= 1) {

					uniqueId = await uuid.v4();
					functionInit();

				} else {

					//valido si existe la clave y en la consulta meto el campo clave
					if (!!password) {

						// Editar un usuario
						await Database.getData("UPDATE usuario SET usuario = $1, clave = $2, fecha_modificacion = $3, estado = $4, id_tipo_usuario = $5, correo = $6, telefono = $7 WHERE id = $8", [username, encryptedPassword, today, status, type, correo, telefono, id], async function (resdb2) {

							// dejo un registro de la persona que creo un usuario como operador
							await Database.getData("INSERT INTO operador_registro(id, cedula, fecha, accion, id_operador, id_usuario) VALUES($1, $2, $3, $4, $5, $6)", [uniqueId, req.usuario.pin, today, "Editar usuario", req.usuario.id, id], async function (resdb3) {

								res.json({ "message": "Usuario Editado con éxito" })
							});

						});

					} else {

						// Editar un usuario
						await Database.getData("UPDATE usuario SET usuario = $1, fecha_modificacion = $2, estado = $3, id_tipo_usuario = $4, correo = $5, telefono = $6 WHERE id = $7", [username, today, status, type, correo, telefono, id], async function (resdb2) {

							// dejo un registro de la persona que creo un usuario como operador
							await Database.getData("INSERT INTO operador_registro(id, cedula, fecha, accion, id_operador, id_usuario) VALUES($1, $2, $3, $4, $5, $6)", [uniqueId, req.usuario.pin, today, "Editar usuario", req.usuario.id, id], async function (resdb3) {

								res.json({ "message": "Usuario Editado con éxito" })
							});

						});

					}

				}
			});

		}

		functionInit();

	} catch (error) {
		console.log(error);
	}

}