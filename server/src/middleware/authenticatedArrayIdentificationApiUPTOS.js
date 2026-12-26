const axios = require('axios');

module.exports = async function (req, res, next) {

    let theURL = "Aqui estara la ruta donde me conectare";

    if(process.env.OPTION_API == 0) {
        theURL = 'http://localhost:8520';
    }

    if(process.env.OPTION_API == 1) {
        theURL = process.env.API_UPTOS_SERVER_URL;
    }


    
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

    let lengthSize = students.length;
    let lengthSizeStart = 0;

    if (lengthSize >= 1) {

        const functionInit = async () => {

            lengthSize--;

            if (students[lengthSizeStart].cedula == null || students[lengthSizeStart].cedula == "" || !students[lengthSizeStart].cedula) {

                lengthSizeStart++;


                if (lengthSize == 0) {

                    next();
                }

                if (lengthSize != 0) {

                    functionInit();
                }

            } else {

                // console.log(students[lengthSizeStart].cedula)

                axios.get(theURL+process.env.API_UPTOS_POINT_PERSON, { params: { pin: students[lengthSizeStart].cedula, token: '123' }, timeout: 8000 })
                    .then(async function (response) {

                        if (response.data[0].data[0].pin) {

                            // uso el efecto burbuja para guardar los datos
                            students[lengthSizeStart].nombre = await response.data[0].data[0].firstnames;
                            students[lengthSizeStart].apellido = await response.data[0].data[0].lastnames;
                            students[lengthSizeStart].sexo = await response.data[0].data[0].sex;

                            lengthSizeStart++;

                            if (lengthSize == 0) {

                                next();
                            }

                            if (lengthSize != 0) {

                                functionInit();
                            }

                        } else {
                            res.status(400).json({ "message": `La cédula ${students[lengthSizeStart].cedula} es incorrecta` })
                        }

                    })
                    .catch(function (error) {
                        console.log(error);
                        res.status(500).json({ "message": `No hay conexión con el servidor UPTOS` })
                    })
            }
        }

        await functionInit();

    } else {

        next();

    }
}