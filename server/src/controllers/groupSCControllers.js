const Database = globalDataBaseUEPSC;
const uuid = require('uuid');
const moment = require('moment');


// Crear grupo sc  POST
exports.createGroupSC = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const today = moment().format(); // obtenemos la fecha actual

    let uniqueId00 = await uuid.v4(); // mi id aleatorio
    let uniqueId = await uuid.v4(); // mi id aleatorio
    let uniqueId2 = await uuid.v4(); // mi id aleatorio

    /*extraer los datos del grupo*/
    const { students, periodo } = req.body;

    // El docente lo registro cuando registe la primera parte del proyecto ********
    try {

        const functionInit = async () => {

            await Database.getData("SELECT * FROM grupos_sc WHERE id = $1 ", [uniqueId], async function (resdb) {

                if (resdb && resdb.length >= 1) {

                    uniqueId = await uuid.v4();
                    functionInit();
                } else {

                    await Database.getData("INSERT INTO grupos_sc(id, id_periodo, estado, accion_fin, fecha_inicio, fecha_fin, id_registrado_por) VALUES($1, $2, $3, $4, $5, $6, $7)", [uniqueId, uniqueId00, true, null, today, null, req.usuario.id], async function (resdb1) {

                        let lengthSize = students.length;
                        let lengthSizeStart = 0;

                        const functionInit1 = async () => {

                            await Database.getData("SELECT * FROM estudiantes_grupos_sc WHERE id = $1 ", [uniqueId2], async function (resdb2) {

                                if (resdb2 && resdb2.length >= 1) {

                                    uniqueId2 = await uuid.v4();
                                    functionInit1();
                                } else {
                                    lengthSize--;

                                    if (students[lengthSizeStart].cedula == null || students[lengthSizeStart].cedula == "" || !students[lengthSizeStart].cedula) {


                                        lengthSizeStart++;

                                        if (lengthSize == 0) {

                                            res.json({ "message": "Grupo creado con exito" })
                                        }

                                        if (lengthSize != 0) {

                                            functionInit1();
                                        }


                                    } else {

                                        await Database.getData("INSERT INTO estudiantes_grupos_sc(id, fecha_inicio, fecha_fin, id_grupos_sc, nombre, apellido, cedula, telefono, correo, sexo, estado) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)", [uniqueId2, today, null, uniqueId, students[lengthSizeStart].nombre, students[lengthSizeStart].apellido, students[lengthSizeStart].cedula, students[lengthSizeStart].telefono, students[lengthSizeStart].correo, students[lengthSizeStart].sexo, true], async function (resdb3) {

                                            lengthSizeStart++;

                                            if (lengthSize == 0 && !!resdb3) {

                                                res.json({ "message": "Grupo creado con éxito" })
                                            }

                                            if (lengthSize != 0 && !!resdb3) {

                                                functionInit1();
                                            }

                                        });

                                    }

                                }

                            });

                        }

                        functionInit1();

                    });
                }

            });
        }

        // ----------------------------------------------------------------------------------------------------------
        // ----------------------------------------------------------------------------------------------------------

        const functionInit00 = async () => {

            // si el periodo ya existe 
            if (periodo.id != null && periodo.id != "" && periodo.id != undefined) {

                uniqueId00 = periodo.id;

                functionInit();

            } else {
                // si periodo no existe
                await Database.getData("SELECT * FROM periodo WHERE nombre = $1 ", [periodo.nombre], async function (resdb00) {

                    if (resdb00 && resdb00.length >= 1) {

                        return res.status(400).json({ "message": "El nombre del periodo ya esta en uso" });

                    } else {

                        await Database.getData("SELECT * FROM periodo WHERE id = $1 ", [uniqueId00], async function (resdb001) {

                            if (resdb001 && resdb001.length >= 1) {

                                uniqueId00 = await uuid.v4();
                                functionInit00();

                            } else {

                                await Database.getData("INSERT INTO periodo(id, pnf, nombre, fecha) VALUES($1, $2, $3, $4)", [uniqueId00, req.usuario.pnf, periodo.nombre, today], async function (resdb002) {

                                    functionInit();

                                });

                            }

                        });

                    }

                });

            }

        }

        functionInit00();

    } catch (error) {
        console.log(error);
    }

}

// Editar Grupo SC POST
exports.editGroupSC = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const today = moment().format(); // obtenemos la fecha actual

    let uniqueId00 = await uuid.v4(); // mi id aleatorio no editar en otra funcion que no sea functionInitPeriodo 
    let uniqueId = await uuid.v4(); // mi id aleatorio 

    /*extraer los datos del grupo*/
    const { id, addStudents, deleteStudents, editStudents, periodo } = req.body;

    try {

        // Agrear estudiante
        const functionInitAdd = async () => {

            if (!!addStudents && addStudents.length >= 1) {

                let lengthSize = addStudents.length;
                let lengthSizeStart = 0;

                const functionInitAdd2 = async () => {

                    await Database.getData("SELECT * FROM estudiantes_grupos_sc WHERE id = $1 ", [uniqueId], async function (resdb) {

                        if (resdb && resdb.length >= 1) {

                            uniqueId = await uuid.v4();
                            functionInitAdd2();
                        } else {

                            lengthSize--;

                            await Database.getData("INSERT INTO estudiantes_grupos_sc(id, fecha_inicio, fecha_fin, id_grupos_sc, nombre, apellido, cedula, estado, telefono, sexo, correo) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)", [uniqueId, today, null, id, addStudents[lengthSizeStart].nombre, addStudents[lengthSizeStart].apellido, addStudents[lengthSizeStart].cedula, true, addStudents[lengthSizeStart].telefono, addStudents[lengthSizeStart].sexo, addStudents[lengthSizeStart].correo], async function (resdb2) {

                                lengthSizeStart++;

                                if (lengthSize == 0 && !!resdb2) {

                                    functionInitEdit();
                                }

                                if (lengthSize != 0 && !!resdb2) {

                                    uniqueId = await uuid.v4();
                                    functionInitAdd2();
                                }

                            });

                        }

                    });

                }

                await functionInitAdd2();

            } else {

                functionInitEdit();
            }

        }

        // Editar Estudiante
        const functionInitEdit = async () => {

            if (!!editStudents && editStudents.length >= 1) {

                let lengthSize = editStudents.length;
                let lengthSizeStart = 0;

                const functionInitEdit2 = async () => {

                    lengthSize--;

                    await Database.getData("UPDATE estudiantes_grupos_sc SET telefono = $1, correo = $2 WHERE id_grupos_sc = $3 AND cedula = $4", [editStudents[lengthSizeStart].telefono, editStudents[lengthSizeStart].correo, id, editStudents[lengthSizeStart].cedula], async function (resdb) {

                        lengthSizeStart++;

                        if (lengthSize == 0 && !!resdb) {

                            functionInitDelete();
                        }

                        if (lengthSize != 0 && !!resdb) {

                            functionInitEdit2();
                        }

                    });

                }

                await functionInitEdit2();


            } else {

                functionInitDelete();
            }

        }

        // Eliminar Estudiante
        const functionInitDelete = async () => {

            if (!!deleteStudents && deleteStudents.length >= 1) {

                let lengthSize = deleteStudents.length;
                let lengthSizeStart = 0;

                const functionInitDelete2 = async () => {

                    lengthSize--;

                    await Database.getData("UPDATE estudiantes_grupos_sc SET estado = $1, fecha_fin = $2 WHERE id_grupos_sc = $3 AND cedula = $4", [false, today, id, deleteStudents[lengthSizeStart].cedula], async function (resdb) {

                        lengthSizeStart++;

                        if (lengthSize == 0 && !!resdb) {

                            functionInitGrupo();
                        }

                        if (lengthSize != 0 && !!resdb) {

                            functionInitDelete2();
                        }

                    });

                }

                await functionInitDelete2();


            } else {
                functionInitGrupo();
            }

        }

        // edito el periodo del grupo
        const functionInitGrupo = async () => {

            await Database.getData("UPDATE grupos_sc SET id_periodo = $1 WHERE id = $2", [uniqueId00, id], async function (resdb) {

                res.json({ "message": "Grupo editado con exito" })
            });

        }

        // edito o creo un periodo
        const functionInitPeriodo = async () => {

            // si el periodo ya existe 
            if (periodo.id != null && periodo.id != "" && periodo.id != undefined) {

                uniqueId00 = periodo.id;

                functionInitAdd();

            } else {

                // si periodo no existe
                await Database.getData("SELECT * FROM periodo WHERE nombre = $1 ", [periodo.nombre], async function (resdb00) {

                    if (resdb00 && resdb00.length >= 1) {

                        return res.status(400).json({ "message": "El nombre del periodo ya esta en uso" });

                    } else {

                        await Database.getData("SELECT * FROM periodo WHERE id = $1 ", [uniqueId00], async function (resdb001) {

                            if (resdb001 && resdb001.length >= 1) {

                                uniqueId00 = await uuid.v4();
                                functionInitPeriodo();

                            } else {

                                await Database.getData("INSERT INTO periodo(id, pnf, nombre, fecha) VALUES($1, $2, $3, $4)", [uniqueId00, req.usuario.pnf, periodo.nombre, today], async function (resdb002) {

                                    functionInitAdd();

                                });

                            }

                        });

                    }

                });

            }

        }


        await functionInitPeriodo();

    } catch (error) {

        console.log(error);
    }

}

// Eliminar un Grupo SC GET
exports.deleteGroupSC = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const today = moment().format(); // obtenemos la fecha actual

    /*extraer los datos del grupo*/
    const { id } = req.query;

    if (!id) {
        res.status(400).json({ "message": `Dato erróneo` })
    }

    try {

        // Eliminar un grupo
        await Database.getData("UPDATE estudiantes_grupos_sc SET estado = $1, fecha_fin = $2 WHERE id_grupos_sc = $3", [false, today, id], async function (resdb) {

            await Database.getData("UPDATE grupos_sc SET estado = $1, fecha_fin = $2, accion_fin = $3 WHERE id = $4", [false, today, "ELIMINADO", id], async function (resdb1) {

                res.json({ "message": "Grupo eliminado con éxito" })
            });

        });

    } catch (error) {
        console.log(error);
    }

}

// Buscar un grupo sc sin proyecto GET
exports.findAGroupWithoutAProjectSC = async (req, res) => {

    const { id } = req.query;

    if (!id) {
        res.status(400).json({ "message": `Dato erróneo` })
    }

    try {

        // busco grupos sin proyecto
        Database.getData("SELECT G.id, P1.id AS id_periodo, E.nombre, E.apellido, E.cedula, E.telefono, E.correo FROM periodo AS P1 LEFT JOIN grupos_sc AS G ON G.id_periodo = P1.id LEFT JOIN estudiantes_grupos_sc AS E ON E.id_grupos_sc = G.id WHERE G.estado = $1 AND E.estado = $2 AND G.id = $3", [true, true, id], async function (resdb) {

            if (!!resdb && resdb.length >= 1) {

                const arrayRes = {
                    "id": resdb[0].id,
                    "id_periodo": resdb[0].id_periodo,
                    "estudiantes": []
                }

                for (const iterator of resdb) {

                    arrayRes.estudiantes.push({
                        "nombre": iterator.nombre,
                        "apellido": iterator.apellido,
                        "cedula": iterator.cedula,
                        "telefono": iterator.telefono,
                        "correo": iterator.correo
                    })

                }

                res.json(arrayRes)

            } else {

                res.json(resdb)
            }

        });


    } catch (error) {
        console.log(error);
    }

}

// Buscar grupos sc sin proyectos GET
exports.searchGroupsWithoutProjectsSC = async (req, res) => {

    // id del periodo
    const { id } = req.query;

    try {

        // busco grupos sc sin proyecto
        Database.getData("SELECT G.id, P1.pnf, G.fecha_inicio, G.estado, E.nombre, E.apellido, E.cedula FROM periodo AS P1 LEFT JOIN grupos_sc AS G ON G.id_periodo = P1.id LEFT JOIN estudiantes_grupos_sc AS E ON E.id_grupos_sc = G.id WHERE G.estado = $1 AND E.estado = $2 AND P1.pnf = $3 AND P1.id = $4 AND not exists (select * from proyecto_sc as P where G.id = P.id_grupos_sc )", [true, true, req.usuario.pnf, id], async function (resdb) {


            if (!!resdb && resdb.length >= 1) {

                let arrayRes = [];
                let arrayId = [];
                let start = 0;

                for (const iterator of resdb) {

                    if (start === 0) {

                        start = 1;
                        arrayId.push({
                            "id": iterator.id,
                            "pnf": iterator.pnf,
                            "fecha_inicio": iterator.fecha_inicio,
                            "estado": iterator.estado
                        })

                    } else {

                        let mark = true;

                        for (const iterator2 of arrayId) {

                            if (iterator.id == iterator2.id) {
                                mark = false;
                            }

                        }

                        if (mark === true) {

                            arrayId.push({
                                "id": iterator.id,
                                "pnf": iterator.pnf,
                                "fecha_inicio": iterator.fecha_inicio,
                                "estado": iterator.estado
                            })
                        }

                    }


                }

                for (const iterator of arrayId) {

                    const theArray = {
                        "id": iterator.id,
                        "pnf": iterator.pnf,
                        "fecha_inicio": iterator.fecha_inicio,
                        "estado": iterator.estado,
                        "estudiantes": []
                    }

                    for (const iterator2 of resdb) {

                        if (iterator.id == iterator2.id) {

                            theArray.estudiantes.push({
                                "nombre": iterator2.nombre,
                                "apellido": iterator2.apellido,
                                "cedula": iterator2.cedula
                            })
                        }

                    }

                    arrayRes.push(theArray)

                }

                res.json(arrayRes)

            } else {

                res.json(resdb)
            }

        });


    } catch (error) {
        console.log(error);
    }

}

// Buscar grupos con proyectos sc GET
exports.searchGroupsWithProjectsSC = async (req, res) => {

    // id del periodo
    const { id } = req.query;

    try {

        // busco grupos con proyecto sc
        Database.getData("SELECT G.id, P1.pnf, G.fecha_inicio, G.estado, E.nombre, E.apellido, E.cedula, D.cedula AS cedula_docente, D.nombre AS nombre_docente, D.apellido AS apellido_docente, P.id AS id_proyecto, P.titulo AS titulo_proyecto FROM periodo AS P1 LEFT JOIN grupos_sc AS G ON G.id_periodo = P1.id LEFT JOIN estudiantes_grupos_sc AS E ON E.id_grupos_sc = G.id RIGHT JOIN docentes_grupos_sc AS D ON D.id_grupos_sc = G.id RIGHT JOIN proyecto_sc AS P ON P.id_grupos_sc = G.id WHERE G.estado = $1 AND E.estado = $2 AND D.estado = $3 AND D.cargo = $4 AND P.estatus <> $5 AND P.estatus <> $6 AND P1.pnf = $7 AND P1.id = $8 AND P.estatus <> $9", [true, true, true, "TUTOR ACADEMICO", "FINALIZADO", "CONVALIDACION", req.usuario.pnf, id, "APROBADO"], async function (resdb) {

            if (!!resdb && resdb.length >= 1) {

                let arrayRes = [];
                let arrayId = [];
                let start = 0;

                for (const iterator of resdb) {

                    if (start === 0) {

                        start = 1;
                        arrayId.push({
                            "id": iterator.id,
                            "id_proyecto": iterator.id_proyecto,
                            "titulo_proyecto": iterator.titulo_proyecto,
                            "pnf": iterator.pnf,
                            "cedula_docente": iterator.cedula_docente,
                            "nombre_docente": iterator.nombre_docente,
                            "apellido_docente": iterator.apellido_docente,
                            "fecha_inicio": iterator.fecha_inicio,
                            "estado": iterator.estado
                        })

                    } else {

                        let mark = true;

                        for (const iterator2 of arrayId) {

                            if (iterator.id == iterator2.id) {
                                mark = false;
                            }

                        }

                        if (mark === true) {

                            arrayId.push({
                                "id": iterator.id,
                                "id_proyecto": iterator.id_proyecto,
                                "titulo_proyecto": iterator.titulo_proyecto,
                                "pnf": iterator.pnf,
                                "cedula_docente": iterator.cedula_docente,
                                "nombre_docente": iterator.nombre_docente,
                                "apellido_docente": iterator.apellido_docente,
                                "fecha_inicio": iterator.fecha_inicio,
                                "estado": iterator.estado
                            })
                        }

                    }


                }

                for (const iterator of arrayId) {

                    const theArray = {
                        "id": iterator.id,
                        "id_proyecto": iterator.id_proyecto,
                        "titulo_proyecto": iterator.titulo_proyecto,
                        "pnf": iterator.pnf,
                        "cedula_docente": iterator.cedula_docente,
                        "nombre_docente": iterator.nombre_docente,
                        "apellido_docente": iterator.apellido_docente,
                        "fecha_inicio": iterator.fecha_inicio,
                        "estado": iterator.estado,
                        "estudiantes": []
                    }

                    for (const iterator2 of resdb) {

                        if (iterator.id == iterator2.id) {

                            theArray.estudiantes.push({
                                "nombre": iterator2.nombre,
                                "apellido": iterator2.apellido,
                                "cedula": iterator2.cedula
                            })
                        }

                    }

                    arrayRes.push(theArray)

                }

                res.json(arrayRes)

            } else {

                res.json(resdb)
            }

        });



    } catch (error) {
        console.log(error);
    }

}

// Buscar los periodos GET
exports.searchPeriodsSC = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const year = moment().format('YYYY');
    const y = year - 1;
    const thisYear = moment(y, 'YYYY').format();

    try {

        // busca los periodo.... los saco de la tabla grupos_sc
        Database.getData("SELECT * FROM periodo WHERE pnf = $1 AND fecha > $2", [req.usuario.pnf, thisYear], async function (resdb) {

            if (!!resdb && resdb.length >= 1) {

                const array = [];

                for (const iterator of resdb) {

                    let item = {
                        "id": iterator.id,
                        "nombre": iterator.nombre,
                        "option": iterator.nombre,
                    }

                    array.push(item)
                }

                res.json(array)

            } else {
                res.json(resdb)
            }

        });


    } catch (error) {
        console.log(error);
    }

}

// Editar un periodo GET
exports.editPeriodsSC = async (req, res) => {

    const { nombre, id } = req.query;

    // console.log(req.query)

    try {

        if (!!nombre && !!id && nombre != null) {

            if (nombre.length >= 20) {

                res.status(400).json({ "message": `El nombre supera la longitud permitida` })

            } else {

                // edito el nombre de la periodo
                await Database.getData("UPDATE periodo SET nombre = $1 WHERE id = $2", [nombre, id], async function (resdb) {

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