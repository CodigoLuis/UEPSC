
const Database = globalDataBaseUEPSC;

const data = [
	{
		"id": "1",
		"nombre": "Socio integradores"
	},
	{
		"id": "2",
		"nombre": "Socio productivo"
	},
	{
		"id": "3",
		"nombre": "Socio tecnologico"
	},
	{
		"id": "4",
		"nombre": "Socio comunitario"
	}
]

try {

	// busco datos en tipo_proyecto
	Database.getData("SELECT * FROM tipo_proyecto", [], async function (resdb) {

		if (!!resdb && resdb.length >= 1) {

			console.log("En la tabla tipo_proyecto ya existen datos. se suspende la carga de datos")

		} else {

			for (const iterator of data) {

				await Database.getData("INSERT INTO tipo_proyecto(id, nombre) VALUES($1, $2)", [iterator.id, iterator.nombre], async function (resdb2) {

					// await console.log(resdb2)

				});

			}

			console.log("Carga de tipo_proyecto terminada")

		}

	});


} catch (error) {
	console.log(error);
}



