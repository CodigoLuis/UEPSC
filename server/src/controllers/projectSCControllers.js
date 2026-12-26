const Database = globalDataBaseUEPSC;
const uuid = require('uuid');
const moment = require('moment');


// Registrar un proyecto sc
exports.createProjectSC = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const today = moment().format(); // obtenemos la fecha actual

    let uniqueIdTutorAcademico = await uuid.v4(); // mi id aleatorio 
    let uniqueIdTutorComunidad = await uuid.v4(); // mi id aleatorio
    let uniqueIdProyecto = await uuid.v4(); // mi id aleatorio
    let uniqueIdArchivo = await uuid.v4(); // mi id aleatorio

    /*extraer los datos del proyectos*/
    const {
        id,
        consejoComunal, fechaInicioProyecto, datoArchivos,
        tutorComunitarioNombre, tutorComunitarioApellido, tutorComunitarioCedula,
        tutorComunitarioCorreo, tutorComunitarioTelefono,
        tutorAcademicoCedula, tutorAcademicoCorreo, tutorAcademicoTelefono,
        tipoProyecto, lineaInvestigacion, metodologia, tituloProyecto, docentes
    } = req.body;

    try {


        let lengthSize1 = datoArchivos.length;
        let lengthSizeStart1 = 0;

        // agrego los archivos del proyecto sc
        const functionArchivosSC = async () => {

            if (!Array.isArray(datoArchivos) || datoArchivos.length === 0) {
                return res.json({ "message": `Proyecto Registrado con éxito` });
            }

            await Database.getData("SELECT * FROM archivos_sc WHERE id = $1 ", [uniqueIdArchivo], async function (resdb) {

                if (resdb && resdb.length >= 1) {

                    uniqueIdArchivo = await uuid.v4();
                    await functionArchivosSC();
                } else {

                    lengthSize1--;

                    await Database.getData("INSERT INTO archivos_sc(id, nombre, extencion, descripcion, ubicacion, nombre_modificado, id_proyecto_sc, estado) VALUES($1, $2, $3, $4, $5, $6, $7, $8)", [uniqueIdArchivo, datoArchivos[lengthSizeStart1].nombre, datoArchivos[lengthSizeStart1].extencion, datoArchivos[lengthSizeStart1].descripcion, datoArchivos[lengthSizeStart1].ubicacion, datoArchivos[lengthSizeStart1].nombre_modificado, uniqueIdProyecto, true], async function (resdb1) {

                        lengthSizeStart1++;

                        if (lengthSize1 == 0) {

                            res.json({ "message": `Proyecto Registrado con éxito` })

                        } else {

                            uniqueIdArchivo = await uuid.v4();
                            functionArchivosSC();
                        }

                    });

                }

            });

            return true;
        }

        const functionProyecto = async () => {

            await Database.getData("SELECT * FROM proyecto_sc WHERE id = $1 ", [uniqueIdProyecto], async function (resdb) {

                if (resdb && resdb.length >= 1) {

                    uniqueIdProyecto = await uuid.v4();
                    functionProyecto();
                } else {

                    await Database.getData("INSERT INTO proyecto_sc(id, titulo, id_tipo_proyecto, estatus, id_linea_investigacion, fecha_registo, id_grupos_sc, fecha_inicio, fecha_fin, id_metodologia, id_tutor_comunidad, id_consejo_comunal, producto, observaciones, n_beneficiarios) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)", [uniqueIdProyecto, tituloProyecto, tipoProyecto, "EJECUCION", lineaInvestigacion, today, id, fechaInicioProyecto, null, metodologia, uniqueIdTutorComunidad, consejoComunal, null, null, null], async function (resdb1) {

                        await functionArchivosSC();
                    });

                }

            });

        }

        // agrego el tutor comunitario del proyecto sc
        const functionTutorComunidad = async () => {

            const l = await Database.getData("SELECT * FROM tutor_comunidad WHERE id = $1 ", [uniqueIdTutorComunidad], async function (resdb) {

                if (resdb && resdb.length >= 1) {

                    uniqueIdTutorComunidad = await uuid.v4();
                    await functionTutorComunidad();
                } else {

                    await Database.getData("INSERT INTO tutor_comunidad(id, cedula, nombre, apellido, correo, telefono, id_consejo_comunal, fecha_inicio, fecha_modificacion) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)", [uniqueIdTutorComunidad, tutorComunitarioCedula, tutorComunitarioNombre, tutorComunitarioApellido, tutorComunitarioCorreo, tutorComunitarioTelefono, consejoComunal, today, null], async function (resdb1) {

                        await functionProyecto();
                    });

                }

            });

        }

        // agrego el tutor academico del proyecto sc
        const functionTutorAcademico = async () => {

            await Database.getData("SELECT * FROM docentes_grupos_sc WHERE id = $1 ", [uniqueIdTutorAcademico], async function (resdb) {

                if (resdb && resdb.length >= 1) {

                    uniqueIdTutorAcademico = await uuid.v4();
                    await functionTutorAcademico();
                } else {

                    await Database.getData("INSERT INTO docentes_grupos_sc(id, fecha_inicio, fecha_fin, id_grupos_sc, nombre, apellido, cedula, telefono, correo, estado, cargo) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)", [uniqueIdTutorAcademico, today, null, id, req.authenticatedMatrixIdentificationApiUPTOStutorAcademico.nombre, req.authenticatedMatrixIdentificationApiUPTOStutorAcademico.apellido, tutorAcademicoCedula, tutorAcademicoTelefono, tutorAcademicoCorreo, true, "TUTOR ACADEMICO"], async function (resdb1) {

                        await functionTutorComunidad();
                    });

                }

            });

        }

        await functionTutorAcademico();

    } catch (error) {
        console.log(error);
    }

}

// Buscar un proyecto sc GET
exports.searchForAProjectSC = async (req, res) => {

    /*extraer dato del grupo con proyectos*/
    const { id } = req.query;

    try {

        // busco un proyecto
        Database.getData("SELECT * FROM proyecto_sc WHERE id = $1", [id], async function (resdb) {

            await Database.getData("SELECT id FROM grupos_sc WHERE estado = $1 AND id = $2", [true, resdb[0].id_grupos_sc], async function (resdb1) {

                await Database.getData("SELECT * FROM docentes_grupos_sc WHERE estado = $1 AND id_grupos_sc = $2", [true, resdb[0].id_grupos_sc], async function (resdb2) {

                    Database.getData("SELECT * FROM tutor_comunidad WHERE id = $1", [resdb[0].id_tutor_comunidad], async function (resdb3) {

                        Database.getData("SELECT CC.id AS id_consejoComunal, CC.nombre AS nombre_consejoComunal, C.id AS id_comunidad, C.nombre AS nombre_comunidad, P.id AS id_parroquia, P.nombre AS nombre_parroquia, M.id AS id_municipio, M.nombre AS nombre_municipio FROM consejos_comunales AS CC LEFT JOIN comunidades AS C ON CC.id_comunidad = C.id LEFT JOIN parroquias AS P ON C.id_parroquia = P.id LEFT JOIN municipios AS M ON P.id_municipio = M.id WHERE CC.id = $1", [resdb[0].id_consejo_comunal], async function (resdb4) {

                            Database.getData("SELECT * FROM archivos_sc WHERE id_proyecto_sc = $1 AND estado = $2", [id, true,], async function (resdb5) {

                                res.json({
                                    "dataProyecto": resdb[0],
                                    "dataGrupo": resdb1[0],
                                    "dataTutorAcademico": resdb2[0],
                                    "dataTutorComunidad": resdb3[0],
                                    "dataUbicacion": resdb4[0],
                                    "dataArchivo": resdb5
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
exports.editProjectSC = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const today = moment().format(); // obtenemos la fecha actual

    let uniqueId = await uuid.v4(); // mi id aleatorio

    /*extraer los datos del proyectos*/
    const {
        id,
        id_grupo,
        id_tutor_comunidad,
        id_tutorAcademico,
        fechaInicioProyecto,
        tipoProyecto,
        lineaInvestigacion,
        metodologia,
        consejoComunal,
        tutorComunitarioNombre,
        tutorComunitarioApellido,
        tutorComunitarioCedula,
        tutorComunitarioCorreo,
        tutorComunitarioTelefono,
        tutorAcademicoCedula,
        tutorAcademicoCorreo,
        tutorAcademicoTelefono,
        tituloProyecto,
        datoArchivos,
        docentes
    } = req.body;

    try {

        // editar el tutor academico del proyecto
        const functionTutorAcademico = async () => {

            let brand = true;

            for (const iterator of docentes) {

                if (iterator.tipo == "tutorAcademico") {

                    if (iterator.cedula == null || iterator.cedula == "" || !iterator.cedula) {
                        brand = false;
                    }
                }

            }

            if (brand == true) {

                await Database.getData("UPDATE docentes_grupos_sc SET nombre = $1, apellido = $2, cedula = $3, telefono = $4, correo = $5 WHERE id = $6 AND cargo = $7", [req.authenticatedMatrixIdentificationApiUPTOStutorAcademico.nombre, req.authenticatedMatrixIdentificationApiUPTOStutorAcademico.apellido, tutorAcademicoCedula, tutorAcademicoTelefono, tutorAcademicoCorreo, id_tutorAcademico, "TUTOR ACADEMICO"], async function (resdb) {

                    return true;
                });

            }

            return true;
        }

        const resTA = await functionTutorAcademico();

        if (resTA === true) {

            // editar los archivos de sc
            const functionArchivoSC = async () => {

                if (datoArchivos && !!datoArchivos.add && !!datoArchivos.delete) {

                    let lengthStart = datoArchivos.add.length;
                    let start = 0;

                    const fA = async () => {

                        await Database.getData("SELECT * FROM archivos_sc WHERE id = $1 ", [uniqueId], async function (resdb) {

                            if (resdb && resdb.length >= 1) {

                                uniqueId = await uuid.v4();
                                await fA();
                            } else {

                                await Database.getData("INSERT INTO archivos_sc(id, nombre, extencion, descripcion, ubicacion, nombre_modificado, id_proyecto_sc, estado) VALUES($1, $2, $3, $4, $5, $6, $7, $8)", [uniqueId, datoArchivos.add[start].nombre, datoArchivos.add[start].extencion, datoArchivos.add[start].descripcion, datoArchivos.add[start].ubicacion, datoArchivos.add[start].nombre_modificado, id, true], async function (resdb1) {

                                    return true;
                                });

                                await Database.getData("UPDATE archivos_sc SET estado = $1 WHERE id = $2", [false, datoArchivos.delete[start].id], async function (resdb) {

                                    return true;
                                });

                                lengthStart--;
                                start++;

                                if (lengthStart == 0) {

                                    return true;

                                } else {

                                    uniqueId = await uuid.v4();
                                    await fA();

                                }

                            }

                        });

                    }

                    await fA();

                    return true;

                } else {

                    return true;
                }


            }

            const resArchivo = await functionArchivoSC();

            if (resArchivo === true) {

                // editar el tutor comunitario del proyecto
                const functionTutorComunidad = async () => {

                    await Database.getData("UPDATE tutor_comunidad SET cedula = $1, nombre = $2, apellido = $3, correo = $4, telefono = $5, id_consejo_comunal = $6, fecha_modificacion = $7 WHERE id = $8", [tutorComunitarioCedula, tutorComunitarioNombre, tutorComunitarioApellido, tutorComunitarioCorreo, tutorComunitarioTelefono, consejoComunal, today, id_tutor_comunidad], async function (resdb) {

                        return true;
                    });

                    return true;

                }

                const resTC = await functionTutorComunidad();

                if (resTC === true) {

                    // editar los datos del proyecto
                    const functionProyecto = async () => {

                        await Database.getData("UPDATE proyecto_sc SET titulo = $1, id_tipo_proyecto = $2, id_linea_investigacion = $3, id_metodologia = $4, id_consejo_comunal = $5, fecha_inicio = $6 WHERE id = $7", [tituloProyecto, tipoProyecto, lineaInvestigacion, metodologia, consejoComunal, fechaInicioProyecto, id], async function (resdb) {

                            res.json({ "message": `Proyecto modificado con éxito` })
                        });

                    }

                    await functionProyecto();
                }

            }

        }

    } catch (error) {
        console.log(error);
        res.status(500).json({ "message": "Error al editar el proyecto" });
    }

}

// Buscar datos para finalizar un proyecto SC
exports.searchForDataToFinishAProjectSC = async (req, res) => {

    /*extraer dato del grupo con proyectos*/
    const { id } = req.query;

    try {

        // Buscar datos para terminar el registro del proyecto de SC 
        Database.getData("SELECT id, titulo, id_grupos_sc FROM proyecto_sc WHERE id = $1", [id], async function (resdb) {

            res.json(resdb[0]);
        });

    } catch (error) {
        console.log(error);
    }

}

// guardados últimos datos del proyecto SC
exports.lastSavedProjectDataSC = async (req, res) => {

    let uniqueIdArchivo = await uuid.v4(); // mi id aleatorio

    /*extraer los datos del proyectos*/
    const { id, tituloProyecto, producto, observacion, beneficiarios, fechaFinProyecto, datoArchivos } = req.body;

    // console.log(req.body)

    try {

        await Database.getData("UPDATE proyecto_sc SET titulo = $1, estatus = $2, fecha_fin = $3, producto = $4, observaciones = $5, n_beneficiarios = $6 WHERE id = $7", [tituloProyecto, "APROBADO", fechaFinProyecto, producto, observacion, beneficiarios, id], async function (resdb0) {

            let lengthSize1 = datoArchivos.length;
            let lengthSizeStart1 = 0;

            // agrego los archivos finales del proyecto sc
            const functionArchivosSC = async () => {

                if (!Array.isArray(datoArchivos) || datoArchivos.length === 0) {
                    return res.json({ "message": `Registro final del proyecto, exitoso` });
                }

                await Database.getData("SELECT * FROM archivos_sc WHERE id = $1 ", [uniqueIdArchivo], async function (resdb) {

                    if (resdb && resdb.length >= 1) {

                        uniqueIdArchivo = await uuid.v4();
                        await functionArchivosSC();

                    } else {

                        lengthSize1--;

                        await Database.getData("INSERT INTO archivos_sc(id, nombre, extencion, descripcion, ubicacion, nombre_modificado, id_proyecto_sc, estado) VALUES($1, $2, $3, $4, $5, $6, $7, $8)", [uniqueIdArchivo, datoArchivos[lengthSizeStart1].nombre, datoArchivos[lengthSizeStart1].extencion, datoArchivos[lengthSizeStart1].descripcion, datoArchivos[lengthSizeStart1].ubicacion, datoArchivos[lengthSizeStart1].nombre_modificado, id, true], async function (resdb1) {

                            lengthSizeStart1++;

                            if (lengthSize1 == 0) {

                                res.json({ "message": `Registro final del proyecto, exitoso` })

                            } else {

                                uniqueIdArchivo = await uuid.v4();
                                functionArchivosSC();
                            }

                        });

                    }

                });

            }

            await functionArchivosSC();

        });


    } catch (error) {
        console.log(error);
    }

}

// Busco a ver si existe un proyecto ST terminado relacionadon con el id   GET // a ver si se puede convalidar
exports.thereIsAFinishedProjectRelatedToId = async (req, res) => {

    // id del proyecto
    const { id } = req.query;

    try {

        // Esta ruta es una de las que uso para hacer la convalidacion SC
        // busco un proyecto con defensa
        await Database.getData("SELECT P.id, P.titulo, G.id AS id_grupo, G.pnf FROM proyecto_st AS P LEFT JOIN grupos_st AS G ON G.id = id_grupos_st LEFT JOIN defensa AS D ON P.id = D.id_proyecto_st WHERE P.id = $1", [id], async function (resdb) {

            res.json(resdb)

        });

    } catch (error) {
        console.log(error);
    }

}

// Busco a ver si existe un proyecto terminado relacionadon con los estudiantes que resivo POST 
exports.thereIsACompletedProjectRelatedToTheStudentsIReceive = async (req, res) => {

    // id del proyecto
    const { id, id_grupo, students } = req.body;

    try {

        let lengthSize = students.length;
        let lengthSizeStart = 0;

        const functionStart = async () => {

            // verifico que los estudiantes estan en el proyecto a convalidar 
            await Database.getData("SELECT E.nombre, E.apellido, E.cedula, E.veredicto, E.estado  FROM grupos_st AS G LEFT JOIN estudiantes_grupos_st AS E ON G.id = E.id_grupos_st WHERE G.id = $1 AND E.cedula = $2", [id_grupo, students[lengthSizeStart].cedula], async function (resdb) {

                if (resdb && resdb.length >= 1) {

                    req.body.students[lengthSizeStart].nombre = resdb[0].nombre;
                    req.body.students[lengthSizeStart].apellido = resdb[0].apellido;
                    req.body.students[lengthSizeStart].veredicto = resdb[0].veredicto;
                    req.body.students[lengthSizeStart].estado = resdb[0].estado;

                    lengthSize--;
                    lengthSizeStart++;

                    if (lengthSize == 0) {

                        await Database.getData("SELECT D.nombre, D.apellido, D.cedula, D.telefono, D.correo, D.estado, D.cargo FROM grupos_st AS G LEFT JOIN docentes_grupos_st AS D ON G.id = D.id_grupos_st WHERE G.id = $1 AND D.estado = $2 AND D.cargo = $3", [id_grupo, true, "TUTOR ACADEMICO"], async function (resdb1) {

                            await Database.getData("SELECT * FROM grupos_st WHERE id = $1", [id_grupo], async function (resdb2) {

                                req.body.tutorAcademico = resdb1[0];
                                req.body.grupo = resdb2[0];


                                res.json(req.body);

                            });

                        });

                    } else {

                        await functionStart();
                    }

                } else {

                    res.status(404).json({ "message": `El estudiante de cedula ${students[0].cedula} no se encuentra en el proyecto` });
                }

            });


        }
        await functionStart();

    } catch (error) {
        console.log(error);
    }

}

// Registro la convalidacion de un proyecto registrado POST 
exports.projectValidation = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const today = moment().format(); // obtenemos la fecha actual

    let uniqueId00 = await uuid.v4(); // mi id aleatorio 
    let uniqueId1 = await uuid.v4(); // mi id aleatorio 
    let uniqueId2 = await uuid.v4(); // mi id aleatorio 
    let uniqueId3 = await uuid.v4(); // mi id aleatorio 
    let uniqueId4 = await uuid.v4(); // mi id aleatorio 
    let uniqueId5 = await uuid.v4(); // mi id aleatorio 
    let uniqueId6 = await uuid.v4(); // mi id aleatorio 


    // id del proyecto
    const { id, id_grupo, grupo, students, tutorAcademico, datoArchivos, producto, observacion, beneficiarios, periodo } = req.body;

    try {

        // Resuelve el período: usa el indicado, lo busca por nombre o lo crea
        let idPeriodo = periodo && periodo.id ? periodo.id : null;
        if (!idPeriodo && periodo && periodo.nombre) {
            const filas = await new Promise((resolve) => Database.getData("SELECT id FROM periodo WHERE nombre = $1", [periodo.nombre], resolve));
            if (filas && filas.length >= 1) {
                idPeriodo = filas[0].id;
            } else {
                idPeriodo = uniqueId00;
                await new Promise((resolve) => Database.getData("INSERT INTO periodo(id, pnf, nombre, fecha) VALUES($1, $2, $3, $4)", [idPeriodo, req.usuario.pnf, periodo.nombre, today], resolve));
            }
        }
        if (!idPeriodo) idPeriodo = uniqueId00;

        const functionStart = async () => {

            await Database.getData("SELECT * FROM grupos_sc WHERE id = $1 ", [uniqueId1], async function (resdb) {

                if (resdb && resdb.length >= 1) {

                    uniqueId1 = await uuid.v4();
                    await functionStart();
                } else {

                    await Database.getData("INSERT INTO grupos_sc(id, id_periodo, estado, accion_fin, fecha_inicio, fecha_fin, id_registrado_por) VALUES($1, $2, $3, $4, $5, $6, $7)", [uniqueId1, idPeriodo, grupo.estado, null, today, null, req.usuario.id], async function (resdb1) {

                        // añadir un tutor academico al grupo
                        const functionTutorAcademico = async () => {

                            await Database.getData("SELECT * FROM docentes_grupos_sc WHERE id = $1 ", [uniqueId2], async function (resdb02) {

                                if (resdb02 && resdb02.length >= 1) {

                                    uniqueId2 = await uuid.v4();
                                    await functionTutorAcademico();
                                } else {

                                    await Database.getData("INSERT INTO docentes_grupos_sc(id, fecha_inicio, fecha_fin, id_grupos_sc, nombre, apellido, cedula, telefono, correo, estado, cargo) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)", [uniqueId2, today, null, uniqueId1, tutorAcademico.nombre, tutorAcademico.apellido, tutorAcademico.cedula, tutorAcademico.telefono, tutorAcademico.correo, true, tutorAcademico.cargo], async function (resdb2) {

                                        let lengthSize = students.length;
                                        let lengthSizeStart = 0;

                                        const functionEstudiantes = async () => {

                                            await Database.getData("SELECT * FROM estudiantes_grupos_sc WHERE id = $1 ", [uniqueId3], async function (resdb03) {

                                                if (resdb03 && resdb03.length >= 1) {

                                                    uniqueId3 = await uuid.v4();
                                                    await functionEstudiantes();
                                                } else {

                                                    await Database.getData("INSERT INTO estudiantes_grupos_sc(id, fecha_inicio, fecha_fin, id_grupos_sc, nombre, apellido, cedula, telefono, correo, sexo, estado) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)", [uniqueId3, today, null, uniqueId1, students[lengthSizeStart].nombre, students[lengthSizeStart].apellido, students[lengthSizeStart].cedula, students[lengthSizeStart].telefono, students[lengthSizeStart].correo, students[lengthSizeStart].sexo, true], async function (resdb3) {
                                                        lengthSize--;
                                                        lengthSizeStart++;

                                                        if (lengthSize == 0) {

                                                            // busco los datos del poryectos
                                                            await Database.getData("SELECT * FROM proyecto_st WHERE id = $1 ", [id], async function (resdb004) {

                                                                // registro el proyecto de sc
                                                                const functionProyecto = async () => {

                                                                    await Database.getData("SELECT * FROM proyecto_sc WHERE id = $1 ", [uniqueId4], async function (resdb04) {

                                                                        if (resdb04 && resdb04.length >= 1) {

                                                                            uniqueId4 = await uuid.v4();
                                                                            await functionProyecto();
                                                                        } else {

                                                                            await Database.getData("INSERT INTO proyecto_sc(id, titulo, id_tipo_proyecto, estatus, id_linea_investigacion, fecha_registo, id_grupos_sc, fecha_inicio, fecha_fin, id_metodologia, id_tutor_comunidad, id_consejo_comunal, producto, observaciones, n_beneficiarios) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)", [uniqueId4, resdb004[0].titulo, resdb004[0].id_tipo_proyecto, "CONVALIDACION APROBADA", resdb004[0].id_linea_investigacion, today, uniqueId1, resdb004[0].fecha_inicio, resdb004[0].fecha_fin, resdb004[0].id_metodologia, resdb004[0].id_tutor_comunidad, resdb004[0].id_consejo_comunal, producto, observacion, beneficiarios], async function (resdb005) {

                                                                                let lengthSize1 = datoArchivos.length;
                                                                                let lengthSizeStart1 = 0;

                                                                                // agrego los archivos de la convalidacion del proyecto de SC
                                                                                const functionArchivosSC = async () => {

                                                                                    if (!Array.isArray(datoArchivos) || datoArchivos.length === 0) {
                                                                                        const existentes = await new Promise((resolve) => Database.getData("SELECT * FROM convalidacion WHERE id = $1", [uniqueId6], resolve));
                                                                                        if (existentes && existentes.length >= 1) uniqueId6 = await uuid.v4();
                                                                                        await new Promise((resolve) => Database.getData("INSERT INTO convalidacion(id, estado, id_proyecto_sc, id_proyecto_st) VALUES($1, $2, $3, $4)", [uniqueId6, true, uniqueId4, id], resolve));
                                                                                        return res.json({ "message": `Registro de la convalidacion del proyecto, exitoso` });
                                                                                    }

                                                                                    await Database.getData("SELECT * FROM archivos_sc WHERE id = $1 ", [uniqueId5], async function (resdb006) {

                                                                                        if (resdb006 && resdb006.length >= 1) {

                                                                                            uniqueId5 = await uuid.v4();
                                                                                            await functionArchivosSC();

                                                                                        } else {


                                                                                            await Database.getData("INSERT INTO archivos_sc(id, nombre, extencion, descripcion, ubicacion, nombre_modificado, id_proyecto_sc, estado) VALUES($1, $2, $3, $4, $5, $6, $7, $8)", [uniqueId5, datoArchivos[lengthSizeStart1].nombre, datoArchivos[lengthSizeStart1].extencion, datoArchivos[lengthSizeStart1].descripcion, datoArchivos[lengthSizeStart1].ubicacion, datoArchivos[lengthSizeStart1].nombre_modificado, uniqueId4, true], async function (resdb06) {

                                                                                                lengthSize1--;
                                                                                                lengthSizeStart1++;

                                                                                                if (lengthSize1 == 0) {


                                                                                                    // hago el registro de la convalidacion
                                                                                                    const functionConvalidacion = async () => {

                                                                                                        await Database.getData("SELECT * FROM convalidacion WHERE id = $1 ", [uniqueId6], async function (resdb07) {

                                                                                                            if (resdb07 && resdb07.length >= 1) {

                                                                                                                uniqueId6 = await uuid.v4();
                                                                                                                await functionConvalidacion();
                                                                                                            } else {

                                                                                                                await Database.getData("INSERT INTO convalidacion(id, estado, id_proyecto_sc, id_proyecto_st) VALUES($1, $2, $3, $4)", [uniqueId6, true, uniqueId4, id], async function (resdb008) {

                                                                                                                    res.json({ "message": `Registro de la convalidacion del proyecto, exitoso` });

                                                                                                                });
                                                                                                            }

                                                                                                        });
                                                                                                    }

                                                                                                    await functionConvalidacion();

                                                                                                } else {

                                                                                                    uniqueId5 = await uuid.v4();
                                                                                                    functionArchivosSC();
                                                                                                }

                                                                                            });

                                                                                        }

                                                                                    });

                                                                                }

                                                                                await functionArchivosSC();

                                                                            });

                                                                        }

                                                                    });

                                                                }

                                                                await functionProyecto();

                                                            });

                                                        } else {

                                                            await functionEstudiantes();
                                                        }

                                                    });

                                                }

                                            });

                                        }

                                        await functionEstudiantes();

                                    });

                                }

                            });

                        }

                        await functionTutorAcademico();


                    });

                }

            });


        }

        // El período ya fue resuelto o creado al inicio de esta función.
        const functionInit00 = async () => {
            functionStart();
        };

        functionInit00();

    } catch (error) {
        console.log(error);
    }

}

// guardar archivos del proyecto
exports.saveProjectFile = async (req, res) => {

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

// Buscar los proyectos finalisados
exports.searchFinishedProjectsSC = async (req, res) => {

    /*extraer dato del grupo con proyectos*/
    let { municipio, parroquia, comunidad, fechaDesde, fechaAsta } = req.query;

    let theQuery0 = "SELECT P.id, P.titulo, P.estatus, P.fecha_fin, G.id AS id_grupo, E.nombre, E.apellido, E.cedula FROM proyecto_sc AS P LEFT JOIN grupos_sc AS G ON P.id_grupos_sc = G.id LEFT JOIN estudiantes_grupos_sc AS E ON G.id = E.id_grupos_sc WHERE P.estatus = $1 ";
    let theQuery1 = "SELECT P.id, P.titulo, P.estatus, P.fecha_fin, G.id AS id_grupo, E.nombre, E.apellido, E.cedula FROM municipios AS MU LEFT JOIN parroquias AS PA ON MU.id = PA.id_municipio LEFT JOIN comunidades AS CO ON PA.id = CO.id_parroquia LEFT JOIN consejos_comunales AS CC ON CO.id = CC.id_comunidad LEFT JOIN proyecto_sc AS P ON CC.id = P.id_consejo_comunal LEFT JOIN grupos_sc AS G ON P.id_grupos_sc = G.id LEFT JOIN estudiantes_grupos_sc AS E ON G.id = E.id_grupos_sc WHERE P.estatus = $1 ";

    let theArray = [];
    let theData = ["APROBADO"];
    let theData1 = ["CONVALIDACION APROBADA"];
    let ubicacion = false;

    if (!!municipio && municipio != 0 && municipio != "" && municipio != null && municipio != undefined) {
        theArray.push("AND MU.id = ");
        theData.push(municipio);
        theData1.push(municipio);
        ubicacion = true;
    }

    if (!!parroquia && parroquia != 0 && parroquia != "" && parroquia != null && parroquia != undefined) {
        theArray.push("AND PA.id = ");
        theData.push(parroquia);
        theData1.push(parroquia);
        ubicacion = true;
    }

    if (!!comunidad && comunidad != 0 && comunidad != "" && comunidad != null && comunidad != undefined) {
        theArray.push("AND CO.id = ");
        theData.push(comunidad);
        theData1.push(comunidad);
        ubicacion = true;
    }

    // if (!!metodologia && metodologia != 0 && metodologia != "" && metodologia != null && metodologia != undefined) {
    //     theArray.push("AND P.id_metodologia = ");
    //     theData.push(metodologia);
    //     theData1.push(metodologia);
    // }

    if (!!fechaDesde && fechaDesde != 0 && fechaDesde != "" && fechaDesde != null && fechaDesde != undefined) {
        theArray.push("AND P.fecha_fin >= ");
        theData.push(fechaDesde);
        theData1.push(fechaDesde);
    }

    if (!!fechaAsta && fechaAsta != 0 && fechaAsta != "" && fechaAsta != null && fechaAsta != undefined) {
        theArray.push("AND P.fecha_fin <= ");
        theData.push(fechaAsta);
        theData1.push(fechaAsta);
    }

    // if (!!trayecto && trayecto != 0 && trayecto != "" && trayecto != null && trayecto != undefined) {
    //     theArray.push("AND G.trayecto = ");
    //     theData.push(trayecto);
    //     theData1.push(trayecto);
    // }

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
                        "estatus": e[lengthSizeStart1].estatus,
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
                            "estatus": e[lengthSizeStart1].estatus,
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

        // busco proyectos finalizados SC
        if (theArray.length >= 1) {

            Database.getData(theQuery, theData, async function (resdb1) {

                Database.getData(theQuery, theData1, async function (resdb2) {

                    let resdb = resdb1.concat(resdb2);

                    if (!!resdb && resdb.length >= 1) {

                        await function01(resdb);

                    } else {

                        res.json(resdb);
                    }

                });

            });

        } else {

            Database.getData("SELECT P.id, P.titulo, P.estatus, P.fecha_fin, G.id AS id_grupo, E.nombre, E.apellido, E.cedula FROM proyecto_sc AS P LEFT JOIN grupos_sc AS G ON P.id_grupos_sc = G.id LEFT JOIN estudiantes_grupos_sc AS E ON G.id = E.id_grupos_sc WHERE P.estatus = $1 ", ["APROBADO"], async function (resdb1) {

                Database.getData("SELECT P.id, P.titulo, P.estatus, P.fecha_fin, G.id AS id_grupo, E.nombre, E.apellido, E.cedula FROM proyecto_sc AS P LEFT JOIN grupos_sc AS G ON P.id_grupos_sc = G.id LEFT JOIN estudiantes_grupos_sc AS E ON G.id = E.id_grupos_sc WHERE P.estatus = $1 ", ["CONVALIDACION APROBADA"], async function (resdb2) {

                    let resdb = resdb1.concat(resdb2);

                    if (!!resdb && resdb.length >= 1) {

                        await function01(resdb);

                    } else {

                        res.json(resdb);
                    }

                });

            });

        }


    } catch (error) {
        console.log(error);
    }

}

// Buscando los datos de un proyecto de SC terminado GET
exports.completedProjectDataSC = async (req, res) => {

    // id del proyecto
    const { id } = req.query;

    try {

        // busco grupo y proyecto
        await Database.getData("SELECT P.id, P.titulo, P.estatus, P.id_tipo_proyecto, P.id_linea_investigacion, P.id_metodologia, P.id_tutor_comunidad, P.id_consejo_comunal, G.id AS id_grupo, P1.pnf FROM periodo AS P1 LEFT JOIN grupos_sc AS G ON G.id_periodo = P1.id LEFT JOIN proyecto_sc AS P ON G.id = P.id_grupos_sc WHERE P.id = $1", [id], async function (resdb) {
            // busco estudiantes del grupo
            await Database.getData("SELECT * FROM estudiantes_grupos_sc WHERE id_grupos_sc = $1", [resdb[0].id_grupo], async function (resdb1) {
                // busco docentes del grupo
                await Database.getData("SELECT * FROM docentes_grupos_sc WHERE id_grupos_sc = $1", [resdb[0].id_grupo], async function (resdb2) {
                    // busco la ubicacion donde se realizo el proyecto y su tutor comunitario
                    await Database.getData("SELECT TC.cedula AS cedula_tutor, TC.nombre AS nombre_tutor, TC.apellido AS apellido_tutor, M.nombre AS nombre_municipio, P.nombre AS nombre_parroquia, C.nombre AS nombre_comunidad, CC.nombre AS nombre_consejoComunal FROM municipios AS M LEFT JOIN parroquias AS P ON M.id = P.id_municipio LEFT JOIN comunidades AS C ON P.id = C.id_parroquia LEFT JOIN consejos_comunales AS CC ON C.id = CC.id_comunidad LEFT JOIN tutor_comunidad AS TC ON CC.id = TC.id_consejo_comunal WHERE CC.id = $1 AND TC.id = $2", [resdb[0].id_consejo_comunal, resdb[0].id_tutor_comunidad], async function (resdb3) {
                        // busco los datos de los archivos del proyecto
                        await Database.getData("SELECT * FROM archivos_sc WHERE id_proyecto_sc = $1 AND estado = $2", [id, true], async function (resdb4) {

                            res.json({
                                "datosProyectoGrupo": resdb[0],
                                "datosEstudiantes": resdb1,
                                "datosDocentes": resdb2,
                                "datosUbicacion_tutor": resdb3[0],
                                "datosArchivosProyecto": resdb4
                            })

                        });

                    });

                });

            });

        });

    } catch (error) {
        console.log(error);
    }

}