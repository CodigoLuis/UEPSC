const Database = globalDataBaseUEPSC;
const uuid = require('uuid');

// Muestro los tipos de usuario
exports.typeUser = async (req, res) => {

	try {

		// busco los tipos de usuarios
		Database.getData("SELECT * FROM tipo_usuario", [], async function (resdb) {

			const array = [];

			if (resdb && resdb.length >= 1) {

				for (const iterator of resdb) {

					let element = { id: iterator.id, option: iterator.nombre }

					array.push(element);
				}

				res.json(array)

			} else {

				res.json(array)
			}

		});


	} catch (error) {
		console.log(error);
	}

}

// Muestro los municipios
exports.municipalities = async (req, res) => {

	try {

		// busco los municipios
		Database.getData("SELECT * FROM municipios", [], async function (resdb) {

			const array = [];

			if (resdb && resdb.length >= 1) {

				for (const iterator of resdb) {

					let element = { id: iterator.id, option: iterator.nombre, nombre: iterator.nombre }

					array.push(element);
				}

				res.json(array)

			} else {

				res.json(array)
			}

		});


	} catch (error) {
		console.log(error);
	}

}

// Muestro las parroquias
exports.parishes = async (req, res) => {

	try {

		// busco las parroquias
		Database.getData("SELECT * FROM parroquias", [], async function (resdb) {

			const array = [];

			if (resdb && resdb.length >= 1) {

				for (const iterator of resdb) {

					let element = { id: iterator.id, option: iterator.nombre, nombre: iterator.nombre, id_municipio: iterator.id_municipio }

					array.push(element);
				}

				res.json(array)

			} else {

				res.json(array)
			}

		});


	} catch (error) {
		console.log(error);
	}

}

// Muestro los tipos de proyectos
exports.typeProjects = async (req, res) => {

	try {

		// busco los tipos de usuarios
		Database.getData("SELECT * FROM tipo_proyecto", [], async function (resdb) {

			const array = [];

			if (resdb && resdb.length >= 1) {

				for (const iterator of resdb) {

					let element = { id: iterator.id, option: iterator.nombre, nombre: iterator.nombre }

					array.push(element);
				}

				res.json(array)

			} else {

				res.json(array)
			}

		});


	} catch (error) {
		console.log(error);
	}

}

// Muestro las lineas de investigacion
exports.lineOfResearch = async (req, res) => {

	try {

		// busco las lineas de investigacion
		Database.getData("SELECT * FROM linea_investigacion", [], async function (resdb) {

			const array = [];

			if (resdb && resdb.length >= 1) {

				for (const iterator of resdb) {

					let element = { id: iterator.id, option: iterator.nombre, nombre: iterator.nombre }

					array.push(element);
				}

				res.json(array)

			} else {

				res.json(array)
			}

		});


	} catch (error) {
		console.log(error);
	}

}

// Crear una comunidad
exports.createCommunity = async (req, res) => {

	let uniqueId = await uuid.v4(); // mi id aleatorio

	const { id_parroquia, nombre } = req.query;

	try {

		if (id_parroquia == null || id_parroquia == "" || nombre == null || nombre == "") {
			res.status(400).json({ "message": `Dato erróneo` })
		} else {

			if (nombre.length >= 40) {

				res.status(400).json({ "message": `El nombre supera la longitud permitida` })

			} else {

				// Busco  a ver si el nombre que resibo existe en la tabla comunidades
				Database.getData("SELECT * FROM comunidades WHERE nombre = $1 AND id_parroquia = $2", [nombre, id_parroquia], async function (resdb) {

					if (resdb && resdb.length >= 1) {

						res.status(400).json({ "message": `Ya existe una comunidad con el nombre ${nombre}` })
					} else {

						const functionInit = async () => {

							// Busco  a ver si el id que resibo existe en la tabla comunidades
							Database.getData("SELECT * FROM comunidades WHERE id = $1", [uniqueId], async function (resdb1) {

								if (resdb1 && resdb1.length >= 1) {

									uniqueId = await uuid.v4();
									functionInit();
								} else {

									await Database.getData("INSERT INTO comunidades(id, nombre, id_parroquia ) VALUES($1, $2, $3)", [uniqueId, nombre, id_parroquia], async function (resdb2) {

										res.json({ "message": `Comunidad ${nombre} registrada` })

									});

								}

							});
						}

						functionInit();

					}

				});

			}

		}


	} catch (error) {
		console.log(error);
	}

}

// Muestro las comunidades
exports.community = async (req, res) => {

	const { id_parroquia } = req.query;

	try {

		// busco las comunidades
		Database.getData("SELECT * FROM comunidades WHERE id_parroquia = $1", [id_parroquia], async function (resdb) {

			const array = [];

			if (resdb && resdb.length >= 1) {

				for (const iterator of resdb) {

					let element = { id: iterator.id, option: iterator.nombre, nombre: iterator.nombre, id_parroquia: iterator.id_parroquia }

					array.push(element);
				}

				res.json(array)

			} else {

				res.json(array)
			}

		});


	} catch (error) {
		console.log(error);
	}

}

// Editar una comunidad
exports.editCommunity = async (req, res) => {

	const { nombre, id } = req.query;

	try {

		if (!!nombre && !!id && nombre != null) {

			if (nombre.length >= 40) {

				res.status(400).json({ "message": `El nombre supera la longitud permitida` })

			} else {

				// edito el nombre de la comunidad
				await Database.getData("UPDATE comunidades SET nombre = $1 WHERE id = $2", [nombre, id], async function (resdb) {

					res.json({ "message": `Modificación exitosa` })

				});
			}

		} else {

			res.status(400).json({ "message": `Datos invalido` })
		}


	} catch (error) {
		console.log(error);
	}

}

// Crear un consejo comunal
exports.createCommunalCouncil = async (req, res) => {

	let uniqueId = await uuid.v4(); // mi id aleatorio

	const { id_comunidad, nombre } = req.query;

	try {

		if (id_comunidad == null || id_comunidad == "" || nombre == null || nombre == "") {
			res.status(400).json({ "message": `Dato erróneo` })
		} else {

			if (nombre.length >= 40) {

				res.status(400).json({ "message": `El nombre supera la longitud permitida` })

			} else {

				// Busco a ver si el nombre que resibo existe en la tabla consejos_comunales
				Database.getData("SELECT * FROM consejos_comunales WHERE nombre = $1 AND id_comunidad = $2", [nombre, id_comunidad], async function (resdb) {

					if (resdb && resdb.length >= 1) {

						res.status(400).json({ "message": `Ya existe un consejo comunal con el nombre ${nombre}` })
					} else {

						const functionInit = async () => {

							// Busco  a ver si el id que resibo existe en la tabla consejos_comunales
							Database.getData("SELECT * FROM consejos_comunales WHERE id = $1", [uniqueId], async function (resdb1) {

								if (resdb1 && resdb1.length >= 1) {

									uniqueId = await uuid.v4();
									functionInit();
								} else {

									await Database.getData("INSERT INTO consejos_comunales(id, nombre, id_comunidad) VALUES($1, $2, $3)", [uniqueId, nombre, id_comunidad], async function (resdb2) {

										res.json({ "message": `consejo comunal ${nombre} registrado` })

									});

								}

							});
						}

						functionInit();

					}

				});
			}
		}

	} catch (error) {
		console.log(error);
	}

}

// Muestro los consejos comunales
exports.communalCouncil = async (req, res) => {

	const { id_comunidad } = req.query;

	try {

		// busco los consejos comunales
		Database.getData("SELECT * FROM consejos_comunales WHERE id_comunidad = $1", [id_comunidad], async function (resdb) {

			const array = [];

			if (resdb && resdb.length >= 1) {

				for (const iterator of resdb) {

					let element = { id: iterator.id, option: iterator.nombre, nombre: iterator.nombre, id_comunidad: iterator.id_comunidad }

					array.push(element);
				}

				res.json(array)

			} else {

				res.json(array)
			}

		});


	} catch (error) {
		console.log(error);
	}

}

// Editar una comunidad
exports.editCommunalCouncil = async (req, res) => {

	const { nombre, id } = req.query;

	try {

		if (id == null || id == "" || nombre == null || nombre == "") {
			res.status(400).json({ "message": `Dato erróneo` })
		} else {

			if (nombre.length >= 40) {

				res.status(400).json({ "message": `El nombre supera la longitud permitida` })

			} else {

				// edito el nombre de la comunidad
				await Database.getData("UPDATE consejos_comunales SET nombre = $1 WHERE id = $2", [nombre, id], async function (resdb) {

					res.json({ "message": `Modificación exitosa` })

				});

			}
		}


	} catch (error) {
		console.log(error);
	}

}

// Crear una metodologia
exports.createMethodology = async (req, res) => {

	let uniqueId = await uuid.v4(); // mi id aleatorio

	const { nombre } = req.query;

	try {

		if (!nombre || nombre == null || nombre == "") {
			res.status(400).json({ "message": `Dato erróneo` })
		} else {

			if (nombre.length >= 40) {

				res.status(400).json({ "message": `El nombre supera la longitud permitida` })

			} else {

				// Busco a ver si el nombre que resibo existe en la tabla metodologia
				Database.getData("SELECT * FROM metodologia WHERE nombre = $1", [nombre], async function (resdb) {

					if (resdb && resdb.length >= 1) {

						res.status(400).json({ "message": `Ya existe una metodologia con el nombre ${nombre}` })
					} else {

						const functionInit = async () => {

							// Busco  a ver si el id que resibo existe en la tabla metodologia
							Database.getData("SELECT * FROM metodologia WHERE id = $1", [uniqueId], async function (resdb1) {

								if (resdb1 && resdb1.length >= 1) {

									uniqueId = await uuid.v4();
									functionInit();
								} else {

									await Database.getData("INSERT INTO metodologia(id, nombre) VALUES($1, $2)", [uniqueId, nombre], async function (resdb2) {

										res.json({ "message": `metodologia ${nombre} registrada` })

									});

								}

							});
						}

						functionInit();

					}

				});
			}
		}

	} catch (error) {
		console.log(error);
	}

}

// Muestro las metodologia
exports.methodology = async (req, res) => {

	try {

		// busco las metodologia
		Database.getData("SELECT * FROM metodologia", [], async function (resdb) {

			const array = [];

			if (resdb && resdb.length >= 1) {

				for (const iterator of resdb) {

					let element = { id: iterator.id, option: iterator.nombre, nombre: iterator.nombre }

					array.push(element);
				}

				res.json(array)

			} else {

				res.json(array)
			}

		});


	} catch (error) {
		console.log(error);
	}

}

// Editar una metodologia
exports.editMethodology = async (req, res) => {

	const { nombre, id } = req.query;

	try {

		if (id == null || id == "" || nombre == null || nombre == "") {
			res.status(400).json({ "message": `Dato erróneo` })
		} else {

			if (nombre.length >= 40) {

				res.status(400).json({ "message": `El nombre supera la longitud permitida` })

			} else {

				// edito el nombre de la metodologia
				await Database.getData("UPDATE metodologia SET nombre = $1 WHERE id = $2", [nombre, id], async function (resdb) {

					res.json({ "message": `Modificación exitosa` })

				});

			}
		}

	} catch (error) {
		console.log(error);
	}

}


