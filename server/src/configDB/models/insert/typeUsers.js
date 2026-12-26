
const Database = globalDataBaseUEPSC;

const data = [
	{
		"id": "1",
		"nombre": "admin"
	},
	{
		"id": "2",
		"nombre": "admin_st"
	},
	{
		"id": "3",
		"nombre": "admin_sc"
	},
	{
		"id": "4",
		"nombre": "docente_st"
	},
]

try {

	// busco datos en tipo_usuario
	Database.getData("SELECT * FROM tipo_usuario", [], async function (resdb) {

		if (!!resdb && resdb.length >= 1) {

			console.log("En la tabla tipo_usuario ya existen datos. se suspende la carga de datos")

		} else {

			for (const iterator of data) {

				await Database.getData("INSERT INTO tipo_usuario(id, nombre) VALUES($1, $2)", [iterator.id, iterator.nombre], async function (resdb2) {

					// await console.log(resdb2)

				});

			}

			console.log("Carga de tipo_usuario terminada")

		}

	});


} catch (error) {
	console.log(error);
}




