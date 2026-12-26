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

        if (!!req.query.docentes) {

            return req.query.docentes;
        }

        if (!!req.body.docentes) {

            return req.body.docentes;
        }

        return false;
    }

    const docentes = await theArray();

    let lengthSize = docentes.length;
    let lengthSizeStart = 0;

    const functionInit = async () => {

        lengthSize--;

        if (docentes[lengthSizeStart].cedula == null || docentes[lengthSizeStart].cedula == "" || !docentes[lengthSizeStart].cedula) {

            lengthSizeStart++;


            if (lengthSize == 0) {

                next();
            }

            if (lengthSize != 0) {

                functionInit();
            }

        } else {

            // console.log(docentes[lengthSizeStart].cedula)

            axios.get(theURL+process.env.API_UPTOS_POINT_PERSON, { params: { pin: docentes[lengthSizeStart].cedula, token: '123' }, timeout: 8000 })
                .then(function (response) {

                    if (response.data[0].data[0].pin) {

                        if (docentes[lengthSizeStart].tipo == "tutorAcademico") {

                            let tutorAcademico = {
                                nombre: response.data[0].data[0].firstnames,
                                apellido: response.data[0].data[0].lastnames,
                                cedula: response.data[0].data[0].pin,
                            }

                            req.authenticatedMatrixIdentificationApiUPTOStutorAcademico = tutorAcademico;
                        }

                        if (docentes[lengthSizeStart].tipo == "tutorTecnico") {

                            let tutorTecnico = {
                                nombre: response.data[0].data[0].firstnames,
                                apellido: response.data[0].data[0].lastnames,
                                cedula: response.data[0].data[0].pin,
                            }

                            req.authenticatedMatrixIdentificationApiUPTOStutorTecnico = tutorTecnico;
                        }

                        lengthSizeStart++;

                        if (lengthSize == 0) {

                            next();
                        }

                        if (lengthSize != 0) {

                            functionInit();
                        }

                    } else {
                        res.status(400).json({ "message": `La cédula ${docentes[lengthSizeStart].cedula} es incorrecta` })
                    }

                })
                .catch(function (error) {
                    console.log(error);
                    res.status(500).json({ "message": `No hay conexión con el servidor UPTOS` })
                })
        }
    }

    await functionInit();
}