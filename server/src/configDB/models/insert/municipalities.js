
const Database = globalDataBaseUEPSC;

const data = [
	{
		"id": "1",
		"municipio": "Sucre",
		"capital": "Cumaná",
		"parroquias": [
			{ "id": "11", "parroquia": "Altagracia" },
			{ "id": "12", "parroquia": "Ayacucho" },
			{ "id": "13", "parroquia": "Gran Mariscal" },
			{ "id": "14", "parroquia": "Raúl Leoni" },
			{ "id": "15", "parroquia": "San Juan" },
			{ "id": "16", "parroquia": "Santa Inés" },
			{ "id": "17", "parroquia": "Valentín Valiente" }
		]
	},
	{
		"id": "2",
		"municipio": "Bermúdez",
		"capital": "Carúpano",
		"parroquias": [
			{ "id": "21", "parroquia": "Bolívar" },
			{ "id": "22", "parroquia": "Macarapana" },
			{ "id": "23", "parroquia": "Santa Catalina" },
			{ "id": "24", "parroquia": "Santa Rosa" },
			{ "id": "25", "parroquia": "Santa Teresa" }
		]
	},
	{
		"id": "3",
		"municipio": "Ribero",
		"capital": "Cariaco",
		"parroquias": [
			{ "id": "31", "parroquia": "Cariaco" },
			{ "id": "32", "parroquia": "Catuaro" },
			{ "id": "33", "parroquia": "Rendón" },
			{ "id": "34", "parroquia": "Santa Cruz" },
			{ "id": "35", "parroquia": "Santa María" }
		]
	},
	{
		"id": "4",
		"municipio": "Montes",
		"capital": "Cumanacoa",
		"parroquias": [
			{ "id": "41", "parroquia": "Cumanacoa" },
			{ "id": "42", "parroquia": "Arenas" },
			{ "id": "43", "parroquia": "Aricagua" },
			{ "id": "44", "parroquia": "Cocollar" },
			{ "id": "45", "parroquia": "San Fernando" },
			{ "id": "46", "parroquia": "San Lorenzo" }
		]
	},
	{
		"id": "5",
		"municipio": "Arismendi",
		"capital": "Río Caribe",
		"parroquias": [
			{ "id": "51", "parroquia": "El Morro" },
			{ "id": "52", "parroquia": "Puerto Santo" },
			{ "id": "53", "parroquia": "Río Caribe" },
			{ "id": "54", "parroquia": "Sucre" },
			{ "id": "55", "parroquia": "San Juan" }
		]
	},
	{
		"id": "6",
		"municipio": "Valdez",
		"capital": "Güiria",
		"parroquias": [
			{ "id": "61", "parroquia": "Cristóbal Colón" },
			{ "id": "62", "parroquia": "Bideau" },
			{ "id": "63", "parroquia": "Punta de Piedras" },
			{ "id": "64", "parroquia": "Güiria" }
		]
	},
	{
		"id": "7",
		"municipio": "Cruz Salmerón Acosta",
		"capital": "Araya",
		"parroquias": [
			{ "id": "71", "parroquia": "Araya" },
			{ "id": "72", "parroquia": "Chacopata" },
			{ "id": "73", "parroquia": "Manicuare" }
		]
	},
	{
		"id": "8",
		"municipio": "Benítez",
		"capital": "El Pilar",
		"parroquias": [
			{ "id": "81", "parroquia": "El Pilar" },
			{ "id": "82", "parroquia": "El Rincón" },
			{ "id": "83", "parroquia": "Francisco A. Vásquez" },
			{ "id": "84", "parroquia": "Guaraunos" },
			{ "id": "85", "parroquia": "Tunapuicito" },
			{ "id": "86", "parroquia": "Unión" }
		]
	},
	{
		"id": "9",
		"municipio": "Andrés Eloy Blanco",
		"capital": "Casanay",
		"parroquias": [
			{ "id": "91", "parroquia": "Mariño" },
			{ "id": "92", "parroquia": "Rómulo Gallegos" }
		]
	},
	{
		"id": "10",
		"municipio": "Mariño",
		"capital": "Irapa",
		"parroquias": [
			{ "id": "101", "parroquia": "Irapa" },
			{ "id": "102", "parroquia": "Campo Claro" },
			{ "id": "103", "parroquia": "Marabal" },
			{ "id": "104", "parroquia": "San Antonio de Irapa" },
			{ "id": "105", "parroquia": "Soro" }
		]
	},
	{
		"id": "11",
		"municipio": "Bolívar",
		"capital": "Marigüitar",
		"parroquias": [
			{ "id": "111", "parroquia": "Marigüitar" }
		]
	},
	{
		"id": "12",
		"municipio": "Andrés Mata",
		"capital": "San José de Areocuar",
		"parroquias": [
			{ "id": "121", "parroquia": "San José de Aerocuar" },
			{ "id": "122", "parroquia": "Tavera Acosta" }
		]
	},
	{
		"id": "13",
		"municipio": "Cajigal",
		"capital": "Yaguaraparo",
		"parroquias": [
			{ "id": "131", "parroquia": "Libertad" },
			{ "id": "132", "parroquia": "El Paujil" },
			{ "id": "133", "parroquia": "capital" }
		]
	},
	{
		"id": "14",
		"municipio": "Libertador",
		"capital": "Tunapuy",
		"parroquias": [
			{ "id": "141", "parroquia": "Campo Elías" },
			{ "id": "142", "parroquia": "Tunapui" }
		]
	},
	{
		"id": "15",
		"municipio": "Mejía",
		"capital": "San Antonio del Golfo",
		"parroquias": [
			{ "id": "151", "parroquia": "San Antonio del Golfo" }
		]
	}
]

let dataMunicipios = data.length;
let lengthSizeStart1 = 0;

try {

	// busco datos en municipios
	Database.getData("SELECT * FROM municipios", [], async function (resdb) {

		if (!!resdb && resdb.length >= 1) {

			console.log("En la tabla municipios ya existen datos. se suspende la carga de datos en Municipios y Parroquias")

		} else {

			const functionInit = async () => {

				await Database.getData("INSERT INTO municipios(id, nombre) VALUES($1, $2)", [data[lengthSizeStart1].id, data[lengthSizeStart1].municipio], async function (resdb1) {

					for (const iterator of data[lengthSizeStart1].parroquias) {

						await Database.getData("INSERT INTO parroquias(id, nombre, id_municipio) VALUES($1, $2, $3)", [iterator.id, iterator.parroquia, data[lengthSizeStart1].id], async function (resdb2) {

							// await console.log(resdb2)

						});

					}

					if (dataMunicipios !== 1) {

						await dataMunicipios--;
						await lengthSizeStart1++;

						await functionInit();

					} else {

						console.log("Carga de municipios y parroquias terminada")
					}

				});
			}

			functionInit();
		}

	});


} catch (error) {
	console.log(error);
}




