const Database = globalDataBaseUEPSC;
const uuid = require('uuid');
const moment = require('moment');


// Registrar un proyecto
exports.createProject = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const today = moment().format(); // obtenemos la fecha actual

    let uniqueIdTutorTecnico = await uuid.v4(); // mi id aleatorio
    let uniqueIdTutorAcademico = await uuid.v4(); // mi id aleatorio
    let uniqueIdTutorComunidad = await uuid.v4(); // mi id aleatorio
    let uniqueIdProyecto = await uuid.v4(); // mi id aleatorio

    /*extraer los datos del proyectos*/
    const {
        id,
        consejoComunal,
        tutorComunitarioNombre, tutorComunitarioApellido, tutorComunitarioCedula,
        tutorComunitarioCorreo, tutorComunitarioTelefono,
        tutorAcademicoCedula, tutorAcademicoCorreo, tutorAcademicoTelefono,
        tutorTecnicoCedula, tutorTecnicoCorreo, tutorTecnicoTelefono,
        tipoProyecto, lineaInvestigacion, metodologia, tituloProyecto, docentes,
        producto
    } = req.body;

    try {

        // agrego el tutor academico del proyecto
        const functionTutorAcademico = async () => {

            await Database.getData("SELECT * FROM docentes_grupos_st WHERE id = $1 ", [uniqueIdTutorAcademico], async function (resdb) {

                if (resdb && resdb.length >= 1) {

                    uniqueIdTutorAcademico = await uuid.v4();
                    await functionTutorAcademico();
                } else {

                    await Database.getData("INSERT INTO docentes_grupos_st(id, fecha_inicio, fecha_fin, id_grupos_st, nombre, apellido, cedula, telefono, correo, estado, cargo) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)", [uniqueIdTutorAcademico, today, null, id, req.authenticatedMatrixIdentificationApiUPTOStutorAcademico.nombre, req.authenticatedMatrixIdentificationApiUPTOStutorAcademico.apellido, tutorAcademicoCedula, tutorAcademicoTelefono, tutorAcademicoCorreo, true, "TUTOR ACADEMICO"], async function (resdb1) {

                        return true;
                    });

                }

            });

            return true;
        }

        const resTA = await functionTutorAcademico();

        if (resTA === true) {

            // agrego el tutor tecnico del proyecto
            const functionTutorTecnico = async () => {

                if (!!tutorTecnicoCedula && tutorTecnicoCedula != null && tutorTecnicoCedula != "" && tutorTecnicoCedula != " ") {

                    await Database.getData("SELECT * FROM docentes_grupos_st WHERE id = $1 ", [uniqueIdTutorTecnico], async function (resdb) {

                        if (resdb && resdb.length >= 1) {

                            uniqueIdTutorTecnico = await uuid.v4();
                            await functionTutorTecnico();
                        } else {

                            await Database.getData("INSERT INTO docentes_grupos_st(id, fecha_inicio, fecha_fin, id_grupos_st, nombre, apellido, cedula, telefono, correo, estado, cargo) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)", [uniqueIdTutorTecnico, today, null, id, req.authenticatedMatrixIdentificationApiUPTOStutorTecnico.nombre, req.authenticatedMatrixIdentificationApiUPTOStutorTecnico.apellido, tutorTecnicoCedula, tutorTecnicoTelefono, tutorTecnicoCorreo, true, "TUTOR TECNICO"], async function (resdb1) {

                                return true;

                            });

                        }

                    });

                } else {

                    uniqueIdTutorTecnico = null;
                }

                return true;
            }

            const resTT = await functionTutorTecnico();

            if (resTT === true) {

                // agrego el tutor comunitario del proyecto
                const functionTutorComunidad = async () => {

                    await Database.getData("SELECT * FROM tutor_comunidad WHERE id = $1 ", [uniqueIdTutorComunidad], async function (resdb) {

                        if (resdb && resdb.length >= 1) {

                            uniqueIdTutorComunidad = await uuid.v4();
                            await functionTutorComunidad();
                        } else {

                            await Database.getData("INSERT INTO tutor_comunidad(id, cedula, nombre, apellido, correo, telefono, id_consejo_comunal, fecha_inicio, fecha_modificacion) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)", [uniqueIdTutorComunidad, tutorComunitarioCedula, tutorComunitarioNombre, tutorComunitarioApellido, tutorComunitarioCorreo, tutorComunitarioTelefono, consejoComunal, today, null], async function (resdb1) {


                                const functionProyecto = async () => {

                                    await Database.getData("SELECT * FROM proyecto_st WHERE id = $1 ", [uniqueIdProyecto], async function (resdb) {

                                        if (resdb && resdb.length >= 1) {

                                            uniqueIdProyecto = await uuid.v4();
                                            functionProyecto();
                                        } else {

                                            await Database.getData("INSERT INTO proyecto_st(id, titulo, id_tipo_proyecto, estatus, id_linea_investigacion, id_tutor_academico, id_tutor_tecnico, id_grupos_st, fecha_inicio, fecha_fin, id_metodologia, id_tutor_comunidad, id_consejo_comunal, producto, n_beneficiarios) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)", [uniqueIdProyecto, tituloProyecto, tipoProyecto, "EJECUCION", lineaInvestigacion, uniqueIdTutorAcademico, uniqueIdTutorTecnico, id, today, null, metodologia, uniqueIdTutorComunidad, consejoComunal, producto, null], async function (resdb1) {

                                                res.json({ "message": `Proyecto Registrado con éxito` })
                                            });

                                        }

                                    });

                                }

                                await functionProyecto();

                            });

                        }

                    });

                    // return true;
                }

                await functionTutorComunidad();

            }

        }

    } catch (error) {
        console.log(error);
    }

}

// Buscar un proyecto
exports.searchForAProject = async (req, res) => {

    /*extraer dato del grupo con proyectos*/
    const { id } = req.query;

    try {

        // busco un proyecto
        Database.getData("SELECT * FROM proyecto_st WHERE id = $1", [id], async function (resdb) {

            await Database.getData("SELECT id, seccion, trayecto, periodo, plan FROM grupos_st WHERE estado = $1 AND id = $2", [true, resdb[0].id_grupos_st], async function (resdb1) {

                await Database.getData("SELECT * FROM docentes_grupos_st WHERE estado = $1 AND id = $2", [true, resdb[0].id_tutor_academico], async function (resdb2) {

                    Database.getData("SELECT * FROM docentes_grupos_st WHERE estado = $1 AND id = $2", [true, resdb[0].id_tutor_tecnico], async function (resdb3) {

                        Database.getData("SELECT * FROM tutor_comunidad WHERE id = $1", [resdb[0].id_tutor_comunidad], async function (resdb4) {

                            Database.getData("SELECT CC.id AS id_consejoComunal, CC.nombre AS nombre_consejoComunal, C.id AS id_comunidad, C.nombre AS nombre_comunidad, P.id AS id_parroquia, P.nombre AS nombre_parroquia, M.id AS id_municipio, M.nombre AS nombre_municipio FROM consejos_comunales AS CC LEFT JOIN comunidades AS C ON CC.id_comunidad = C.id LEFT JOIN parroquias AS P ON C.id_parroquia = P.id LEFT JOIN municipios AS M ON P.id_municipio = M.id WHERE CC.id = $1", [resdb[0].id_consejo_comunal], async function (resdb5) {

                                res.json({
                                    "dataProyecto": resdb[0], "dataGrupo": resdb1[0],
                                    "dataTutorAcademico": resdb2[0], "dataTutorTecnico": resdb3[0],
                                    "dataTutorComunidad": resdb4[0], "dataUbicacion": resdb5[0]
                                });

                            });

                        });

                    });

                });

            });

        });

    } catch (error) {
        console.log(error);
    }

}

// Editar un proyecto
exports.editProject = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const today = moment().format(); // obtenemos la fecha actual

    let uniqueIdTutorTecnico = await uuid.v4(); // mi id aleatorio

    /*extraer los datos del proyectos*/
    const {
        id, id_grupo, id_tutorAcademico, id_tutorTecnico, id_tutor_comunidad,
        consejoComunal,
        tutorComunitarioNombre, tutorComunitarioApellido, tutorComunitarioCedula,
        tutorComunitarioCorreo, tutorComunitarioTelefono,
        tutorAcademicoCedula, tutorAcademicoCorreo, tutorAcademicoTelefono,
        tutorTecnicoCedula, tutorTecnicoCorreo, tutorTecnicoTelefono,
        tipoProyecto, lineaInvestigacion, metodologia, tituloProyecto, docentes,
        producto
    } = req.body;


    try {


        // editar los datos del proyecto
        const functionProyecto = async () => {

            if (!!id_tutorTecnico && id_tutorTecnico != null && id_tutorTecnico != "") {

                await Database.getData("UPDATE proyecto_st SET titulo = $1, id_tipo_proyecto = $2, id_linea_investigacion = $3, id_metodologia = $4, id_consejo_comunal = $5, producto = $6 WHERE id = $7", [tituloProyecto, tipoProyecto, lineaInvestigacion, metodologia, consejoComunal, producto, id], async function (resdb) {

                    res.json({ "message": `Proyecto modificado con éxito` })
                });

            } else {

                await Database.getData("UPDATE proyecto_st SET titulo = $1, id_tipo_proyecto = $2, id_linea_investigacion = $3, id_metodologia = $4, id_consejo_comunal = $5, id_tutor_tecnico = $6, producto = $7 WHERE id = $8", [tituloProyecto, tipoProyecto, lineaInvestigacion, metodologia, consejoComunal, uniqueIdTutorTecnico, producto, id], async function (resdb) {

                    res.json({ "message": `Proyecto modificado con éxito` })
                });

            }

        }

        // editar el tutor comunitario del proyecto
        const functionTutorComunidad = async () => {

            await Database.getData("UPDATE tutor_comunidad SET cedula = $1, nombre = $2, apellido = $3, correo = $4, telefono = $5, id_consejo_comunal = $6, fecha_modificacion = $7 WHERE id = $8", [tutorComunitarioCedula, tutorComunitarioNombre, tutorComunitarioApellido, tutorComunitarioCorreo, tutorComunitarioTelefono, consejoComunal, today, id_tutor_comunidad], async function (resdb) {

                await functionProyecto();

            });

        }

        // editar el tutor tecnico del proyecto
        const functionTutorTecnico = async () => {

            if (!!id_tutorTecnico && id_tutorTecnico != null && id_tutorTecnico != "") {

                await Database.getData("UPDATE docentes_grupos_st SET nombre = $1, apellido = $2, cedula = $3, telefono = $4, correo = $5 WHERE id = $6 AND cargo = $7", [req.authenticatedMatrixIdentificationApiUPTOStutorTecnico.nombre, req.authenticatedMatrixIdentificationApiUPTOStutorTecnico.apellido, tutorTecnicoCedula, tutorTecnicoTelefono, tutorTecnicoCorreo, id_tutorTecnico, "TUTOR TECNICO"], async function (resdb) {

                    await functionTutorComunidad();
                });

            } else {

                if (!!tutorTecnicoCedula && tutorTecnicoCedula != null && tutorTecnicoCedula != "") {

                    await Database.getData("SELECT * FROM docentes_grupos_st WHERE id = $1 ", [uniqueIdTutorTecnico], async function (resdb) {

                        if (resdb && resdb.length >= 1) {

                            uniqueIdTutorTecnico = await uuid.v4();
                            functionTutorTecnico();
                        } else {

                            await Database.getData("INSERT INTO docentes_grupos_st(id, fecha_inicio, fecha_fin, id_grupos_st, nombre, apellido, cedula, telefono, correo, estado, cargo) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)", [uniqueIdTutorTecnico, today, null, id_grupo, req.authenticatedMatrixIdentificationApiUPTOStutorTecnico.nombre, req.authenticatedMatrixIdentificationApiUPTOStutorTecnico.apellido, tutorTecnicoCedula, tutorTecnicoTelefono, tutorTecnicoCorreo, true, "TUTOR TECNICO"], async function (resdb1) {

                                await functionTutorComunidad();

                            });

                        }

                    });

                } else {

                    await functionTutorComunidad();
                }

            }

        }

        // editar el tutor academico del proyecto
        const functionTutorAcademico = async () => {

            await Database.getData("UPDATE docentes_grupos_st SET nombre = $1, apellido = $2, cedula = $3, telefono = $4, correo = $5 WHERE id = $6 AND cargo = $7", [req.authenticatedMatrixIdentificationApiUPTOStutorAcademico.nombre, req.authenticatedMatrixIdentificationApiUPTOStutorAcademico.apellido, tutorAcademicoCedula, tutorAcademicoTelefono, tutorAcademicoCorreo, id_tutorAcademico, "TUTOR ACADEMICO"], async function (resdb) {

                await functionTutorTecnico();

            });

        }

        await functionTutorAcademico();

    } catch (error) {
        console.log(error);
    }

}

// Buscar datos para hacer avances
exports.lookForDataToProgress = async (req, res) => {

    /*extraer dato del grupo con proyectos*/
    const { id } = req.query;

    try {

        // Buscar datos para hacer avances 
        Database.getData("SELECT id, titulo, id_grupos_st FROM proyecto_st WHERE id = $1", [id], async function (resdb) {

            if (!!resdb && resdb.length >= 1) {

                await Database.getData("SELECT seccion, trayecto, periodo, plan FROM grupos_st WHERE estado = $1 AND id = $2", [true, resdb[0].id_grupos_st], async function (resdb1) {

                    if (!!resdb1 && resdb1.length >= 1) {

                        await Database.getData("SELECT porcentaje, estatus, trimestre FROM avances WHERE id_proyecto_st = $1 ORDER BY fecha DESC LIMIT 1", [resdb[0].id], async function (resdb2) {

                            res.json(
                                {
                                    "id": resdb[0].id,
                                    "titulo": resdb[0].titulo,
                                    "id_grupos_st": resdb[0].id_grupos_st,
                                    "seccion": resdb1[0].seccion,
                                    "trayecto": resdb1[0].trayecto,
                                    "periodo": resdb1[0].periodo,
                                    "plan": resdb1[0].plan,
                                    "porcentaje": resdb2.length >= 1 ? resdb2[0].porcentaje : "10",
                                    "estatus": resdb2.length >= 1 ? resdb2[0].estatus : "EJECUCION",
                                    "trimestre": resdb2.length >= 1 ? resdb2[0].trimestre : "1",
                                }
                            );

                        });

                    } else {

                        res.json(resdb);
                    }

                });

            } else {
                res.json(resdb);
            }

        });

    } catch (error) {
        console.log(error);
    }

}

// Registrar un avance
exports.createAdvance = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const today = moment().format(); // obtenemos la fecha actual

    let uniqueId = await uuid.v4(); // mi id aleatorio

    /*extraer los datos del proyectos*/
    const { id, porcentaje, observacion, estatus, trimestre } = req.body;

    try {

        // agregar avances
        const functionAvance = async () => {

            await Database.getData("SELECT * FROM avances WHERE id = $1 ", [uniqueId], async function (resdb) {

                if (resdb && resdb.length >= 1) {

                    uniqueId = await uuid.v4();
                    functionAvance();
                } else {

                    await Database.getData("INSERT INTO avances(id, id_proyecto_st, fecha, porcentaje, observacion, estatus, trimestre) VALUES($1, $2, $3, $4, $5, $6, $7)", [uniqueId, id, today, porcentaje, observacion, estatus, trimestre], async function (resdb1) {

                        res.json({ "message": `Avance registrado con éxito` })
                    });

                }

            });

        }

        functionAvance();

    } catch (error) {
        console.log(error);
    }

}

// Buscardor de los datos y estado del proyectos GET
exports.projectDataExplorer = async (req, res) => {

    const { plan, periodo, trayecto, seccion } = req.query;

    try {

        const function01 = async (e) => {

            const theArray = [];
            let n = e.length;
            let l = 1;

            for (const iterator of e) {

                await Database.getData("SELECT P.id, P.titulo, G.fecha_inicio AS fecha, G.plan, G.periodo, G.trayecto, G.seccion, G.pnf, G.id AS id_grupo, A.id AS id_avance, A.porcentaje, A.estatus FROM proyecto_st AS P LEFT JOIN grupos_st AS G ON G.id = id_grupos_st LEFT JOIN avances AS A ON A.id_proyecto_st = P.id WHERE P.id = $1 ORDER BY A.fecha DESC LIMIT 1", [iterator.id], async function (resdb1) {


                    if (resdb1[0].estatus === null) {
                        resdb1[0].estatus = "En curso";
                    }

                    if (resdb1[0].porcentaje === null) {
                        resdb1[0].porcentaje = "0";
                    }

                    await theArray.push(resdb1[0])

                    if (l === n) {
                        res.json(theArray)
                    }

                    l++;
                });

            }

        }

        // busco grupos con proyecto
        if (!!seccion && seccion != "" && seccion != null && seccion != 0) {

            await Database.getData("SELECT P.id FROM proyecto_st AS P LEFT JOIN grupos_st AS G ON G.id = id_grupos_st WHERE G.plan = $1 AND P.estatus <> $2 AND P.estatus <> $3 AND G.periodo = $4 AND G.trayecto = $5 AND G.seccion = $6 AND P.estatus <> $7", [plan, "FINALIZADO", "CONVALIDACION APROBADA", periodo, trayecto, seccion, "APROBADO"], async function (resdb) {

                if (!!resdb && resdb.length >= 1) {

                    await function01(resdb)

                } else {
                    res.json(resdb);
                }

            });

        } else {

            await Database.getData("SELECT P.id FROM proyecto_st AS P LEFT JOIN grupos_st AS G ON G.id = id_grupos_st WHERE G.plan = $1 AND P.estatus <> $2 AND P.estatus <> $3 AND G.periodo = $4 AND G.trayecto = $5 AND P.estatus <> $6", [plan, "FINALIZADO", "CONVALIDACION APROBADA", periodo, trayecto, "APROBADO"], async function (resdb) {

                if (!!resdb && resdb.length >= 1) {

                    await function01(resdb)

                } else {
                    res.json(resdb);
                }

            });

        }


    } catch (error) {
        console.log(error);
    }

}

// Buscar un proyecto para defensa
exports.projectToDefend = async (req, res) => {

    /*extraer dato del grupo con proyectos*/
    const { id } = req.query;

    try {

        // busco un proyecto para llenar defensa
        Database.getData("SELECT * FROM proyecto_st WHERE id = $1", [id], async function (resdb) {

            await Database.getData("SELECT G.id, G.seccion, G.trayecto, G.periodo, G.plan, E.nombre, E.apellido, E.cedula FROM grupos_st AS G LEFT JOIN estudiantes_grupos_st AS E ON E.id_grupos_st = G.id WHERE G.estado = $1 AND E.estado = $2 AND G.id = $3", [true, true, resdb[0].id_grupos_st], async function (resdb1) {

                const arrayRes = {
                    "id": resdb1[0].id,
                    "seccion": resdb1[0].seccion,
                    "trayecto": resdb1[0].trayecto,
                    "periodo": resdb1[0].periodo,
                    "plan": resdb1[0].plan,
                    "estudiantes": []
                }

                for (const iterator of resdb1) {

                    arrayRes.estudiantes.push({
                        "nombre": iterator.nombre,
                        "apellido": iterator.apellido,
                        "cedula": iterator.cedula,
                    })

                }

                res.json({
                    "dataProyecto": resdb[0],
                    "dataGrupo": arrayRes
                });

            });

        });

    } catch (error) {
        console.log(error);
    }

}

// guardar archivos de la defensa de un proyecto y mandar los datos
exports.saveDefenseFile = async (req, res) => {

    try {

        const dataFile = {
            "nombre": req.body.serverDataFile.nombre,
            "extencion": req.body.serverDataFile.extencion,
            "ubicacion": req.body.serverDataFile.ubicacion,
            "nombre_modificado": req.body.serverDataFile.nombre_modificado
        }

        res.json(dataFile)

    } catch (error) {
        console.log(error);
    }

}

// guardar datos de la defensa de un proyecto
exports.saveDefenseData = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const today = moment().format(); // obtenemos la fecha actual

    let uniqueIdArchivo = await uuid.v4(); // mi id aleatorio
    let uniqueIdDefensa = await uuid.v4(); // mi id aleatorio
    let uniqueIdJurado = await uuid.v4(); // mi id aleatorio

    /*extraer los datos del proyectos*/
    const {
        id,
        modalidadDefensa, fechaDefensa,
        lugarDefensa, veredictoNumero,
        observaciones, datoArchivos,
        estudianteVeredicto,
        jurado, beneficiarios
    } = req.body;


    try {

        let estadoTexto = "00";

        let estudianteVeredictoLength = estudianteVeredicto.length;
        let veredictoLengthStart = 0;

        for (const iterator of estudianteVeredicto) {

            if (iterator.veredicto == "REPROBADO") {
                veredictoLengthStart++;
            }

        }

        if (estudianteVeredictoLength == veredictoLengthStart) {
            estadoTexto = "REPROBADO";
        } else {
            estadoTexto = "APROBADO";
        }

        // agrego los datos de la defensa del proyecto
        const functionDefensa = async () => {

            await Database.getData("SELECT * FROM defensa WHERE id = $1 ", [uniqueIdDefensa], async function (resdb) {

                if (resdb && resdb.length >= 1) {

                    uniqueIdDefensa = await uuid.v4();
                    await functionDefensa();
                } else {

                    await Database.getData("INSERT INTO defensa(id, id_proyecto_st, modalidad, ubicacion, fecha, observaciones, veredito_numero_apta) VALUES($1, $2, $3, $4, $5, $6, $7)", [uniqueIdDefensa, id, modalidadDefensa, lugarDefensa, fechaDefensa, observaciones, veredictoNumero], async function (resdb1) {


                        let lengthSize1 = datoArchivos.length;
                        let lengthSizeStart1 = 0;

                        // agrego los archivos del proyecto
                        const functionArchivosST = async () => {

                            if (!Array.isArray(datoArchivos) || datoArchivos.length === 0) {
                                return true;
                            }

                            await Database.getData("SELECT * FROM archivos_st WHERE id = $1 ", [uniqueIdArchivo], async function (resdb) {

                                if (resdb && resdb.length >= 1) {

                                    uniqueIdArchivo = await uuid.v4();
                                    await functionArchivosST();
                                } else {

                                    lengthSize1--;

                                    await Database.getData("INSERT INTO archivos_st(id, nombre, extencion, descripcion, ubicacion, nombre_modificado, id_proyecto_st, estado) VALUES($1, $2, $3, $4, $5, $6, $7, $8)", [uniqueIdArchivo, datoArchivos[lengthSizeStart1].nombre, datoArchivos[lengthSizeStart1].extencion, datoArchivos[lengthSizeStart1].descripcion, datoArchivos[lengthSizeStart1].ubicacion, datoArchivos[lengthSizeStart1].nombre_modificado, id, true], async function (resdb1) {

                                        lengthSizeStart1++;

                                        if (lengthSize1 == 0) {

                                            return true;
                                        } else {

                                            uniqueIdArchivo = await uuid.v4();
                                            functionArchivosST();
                                        }

                                    });

                                }

                            });

                            return true;
                        }

                        const rAch = await functionArchivosST();

                        if (rAch == true) {

                            let lengthSize2 = jurado.length;
                            let lengthSizeStart2 = 0;

                            // agrego los jurados de la defensa del proyecto
                            const functionJurado = async () => {

                                await Database.getData("SELECT * FROM jurado WHERE id = $1 ", [uniqueIdJurado], async function (resdb) {

                                    if (resdb && resdb.length >= 1) {

                                        uniqueIdJurado = await uuid.v4();
                                        await functionJurado();
                                    } else {

                                        lengthSize2--;

                                        if (!!jurado[lengthSizeStart2].cedula && jurado[lengthSizeStart2].cedula != null) {

                                            await Database.getData("INSERT INTO jurado(id, id_defensa, nombre, apellido, cedula, telefono, correo) VALUES($1, $2, $3, $4, $5, $6, $7)", [uniqueIdJurado, uniqueIdDefensa, jurado[lengthSizeStart2].nombre, jurado[lengthSizeStart2].apellido, jurado[lengthSizeStart2].cedula, jurado[lengthSizeStart2].telefono, jurado[lengthSizeStart2].correo], async function (resdb1) {

                                                lengthSizeStart2++;

                                                if (lengthSize2 == 0) {

                                                    return true;
                                                } else {

                                                    uniqueIdJurado = await uuid.v4();
                                                    await functionJurado();
                                                }

                                            });

                                        } else {

                                            lengthSizeStart2++;

                                            if (lengthSize2 == 0) {

                                                return true;
                                            } else {

                                                uniqueIdJurado = await uuid.v4();
                                                await functionJurado();
                                            }

                                        }

                                    }

                                });

                                return true;
                            }

                            const rJur = await functionJurado();

                            let lengthSize3 = estudianteVeredicto.length;
                            let lengthSizeStart3 = 0;

                            // agregar los veredictos de la defensa del proyecto de los estudiantes
                            const functionVeredictoEstudiante = async () => {

                                lengthSize3--;

                                await Database.getData("UPDATE estudiantes_grupos_st SET veredicto = $1 WHERE cedula = $2 AND id_grupos_st = $3", [estudianteVeredicto[lengthSizeStart3].veredicto, estudianteVeredicto[lengthSizeStart3].cedula, estudianteVeredicto[lengthSizeStart3].id_grupo], async function (resdb) {

                                    lengthSizeStart3++;

                                    if (lengthSize3 == 0) {

                                        return true;
                                    } else {

                                        await functionVeredictoEstudiante();
                                    }

                                });

                                return true;
                            }

                            await functionVeredictoEstudiante();

                            if (rJur == true) {

                                await Database.getData("UPDATE proyecto_st SET fecha_fin = $1, n_beneficiarios = $2, estatus = $3 WHERE id = $4", [today, beneficiarios, estadoTexto, id], async function (resdb) {

                                    res.json({ "message": `Datos de la defensa cargador con éxito, Proyecto Finalizado` })
                                });

                            }
                        }



                    });

                }

            });

        }

        await functionDefensa();

    } catch (error) {
        console.log(error);
    }

}

// Buscar los proyectos finalisados GET
exports.searchFinishedProjects = async (req, res) => {

    /*extraer dato del grupo con proyectos*/
    let { municipio, parroquia, metodologia, fechaDesde, fechaAsta, trayecto } = req.query;

    let theQuery0 = "SELECT P.id, P.titulo, P.fecha_fin, G.id AS id_grupo, E.nombre, E.apellido, E.cedula FROM proyecto_st AS P LEFT JOIN grupos_st AS G ON P.id_grupos_st = G.id LEFT JOIN estudiantes_grupos_st AS E ON G.id = E.id_grupos_st WHERE P.estatus = $1 ";
    let theQuery1 = "SELECT P.id, P.titulo, P.fecha_fin, G.id AS id_grupo, E.nombre, E.apellido, E.cedula FROM municipios AS MU LEFT JOIN parroquias AS PA ON MU.id = PA.id_municipio LEFT JOIN comunidades AS CO ON PA.id = CO.id_parroquia LEFT JOIN consejos_comunales AS CC ON CO.id = CC.id_comunidad LEFT JOIN proyecto_st AS P ON CC.id = P.id_consejo_comunal LEFT JOIN grupos_st AS G ON P.id_grupos_st = G.id LEFT JOIN estudiantes_grupos_st AS E ON G.id = E.id_grupos_st WHERE P.estatus = $1 ";

    let theArray = [];
    let theData = ["APROBADO"];
    let ubicacion = false;

    if (!!municipio && municipio != 0 && municipio != "" && municipio != null && municipio != undefined) {
        theArray.push("AND MU.id = ");
        theData.push(municipio);
        ubicacion = true;
    }

    if (!!parroquia && parroquia != 0 && parroquia != "" && parroquia != null && parroquia != undefined) {
        theArray.push("AND PA.id = ");
        theData.push(parroquia);
        ubicacion = true;
    }

    if (!!metodologia && metodologia != 0 && metodologia != "" && metodologia != null && metodologia != undefined) {
        theArray.push("AND P.id_metodologia = ");
        theData.push(metodologia);
    }

    if (!!fechaDesde && fechaDesde != 0 && fechaDesde != "" && fechaDesde != null && fechaDesde != undefined) {
        theArray.push("AND P.fecha_fin >= ");
        theData.push(fechaDesde);
    }

    if (!!fechaAsta && fechaAsta != 0 && fechaAsta != "" && fechaAsta != null && fechaAsta != undefined) {
        theArray.push("AND P.fecha_fin <= ");
        theData.push(fechaAsta);
    }

    if (!!trayecto && trayecto != 0 && trayecto != "" && trayecto != null && trayecto != undefined) {
        theArray.push("AND G.trayecto = ");
        theData.push(trayecto);
    }

    let startLength = 2;

    if (theArray.length >= 1) {

        for (const iterator of theArray) {

            if (ubicacion === false) {

                theQuery0 += iterator + "$" + startLength + " ";

            } else {

                theQuery1 += iterator + "$" + startLength + " ";
            }

            startLength++;
        }

    }

    let theQuery = true;

    try {

        const function01 = async (e) => {

            let lengthSize1 = e.length;
            let lengthSizeStart1 = 0;

            let arrayId = [];
            let start1 = 0;

            const functionArrayId = () => {

                if (start1 == 0) {

                    arrayId.push({
                        "id": e[lengthSizeStart1].id,
                        "titulo": e[lengthSizeStart1].titulo,
                        "fecha_fin": e[lengthSizeStart1].fecha_fin,
                        "id_grupo": e[lengthSizeStart1].id_grupo,
                        "estudiantes": []
                    })
                    start1 = 11;
                    lengthSizeStart1++;
                    lengthSize1--;

                    if (lengthSize1 == 0) {

                        return true;
                    } else {

                        functionArrayId();
                    }

                } else {

                    let brand = true;

                    for (const iterator of arrayId) {

                        if (iterator.id == e[lengthSizeStart1].id) {

                            brand = false;

                        }

                    }

                    if (brand === true) {

                        arrayId.push({
                            "id": e[lengthSizeStart1].id,
                            "titulo": e[lengthSizeStart1].titulo,
                            "fecha_fin": e[lengthSizeStart1].fecha_fin,
                            "id_grupo": e[lengthSizeStart1].id_grupo,
                            "estudiantes": []
                        })

                        lengthSizeStart1++;
                        lengthSize1--;

                        if (lengthSize1 == 0) {

                            return true;
                        } else {

                            functionArrayId();
                        }

                    } else {

                        lengthSizeStart1++;
                        lengthSize1--;

                        if (lengthSize1 == 0) {

                            return true;
                        } else {

                            functionArrayId();
                        }

                    }


                }

                return true;

            }
            const res01 = await functionArrayId();
            // console.log(arrayId)

            if (res01 === true) {

                const functionArray = () => {

                    for (const iterator of arrayId) {

                        for (const iterator1 of e) {

                            if (iterator.id == iterator1.id) {

                                iterator.estudiantes.push({
                                    "nombre": iterator1.nombre,
                                    "apellido": iterator1.apellido,
                                    "cedula": iterator1.cedula
                                })

                            }

                        }

                    }

                    return true;
                }

                await functionArray();

                res.json(arrayId);
            }




        }

        if (ubicacion === false) {

            theQuery = theQuery0;
        } else {

            theQuery = theQuery1;
        }


        // busco proyectos finalizados
        if (theArray.length >= 1) {

            Database.getData(theQuery, theData, async function (resdb) {

                if (!!resdb && resdb.length >= 1) {

                    await function01(resdb);

                } else {

                    res.json(resdb);
                }

            });

        } else {

            Database.getData("SELECT P.id, P.titulo, P.fecha_fin, G.id AS id_grupo, E.nombre, E.apellido, E.cedula FROM proyecto_st AS P LEFT JOIN grupos_st AS G ON P.id_grupos_st = G.id LEFT JOIN estudiantes_grupos_st AS E ON G.id = E.id_grupos_st WHERE P.estatus = $1 ", ["APROBADO"], async function (resdb) {

                if (!!resdb && resdb.length >= 1) {

                    await function01(resdb);

                } else {

                    res.json(resdb);
                }

            });

        }

    } catch (error) {
        console.log(error);
    }

}

// Buscando los datos de un proyecto terminado solo para admin GET
exports.completedProjectDataSTAdmin = async (req, res) => {

    // id del proyecto
    const { id } = req.query;

    try {

        // busco grupo y proyecto
        await Database.getData("SELECT P.id, P.titulo, P.id_tipo_proyecto, P.id_linea_investigacion, P.id_tutor_academico, P.id_tutor_tecnico, P.id_metodologia, P.id_tutor_comunidad, P.id_consejo_comunal, G.id AS id_grupo, G.seccion, G.trayecto, G.periodo, G.plan, G.pnf FROM proyecto_st AS P LEFT JOIN grupos_st AS G ON G.id = id_grupos_st WHERE P.id = $1", [id], async function (resdb) {
            // busco estudiantes del grupo
            await Database.getData("SELECT * FROM estudiantes_grupos_st WHERE id_grupos_st = $1", [resdb[0].id_grupo], async function (resdb1) {
                // busco docentes del grupo
                await Database.getData("SELECT * FROM docentes_grupos_st WHERE id_grupos_st = $1", [resdb[0].id_grupo], async function (resdb2) {
                    // busco la ubicacion donde se realizo el proyecto y su tutor comunitario
                    await Database.getData("SELECT TC.cedula AS cedula_tutor, TC.nombre AS nombre_tutor, TC.apellido AS apellido_tutor, M.nombre AS nombre_municipio, P.nombre AS nombre_parroquia, C.nombre AS nombre_comunidad, CC.nombre AS nombre_consejoComunal FROM municipios AS M LEFT JOIN parroquias AS P ON M.id = P.id_municipio LEFT JOIN comunidades AS C ON P.id = C.id_parroquia LEFT JOIN consejos_comunales AS CC ON C.id = CC.id_comunidad LEFT JOIN tutor_comunidad AS TC ON CC.id = TC.id_consejo_comunal WHERE CC.id = $1 AND TC.id = $2", [resdb[0].id_consejo_comunal, resdb[0].id_tutor_comunidad], async function (resdb3) {
                        // busco los jurados de la defensa
                        await Database.getData("SELECT J.nombre, J.apellido, J.cedula FROM defensa AS D LEFT JOIN jurado AS J ON D.id = J.id_defensa WHERE D.id_proyecto_st = $1", [id], async function (resdb4) {
                            // busco los datos de los archivos del proyecto
                            await Database.getData("SELECT * FROM archivos_st WHERE id_proyecto_st = $1 AND estado = $2", [id, true], async function (resdb5) {


                                res.json({
                                    "datosProyectoGrupo": resdb[0],
                                    "datosEstudiantes": resdb1,
                                    "datosDocentes": resdb2,
                                    "datosUbicacion_tutor": resdb3[0],
                                    "datosJurados": resdb4,
                                    "datosArchivosProyecto": resdb5
                                })


                            });


                        });


                    });


                });

            });


        });

    } catch (error) {
        console.log(error);
    }

}

// Buscando los datos de un proyecto terminado GET
exports.completedProjectDataST = async (req, res) => {

    // id del proyecto
    const { id } = req.query;

    try {

        // busco grupo y proyecto
        await Database.getData("SELECT P.id, P.titulo, P.id_tipo_proyecto, P.id_linea_investigacion, P.id_tutor_academico, P.id_tutor_tecnico, P.id_metodologia, P.id_tutor_comunidad, P.id_consejo_comunal, G.id AS id_grupo, G.seccion, G.trayecto, G.periodo, G.plan, G.pnf FROM proyecto_st AS P LEFT JOIN grupos_st AS G ON G.id = id_grupos_st WHERE P.id = $1", [id], async function (resdb) {
            // busco estudiantes del grupo
            await Database.getData("SELECT * FROM estudiantes_grupos_st WHERE id_grupos_st = $1", [resdb[0].id_grupo], async function (resdb1) {
                // busco docentes del grupo
                await Database.getData("SELECT * FROM docentes_grupos_st WHERE id_grupos_st = $1", [resdb[0].id_grupo], async function (resdb2) {
                    // busco la ubicacion donde se realizo el proyecto y su tutor comunitario
                    await Database.getData("SELECT TC.cedula AS cedula_tutor, TC.nombre AS nombre_tutor, TC.apellido AS apellido_tutor, M.nombre AS nombre_municipio, P.nombre AS nombre_parroquia, C.nombre AS nombre_comunidad, CC.nombre AS nombre_consejoComunal FROM municipios AS M LEFT JOIN parroquias AS P ON M.id = P.id_municipio LEFT JOIN comunidades AS C ON P.id = C.id_parroquia LEFT JOIN consejos_comunales AS CC ON C.id = CC.id_comunidad LEFT JOIN tutor_comunidad AS TC ON CC.id = TC.id_consejo_comunal WHERE CC.id = $1 AND TC.id = $2", [resdb[0].id_consejo_comunal, resdb[0].id_tutor_comunidad], async function (resdb3) {
                        // busco los jurados de la defensa
                        await Database.getData("SELECT J.nombre, J.apellido, J.cedula FROM defensa AS D LEFT JOIN jurado AS J ON D.id = J.id_defensa WHERE D.id_proyecto_st = $1", [id], async function (resdb4) {
                            // busco los datos de los archivos del proyecto
                            await Database.getData("SELECT * FROM archivos_st WHERE id_proyecto_st = $1 AND estado = $2 AND descripcion <> $3", [id, true, "RESULTADO DEL PROYECTO"], async function (resdb5) {


                                res.json({
                                    "datosProyectoGrupo": resdb[0],
                                    "datosEstudiantes": resdb1,
                                    "datosDocentes": resdb2,
                                    "datosUbicacion_tutor": resdb3[0],
                                    "datosJurados": resdb4,
                                    "datosArchivosProyecto": resdb5
                                })


                            });


                        });


                    });


                });

            });


        });

    } catch (error) {
        console.log(error);
    }

}


// Busco un id nuevo para registrar un proyecto completo  GET
exports.newIdForProjectST = async (req, res) => {

    let uniqueId = await uuid.v4(); // mi id aleatorio

    try {

        const functionInit = async () => {

            await Database.getData("SELECT * FROM proyecto_st WHERE id = $1 ", [uniqueId], async function (resdb) {

                if (resdb && resdb.length >= 1) {

                    uniqueId = await uuid.v4();
                    functionInit();
                } else {

                    res.json({ "id": uniqueId });

                }

            });
        }

        functionInit();


    } catch (error) {
        console.log(error);
    }

}


// Registro un proyecto ST completo  POST
exports.registerCompleteProjectST = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const today = moment().format(); // obtenemos la fecha actual

    let uniqueId = await uuid.v4(); // mi id aleatorio id grupo
    let uniqueId2 = await uuid.v4(); // mi id aleatorio
    let uniqueId3 = await uuid.v4(); // mi id aleatorio

    let uniqueIdTutorTecnico = await uuid.v4(); // mi id aleatorio
    let uniqueIdTutorAcademico = await uuid.v4(); // mi id aleatorio
    let uniqueIdTutorComunidad = await uuid.v4(); // mi id aleatorio

    let uniqueIdArchivo = await uuid.v4(); // mi id aleatorio
    let uniqueIdDefensa = await uuid.v4(); // mi id aleatorio
    let uniqueIdJurado = await uuid.v4(); // mi id aleatorio


    /*extraer los datos del nuevo proyecto completo*/
    const {
        id,
        plan,
        periodo,
        trayecto,
        seccion,
        docenteAula,
        integrantesGrupo,
        ubicacion,
        tutorComunitario,
        tutorAcademico,
        tutorTecnico,
        tipoProyecto,
        lineaInvestigacion,
        metodologia,
        tituloProyecto,
        productoProyecto,
        modalidadDefensa,
        veredictoNumero,
        numeroBeneficiarios,
        fechaDefensa,
        lugarDefensa,
        jurados,
        observaciones,
        datoArchivos
    } = req.body;

    try {

        const functionDefensaProject = async () => {


            let estadoTexto = "00";

            let estudianteVeredictoLength = integrantesGrupo.length;
            let veredictoLengthStart = 0;

            for (const iterator of integrantesGrupo) {

                if (iterator.veredicto == "REPROBADO") {
                    veredictoLengthStart++;
                }

            }

            if (estudianteVeredictoLength == veredictoLengthStart) {
                estadoTexto = "REPROBADO";
            } else {
                estadoTexto = "APROBADO";
            }

            // agrego los datos de la defensa del proyecto
            const functionDefensa = async () => {

                await Database.getData("SELECT * FROM defensa WHERE id = $1 ", [uniqueIdDefensa], async function (resdb) {

                    if (resdb && resdb.length >= 1) {

                        uniqueIdDefensa = await uuid.v4();
                        await functionDefensa();
                    } else {

                        await Database.getData("INSERT INTO defensa(id, id_proyecto_st, modalidad, ubicacion, fecha, observaciones, veredito_numero_apta) VALUES($1, $2, $3, $4, $5, $6, $7)", [uniqueIdDefensa, id, modalidadDefensa, lugarDefensa, fechaDefensa, observaciones, veredictoNumero], async function (resdb1) {


                            let lengthSize1 = datoArchivos.length;
                            let lengthSizeStart1 = 0;

                            // agrego los archivos del proyecto
                            const functionArchivosST = async () => {

                                if (!Array.isArray(datoArchivos) || datoArchivos.length === 0) {
                                    return true;
                                }

                                await Database.getData("SELECT * FROM archivos_st WHERE id = $1 ", [uniqueIdArchivo], async function (resdb) {

                                    if (resdb && resdb.length >= 1) {

                                        uniqueIdArchivo = await uuid.v4();
                                        await functionArchivosST();
                                    } else {

                                        lengthSize1--;

                                        await Database.getData("INSERT INTO archivos_st(id, nombre, extencion, descripcion, ubicacion, nombre_modificado, id_proyecto_st, estado) VALUES($1, $2, $3, $4, $5, $6, $7, $8)", [uniqueIdArchivo, datoArchivos[lengthSizeStart1].nombre, datoArchivos[lengthSizeStart1].extencion, datoArchivos[lengthSizeStart1].descripcion, datoArchivos[lengthSizeStart1].ubicacion, datoArchivos[lengthSizeStart1].nombre_modificado, id, true], async function (resdb1) {

                                            lengthSizeStart1++;

                                            if (lengthSize1 == 0) {

                                                return true;
                                            } else {

                                                uniqueIdArchivo = await uuid.v4();
                                                functionArchivosST();
                                            }

                                        });

                                    }

                                });

                                return true;
                            }

                            const rAch = await functionArchivosST();

                            if (rAch == true) {

                                let lengthSize2 = jurados.length;
                                let lengthSizeStart2 = 0;

                                // agrego los jurados de la defensa del proyecto
                                const functionJurado = async () => {

                                    if (!Array.isArray(jurados) || jurados.length === 0) {
                                        return true;
                                    }

                                    await Database.getData("SELECT * FROM jurado WHERE id = $1 ", [uniqueIdJurado], async function (resdb) {

                                        if (resdb && resdb.length >= 1) {

                                            uniqueIdJurado = await uuid.v4();
                                            await functionJurado();
                                        } else {

                                            lengthSize2--;

                                            if (!!jurados[lengthSizeStart2].cedula && jurados[lengthSizeStart2].cedula != null) {

                                                await Database.getData("INSERT INTO jurado(id, id_defensa, nombre, apellido, cedula, telefono, correo) VALUES($1, $2, $3, $4, $5, $6, $7)", [uniqueIdJurado, uniqueIdDefensa, jurados[lengthSizeStart2].nombre, jurados[lengthSizeStart2].apellido, jurados[lengthSizeStart2].cedula, jurados[lengthSizeStart2].telefono, jurados[lengthSizeStart2].correo], async function (resdb1) {

                                                    lengthSizeStart2++;

                                                    if (lengthSize2 == 0) {

                                                        return true;
                                                    } else {

                                                        uniqueIdJurado = await uuid.v4();
                                                        await functionJurado();
                                                    }

                                                });

                                            } else {

                                                lengthSizeStart2++;

                                                if (lengthSize2 == 0) {

                                                    return true;
                                                } else {

                                                    uniqueIdJurado = await uuid.v4();
                                                    await functionJurado();
                                                }

                                            }

                                        }

                                    });

                                    return true;
                                }

                                const rJur = await functionJurado();

                                let lengthSize3 = integrantesGrupo.length;
                                let lengthSizeStart3 = 0;

                                // agregar los veredictos de la defensa del proyecto de los estudiantes
                                const functionVeredictoEstudiante = async () => {

                                    lengthSize3--;

                                    await Database.getData("UPDATE estudiantes_grupos_st SET veredicto = $1 WHERE cedula = $2 AND id_grupos_st = $3", [integrantesGrupo[lengthSizeStart3].veredicto, integrantesGrupo[lengthSizeStart3].cedula, uniqueId], async function (resdb) {

                                        lengthSizeStart3++;

                                        if (lengthSize3 == 0) {

                                            return true;
                                        } else {

                                            await functionVeredictoEstudiante();
                                        }

                                    });

                                    return true;
                                }

                                await functionVeredictoEstudiante();

                                if (rJur == true) {

                                    await Database.getData("UPDATE proyecto_st SET fecha_fin = $1, n_beneficiarios = $2, estatus = $3 WHERE id = $4", [fechaDefensa, numeroBeneficiarios, estadoTexto, id], async function (resdb) {

                                        res.json({ "message": `Proyecto registrado con éxito` })
                                    });

                                }
                            }



                        });

                    }

                });

            }

            await functionDefensa();

        }

        const functionProject = async () => {

            // agrego el tutor comunitario del proyecto
            const functionTutorComunidad = async () => {

                await Database.getData("SELECT * FROM tutor_comunidad WHERE id = $1 ", [uniqueIdTutorComunidad], async function (resdb) {

                    if (resdb && resdb.length >= 1) {

                        uniqueIdTutorComunidad = await uuid.v4();
                        await functionTutorComunidad();
                    } else {

                        await Database.getData("INSERT INTO tutor_comunidad(id, cedula, nombre, apellido, correo, telefono, id_consejo_comunal, fecha_inicio, fecha_modificacion) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)", [uniqueIdTutorComunidad, tutorComunitario.cedula, tutorComunitario.nombre, tutorComunitario.apellido, tutorComunitario.correo, tutorComunitario.telefono, ubicacion.consejoComunal, today, null], async function (resdb1) {


                            const functionProyecto = async () => {

                                await Database.getData("SELECT * FROM proyecto_st WHERE id = $1 ", [id], async function (resdb) {

                                    if (resdb && resdb.length >= 1) {

                                        id = await uuid.v4();
                                        functionProyecto();
                                    } else {

                                        await Database.getData("INSERT INTO proyecto_st(id, titulo, id_tipo_proyecto, estatus, id_linea_investigacion, id_tutor_academico, id_tutor_tecnico, id_grupos_st, fecha_inicio, fecha_fin, id_metodologia, id_tutor_comunidad, id_consejo_comunal, producto, n_beneficiarios) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)", [id, tituloProyecto, tipoProyecto, "APROBADO", lineaInvestigacion, uniqueIdTutorAcademico, uniqueIdTutorTecnico, uniqueId, fechaDefensa, fechaDefensa, metodologia, uniqueIdTutorComunidad, ubicacion.consejoComunal, productoProyecto, numeroBeneficiarios], async function (resdb1) {

                                            await functionDefensaProject();
                                        });

                                    }

                                });

                            }

                            await functionProyecto();

                        });

                    }

                });

            }

            // agrego el tutor tecnico del proyecto
            const functionTutorTecnico = async () => {

                if (!!tutorTecnico.cedula && tutorTecnico.cedula != null && tutorTecnico.cedula != "" && tutorTecnico.cedula != " ") {

                    await Database.getData("SELECT * FROM docentes_grupos_st WHERE id = $1 ", [uniqueIdTutorTecnico], async function (resdb) {

                        if (resdb && resdb.length >= 1) {

                            uniqueIdTutorTecnico = await uuid.v4();
                            await functionTutorTecnico();
                        } else {

                            await Database.getData("INSERT INTO docentes_grupos_st(id, fecha_inicio, fecha_fin, id_grupos_st, nombre, apellido, cedula, telefono, correo, estado, cargo) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)", [uniqueIdTutorTecnico, today, null, uniqueId, tutorTecnico.nombre, tutorTecnico.apellido, tutorTecnico.cedula, tutorTecnico.telefono, tutorTecnico.correo, true, "TUTOR TECNICO"], async function (resdb1) {

                                await functionTutorComunidad();

                            });

                        }

                    });

                } else {

                    uniqueIdTutorTecnico = null;
                    await functionTutorComunidad();
                }

            }

            // agrego el tutor academico del proyecto
            const functionTutorAcademico = async () => {

                await Database.getData("SELECT * FROM docentes_grupos_st WHERE id = $1 ", [uniqueIdTutorAcademico], async function (resdb) {

                    if (resdb && resdb.length >= 1) {

                        uniqueIdTutorAcademico = await uuid.v4();
                        await functionTutorAcademico();
                    } else {

                        await Database.getData("INSERT INTO docentes_grupos_st(id, fecha_inicio, fecha_fin, id_grupos_st, nombre, apellido, cedula, telefono, correo, estado, cargo) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)", [uniqueIdTutorAcademico, today, null, uniqueId, tutorAcademico.nombre, tutorAcademico.apellido, tutorAcademico.cedula, tutorAcademico.telefono, tutorAcademico.correo, true, "TUTOR ACADEMICO"], async function (resdb1) {

                            await functionTutorTecnico();
                        });

                    }

                });

            }

            await functionTutorAcademico();

        }

        const functionInit = async () => {

            await Database.getData("SELECT * FROM grupos_st WHERE id = $1 ", [uniqueId], async function (resdb) {

                if (resdb && resdb.length >= 1) {

                    uniqueId = await uuid.v4();
                    functionInit();
                } else {

                    await Database.getData("INSERT INTO grupos_st(id, seccion, trayecto, pnf, estado, accion_fin, fecha_inicio, fecha_fin, periodo, cod_per_academico, plan, id_registrado_por) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)", [uniqueId, seccion, trayecto, req.usuario.pnf, true, null, fechaDefensa, null, periodo, null, plan, req.usuario.id], async function (resdb1) {

                        const functionInit1 = async () => {

                            await Database.getData("SELECT * FROM docentes_grupos_st WHERE id = $1 ", [uniqueId2], async function (resdb2) {

                                if (resdb2 && resdb2.length >= 1) {

                                    uniqueId2 = await uuid.v4();
                                    functionInit1();
                                } else {

                                    await Database.getData("INSERT INTO docentes_grupos_st(id, fecha_inicio, fecha_fin, id_grupos_st, nombre, apellido, cedula, telefono, correo, estado, cargo) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)", [uniqueId2, today, null, uniqueId, docenteAula.nombre, docenteAula.apellido, docenteAula.cedula, docenteAula.telefono, docenteAula.correo, true, "DOCENTE DE AULA"], async function (resdb3) {

                                        let lengthSize = integrantesGrupo.length;
                                        let lengthSizeStart = 0;

                                        const functionInit2 = async () => {

                                            await Database.getData("SELECT * FROM estudiantes_grupos_st WHERE id = $1 ", [uniqueId3], async function (resdb4) {

                                                if (resdb4 && resdb4.length >= 1) {

                                                    uniqueId3 = await uuid.v4();
                                                    functionInit2();
                                                } else {

                                                    lengthSize--;

                                                    await Database.getData("INSERT INTO estudiantes_grupos_st(id, fecha_inicio, fecha_fin, id_grupos_st, nombre, apellido, cedula, estado, telefono, correo) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)", [uniqueId3, today, null, uniqueId, integrantesGrupo[lengthSizeStart].nombre, integrantesGrupo[lengthSizeStart].apellido, integrantesGrupo[lengthSizeStart].cedula, true, integrantesGrupo[lengthSizeStart].telefono, integrantesGrupo[lengthSizeStart].correo], async function (resdb5) {

                                                        lengthSizeStart++;

                                                        if (lengthSize == 0 && !!resdb5) {

                                                            await functionProject();
                                                        }

                                                        if (lengthSize != 0 && !!resdb5) {

                                                            uniqueId3 = await uuid.v4();
                                                            functionInit2();
                                                        }

                                                    });

                                                }

                                            });

                                        }

                                        functionInit2();

                                    });

                                }

                            });

                        }

                        functionInit1();

                    });
                }

            });
        }

        functionInit();


    } catch (error) {
        console.log(error);
    }

}
