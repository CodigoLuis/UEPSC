const Database = globalDataBaseUEPSC;
// valido que las cedulas ingresadas no esten en un grupo activo
module.exports = async (req, res, next) => {

	const theArray = () => {

		if (!!req.query.students || !!req.query.addStudents) {

			if (!!req.query.addStudents) {

				return req.query.addStudents;
			} else {

				return req.query.students;
			}
		}

		if (!!req.body.students || !!req.body.addStudents) {

			if (!!req.body.addStudents) {

				return req.body.addStudents;
			} else {

				return req.body.students;
			}
		}


		return false;

	}

	const students = await theArray();

	try {

		if (students === false || students.length <= 0) {
			// console.log(students)
			next();
		} else {

			let lengthSize = students.length;
			let lengthSizeStart = 0;

			const functionInit = async () => {

				lengthSize--;

				await Database.getData("SELECT E.cedula FROM estudiantes_grupos_sc AS E LEFT JOIN grupos_sc AS G ON G.id = E.id_grupos_sc WHERE G.estado = $1 AND E.estado = $2 AND E.cedula = $3", [true, true, students[lengthSizeStart].cedula], async function (resdb) {

					if (resdb && resdb.length >= 1) {

						return res.status(400).json({ "message": `El estudiante de cédula ${students[lengthSizeStart].cedula} ya esta en un grupo` });
					}

					lengthSizeStart++;

					if (lengthSize == 0 && !!resdb) {

						next();
					}

					if (lengthSize != 0 && !!resdb) {

						functionInit();
					}

				});

			}

			functionInit();

		}

	} catch (error) {
		console.log(error)
		res.status(500).json({ "message": "Error interno" });
	}

}