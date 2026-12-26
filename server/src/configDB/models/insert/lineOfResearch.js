
const Database = globalDataBaseUEPSC;

const data = [
	{
		"id": "1",
		"nombre": "Diseño de Software y programas de computación"
	},
	{
		"id": "2",
		"nombre": "Tecnología Educativa"
	},
	{
		"id": "3",
		"nombre": "Gestión y Transformacion Organizacional"
	},
	{
		"id": "4",
		"nombre": "Seguridad de sistemas, Auditoria de Sistemas y Evaluación de calidad de Software"
	},
	{
		"id": "5",
		"nombre": "Gestión Informática"
	}
]

try {

	// busco datos en linea_investigacion
	Database.getData("SELECT * FROM linea_investigacion", [], async function (resdb) {

		if (!!resdb && resdb.length >= 1) {

			console.log("En la tabla linea_investigacion ya existen datos. se suspende la carga de datos")

		} else {

			for (const iterator of data) {

				await Database.getData("INSERT INTO linea_investigacion(id, nombre) VALUES($1, $2)", [iterator.id, iterator.nombre], async function (resdb2) {

					// await console.log(resdb2)

				});

			}

			console.log("Carga de linea_investigacion terminada")

		}

	});


} catch (error) {
	console.log(error);
}




