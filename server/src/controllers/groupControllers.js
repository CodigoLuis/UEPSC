const Database = globalDataBaseUEPSC;
const uuid = require('uuid');
const moment = require('moment');


// Crear grupo  POST
exports.createGroupST = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const today = moment().format(); // obtenemos la fecha actual

    let uniqueId = await uuid.v4(); // mi id aleatorio
    let uniqueId2 = await uuid.v4(); // mi id aleatorio
    let uniqueId3 = await uuid.v4(); // mi id aleatorio

    /*extraer los datos del grupo*/
    const { professor, students, trayecto, seccion, periodo, cod_per_academico, plan } = req.body;

    try {

        const functionInit = async () => {

            await Database.getData("SELECT * FROM grupos_st WHERE id = $1 ", [uniqueId], async function (resdb) {

                if (resdb && resdb.length >= 1) {

                    uniqueId = await uuid.v4(); 
                    functionInit();
                } else {

                    await Database.getData("INSERT INTO grupos_st(id, seccion, trayecto, pnf, estado, accion_fin, fecha_inicio, fecha_fin, periodo, cod_per_academico, plan, id_registrado_por) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)", [uniqueId, seccion, trayecto, req.usuario.pnf, true, null, today, null, periodo, cod_per_academico, plan, req.usuario.id], async function (resdb1) {

                        const functionInit1 = async () => {

                            await Database.getData("SELECT * FROM docentes_grupos_st WHERE id = $1 ", [uniqueId2], async function (resdb2) {

                                if (resdb2 && resdb2.length >= 1) {

                                    uniqueId2 = await uuid.v4();
                                    functionInit1();
                                } else {

                                    await Database.getData("INSERT INTO docentes_grupos_st(id, fecha_inicio, fecha_fin, id_grupos_st, nombre, apellido, cedula, telefono, correo, estado, cargo) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)", [uniqueId2, today, null, uniqueId, professor.name, professor.surname, professor.id, null, null, true, "DOCENTE DE AULA"], async function (resdb3) {

                                        let lengthSize = students.length;
                                        let lengthSizeStart = 0;

                                        const functionInit2 = async () => {

                                            await Database.getData("SELECT * FROM estudiantes_grupos_st WHERE id = $1 ", [uniqueId3], async function (resdb4) {

                                                if (resdb4 && resdb4.length >= 1) {

                                                    uniqueId3 = await uuid.v4();
                                                    functionInit2();
                                                } else {

                                                    lengthSize--;
                                                    students[lengthSizeStart].telefono == '' ? students[lengthSizeStart].telefono = null : null;

                                                    await Database.getData("INSERT INTO estudiantes_grupos_st(id, fecha_inicio, fecha_fin, id_grupos_st, nombre, apellido, cedula, estado, telefono, correo) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)", [uniqueId3, today, null, uniqueId, students[lengthSizeStart].nombre, students[lengthSizeStart].apellido, students[lengthSizeStart].cedula, true, students[lengthSizeStart].telefono, students[lengthSizeStart].correo], async function (resdb5) {

                                                        lengthSizeStart++;

                                                        if (lengthSize == 0 && !!resdb5) {

                                                            res.json({ "message": "Grupo creado con éxito" })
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

// Editar Grupo  POST
exports.editGroupST = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const today = moment().format(); // obtenemos la fecha actual

    let uniqueId = await uuid.v4(); // mi id aleatorio

    /*extraer los datos del grupo*/
    const { id, addStudents, deleteStudents, editStudents } = req.body;

    try {

        // Agrear estudiante
        const functionInitAdd = async () => {

            if (!!addStudents && addStudents.length >= 1) {

                let lengthSize = addStudents.length;
                let lengthSizeStart = 0;

                const functionInitAdd2 = async () => {

                    await Database.getData("SELECT * FROM estudiantes_grupos_st WHERE id = $1 ", [uniqueId], async function (resdb) {

                        if (resdb && resdb.length >= 1) {

                            uniqueId = await uuid.v4();
                            functionInitAdd2();
                        } else {

                            lengthSize--;

                            addStudents[lengthSizeStart].telefono == '' ? addStudents[lengthSizeStart].telefono = null : null;

                            await Database.getData("INSERT INTO estudiantes_grupos_st(id, fecha_inicio, fecha_fin, id_grupos_st, nombre, apellido, cedula, estado, telefono, correo) VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)", [uniqueId, today, null, id, addStudents[lengthSizeStart].nombre, addStudents[lengthSizeStart].apellido, addStudents[lengthSizeStart].cedula, true, addStudents[lengthSizeStart].telefono, addStudents[lengthSizeStart].correo], async function (resdb2) {

                                lengthSizeStart++;

                                if (lengthSize == 0 && !!resdb2) {

                                    // res.json({ "message": "Grupo creado con exito" })
                                    return true;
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
                return false;
            }
        }

        await functionInitAdd();

        // Editar Estudiante
        const functionInitEdit = async () => {

            if (!!editStudents && editStudents.length >= 1) {

                let lengthSize = editStudents.length;
                let lengthSizeStart = 0;

                const functionInitEdit2 = async () => {

                    lengthSize--;

                    editStudents[lengthSizeStart].telefono == '' ? editStudents[lengthSizeStart].telefono = null : null;

                    await Database.getData("UPDATE estudiantes_grupos_st SET telefono = $1, correo = $2 WHERE id_grupos_st = $3 AND cedula = $4", [editStudents[lengthSizeStart].telefono, editStudents[lengthSizeStart].correo, id, editStudents[lengthSizeStart].cedula], async function (resdb) {

                        lengthSizeStart++;

                        if (lengthSize == 0 && !!resdb) {

                            // res.json({ "message": "Grupo creado con éxito" })
                            return true;
                        }

                        if (lengthSize != 0 && !!resdb) {

                            functionInitEdit2();
                        }

                    });

                }

                await functionInitEdit2();


            }
        }

        await functionInitEdit();


        // Eliminar Estudiante
        const functionInitDelete = async () => {

            if (!!deleteStudents && deleteStudents.length >= 1) {

                let lengthSize = deleteStudents.length;
                let lengthSizeStart = 0;

                const functionInitDelete2 = async () => {

                    lengthSize--;

                    await Database.getData("UPDATE estudiantes_grupos_st SET estado = $1, fecha_fin = $2 WHERE id_grupos_st = $3 AND cedula = $4", [false, today, id, deleteStudents[lengthSizeStart].cedula], async function (resdb) {

                        lengthSizeStart++;

                        if (lengthSize == 0 && !!resdb) {

                            // res.json({ "message": "Grupo creado con éxito" })
                            return true;
                        }

                        if (lengthSize != 0 && !!resdb) {

                            functionInitDelete2();
                        }

                    });

                }

                await functionInitDelete2();


            }
        }

        await functionInitDelete();

        res.json({ "message": "Grupo editado con éxito" })


    } catch (error) {
        console.log(error);
    }

}

// Eliminar un Grupo  GET
exports.deleteGroupST = async (req, res) => {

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
        await Database.getData("UPDATE docentes_grupos_st SET estado = $1, fecha_fin = $2 WHERE id_grupos_st = $3", [false, today, id], async function (resdb1) {

            await Database.getData("UPDATE estudiantes_grupos_st SET estado = $1, fecha_fin = $2 WHERE id_grupos_st = $3", [false, today, id], async function (resdb3) {

                await Database.getData("UPDATE grupos_st SET estado = $1, fecha_fin = $2, accion_fin = $3 WHERE id = $4", [false, today, "ELIMINADO", id], async function (resdb4) {

                    res.json({ "message": "Grupo eliminado con éxito" })
                });

            });

        });



    } catch (error) {
        console.log(error);
    }

}

// Buscar un grupo sin proyecto GET
exports.findAGroupWithoutAProjectST = async (req, res) => {

    const { id } = req.query;

    if (!id) {
        res.status(400).json({ "message": `Dato erróneo` })
    }

    try {

        // busco grupos sin proyecto
        Database.getData("SELECT G.id, G.seccion, G.trayecto, G.periodo, G.cod_per_academico, G.plan, G.pnf, G.fecha_inicio, G.estado, E.nombre, E.apellido, E.cedula, E.telefono, E.correo, D.cedula AS cedula_docente, D.nombre AS nombre_docente, D.apellido AS apellido_docente FROM grupos_st AS G LEFT JOIN estudiantes_grupos_st AS E ON E.id_grupos_st = G.id RIGHT JOIN docentes_grupos_st AS D ON D.id_grupos_st = G.id WHERE G.estado = $1 AND E.estado = $2 AND D.estado = $3 AND D.cargo = $4 AND G.id = $5", [true, true, true, "DOCENTE DE AULA", id], async function (resdb) {

            if (!!resdb && resdb.length >= 1) {

                const arrayRes = {
                    "id": resdb[0].id,
                    "seccion": resdb[0].seccion,
                    "trayecto": resdb[0].trayecto,
                    "periodo": resdb[0].periodo,
                    "cod_per_academico": resdb[0].cod_per_academico,
                    "plan": resdb[0].plan,
                    "pnf": resdb[0].pnf,
                    "fecha_inicio": resdb[0].fecha_inicio,
                    "estado": resdb[0].estado,
                    "profesor": { "nombre": resdb[0].nombre_docente, "apellido": resdb[0].apellido_docente, "cedula": resdb[0].cedula_docente },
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

// Buscar grupos sin proyectos GET
exports.searchGroupsWithoutProjectsST = async (req, res) => {

    const { plan, periodo, trayecto, seccion } = req.query;

    try {

        if (!plan || !periodo || !trayecto || !seccion) {
            res.status(400).json({ "message": `Dato erróneo` })
        } else {

            // busco grupos sin proyecto
            Database.getData("SELECT G.id, G.seccion, G.trayecto, G.periodo, G.plan, G.pnf, G.fecha_inicio, G.estado, E.nombre, E.apellido, E.cedula, D.cedula AS cedula_docente, D.nombre AS nombre_docente, D.apellido AS apellido_docente FROM grupos_st AS G LEFT JOIN estudiantes_grupos_st AS E ON E.id_grupos_st = G.id RIGHT JOIN docentes_grupos_st AS D ON D.id_grupos_st = G.id WHERE G.estado = $1 AND E.estado = $2 AND D.estado = $3 AND D.cargo = $4 AND G.plan = $5 AND G.periodo = $6 AND G.trayecto = $7 AND G.seccion = $8 AND not exists (select * from proyecto_st as P where G.id = P.id_grupos_st )", [true, true, true, "DOCENTE DE AULA", plan, periodo, trayecto, seccion], async function (resdb) {

                if (!!resdb && resdb.length >= 1) {

                    let arrayRes = [];
                    let arrayId = [];
                    let start = 0;

                    for (const iterator of resdb) {

                        if (start === 0) {

                            start = 1;
                            arrayId.push({
                                "id": iterator.id,
                                "seccion": iterator.seccion,
                                "trayecto": iterator.trayecto,
                                "periodo": iterator.periodo,
                                "plan": iterator.plan,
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
                                    "seccion": iterator.seccion,
                                    "trayecto": iterator.trayecto,
                                    "periodo": iterator.periodo,
                                    "plan": iterator.plan,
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
                            "seccion": iterator.seccion,
                            "trayecto": iterator.trayecto,
                            "periodo": iterator.periodo,
                            "plan": iterator.plan,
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

        }

    } catch (error) {
        console.log(error);
    }

}

// Buscar los periodos, trayectos y secciones GET
exports.searchPeriodsRoutesAndSectionsST = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const year = moment().format('YYYY');
    const y = year - 1;
    const thisYear = moment(y, 'YYYY').format();

    try {

        // busca los plan, periodo, trayecto, seccion y grupos .... los saco de la tabla grupos_st
        Database.getData("SELECT plan, periodo, trayecto, seccion FROM grupos_st AS G WHERE estado = $1 AND pnf = $2 AND fecha_inicio > $3", [true, req.usuario.pnf, thisYear], async function (resdb) {

            if (!!resdb && resdb.length >= 1) {

                let arrayId = [];
                let start = 0;
                let start2 = 0;
                let start3 = 0;
                let start4 = 0;

                // iterando la respuesta de la bd
                for (const iterator of resdb) {

                    if (start === 0) {

                        start = 1;
                        arrayId.push({
                            "plan": iterator.plan,
                            "id": iterator.plan,
                            "option": iterator.plan,
                            "periodos": [],
                        })

                    } else {

                        let mark = true;
                        let item = await arrayId;
                        for (const iterator2 of item) {

                            if (iterator.plan == iterator2.plan) {
                                mark = false;
                            }

                        }

                        if (mark === true) {

                            arrayId.push({
                                "plan": iterator.plan,
                                "id": iterator.plan,
                                "option": iterator.plan,
                                "periodos": [],
                            })
                        }

                    }


                }

                // plan
                for (const iterator of arrayId) {

                    // iterando la respuesta de la bd
                    for (const iterator2 of resdb) {

                        if (iterator.plan == iterator2.plan) {

                            if (start2 === 0) {

                                start2 = 1;
                                iterator.periodos.push({
                                    "periodo": iterator2.periodo,
                                    "id": iterator2.periodo,
                                    "option": iterator2.periodo,
                                    "trayectos": [],
                                })

                            } else {

                                let mark = true;

                                for (const iterator3 of iterator.periodos) {

                                    if (iterator2.periodo == iterator3.periodo) {
                                        mark = false;
                                    }

                                }

                                if (mark === true) {

                                    iterator.periodos.push({
                                        "periodo": iterator2.periodo,
                                        "id": iterator2.periodo,
                                        "option": iterator2.periodo,
                                        "trayectos": [],
                                    })
                                }

                            }

                        }

                    }

                }

                // plan
                for (const iterator of arrayId) {

                    // periodo
                    for (const iterator2 of iterator.periodos) {

                        // iterando la respuesta de la bd
                        for (const iterator3 of resdb) {

                            if (iterator.plan == iterator3.plan && iterator2.periodo == iterator3.periodo) {

                                if (start3 === 0) {

                                    start3 = 1;
                                    iterator2.trayectos.push({
                                        "trayecto": iterator3.trayecto,
                                        "id": iterator3.trayecto,
                                        "option": iterator3.trayecto,
                                        "secciones": [],
                                    })

                                } else {

                                    let mark = true;

                                    for (const iterator4 of iterator2.trayectos) {

                                        if (iterator4.trayecto == iterator3.trayecto) {
                                            mark = false;
                                        }

                                    }

                                    if (mark === true) {

                                        iterator2.trayectos.push({
                                            "trayecto": iterator3.trayecto,
                                            "id": iterator3.trayecto,
                                            "option": iterator3.trayecto,
                                            "secciones": [],
                                        })
                                    }

                                }

                            }

                        }

                    }

                }

                // plan
                for (const iterator of arrayId) {

                    // periodo
                    for (const iterator2 of iterator.periodos) {

                        // trayectos
                        for (const iterator3 of iterator2.trayectos) {

                            // iterando la respuesta de la bd
                            for (const iterator4 of resdb) {

                                if (iterator.plan == iterator4.plan && iterator2.periodo == iterator4.periodo && iterator4.trayecto == iterator3.trayecto) {

                                    if (start4 === 0) {

                                        start4 = 1;
                                        iterator3.secciones.push({
                                            "seccion": iterator4.seccion,
                                            "id": iterator4.seccion,
                                            "option": iterator4.seccion,
                                        })

                                    } else {

                                        let mark = true;

                                        for (const iterator5 of iterator3.secciones) {

                                            if (iterator5.seccion == iterator4.seccion) {
                                                mark = false;
                                            }

                                        }

                                        if (mark === true) {

                                            iterator3.secciones.push({
                                                "seccion": iterator4.seccion,
                                                "id": iterator4.seccion,
                                                "option": iterator4.seccion,
                                            })
                                        }

                                    }

                                }

                            }

                        }

                    }

                }

                res.json(arrayId)

            } else {
                // Una lista vacía es una respuesta válida, no un error 404.
                res.json([])
            }

        });


    } catch (error) {
        console.log(error);
    }

}

// Buscar los periodos, trayectos y secciones GET
exports.searchPeriodsRoutesAndSectionsOfTeacherST = async (req, res) => {

    moment.locale("es");
    moment().format("L"); // 16/02/2021
    const year = moment().format('YYYY');
    const y = year - 1;
    const thisYear = moment(y, 'YYYY').format();

    try {

        // busca los plan, periodo, trayecto, seccion y grupos .... los saco de la tabla grupos_st
        Database.getData("SELECT G.plan, G.periodo, G.trayecto, G.seccion FROM grupos_st AS G left join docentes_grupos_st AS D ON G.id = D.id_grupos_st WHERE G.estado = $1 AND G.pnf = $2 AND G.fecha_inicio > $3 AND D.cargo = $4 AND D.cedula = $5", [true, req.usuario.pnf, thisYear, "DOCENTE DE AULA",req.usuario.cedula], async function (resdb) {

            if (!!resdb && resdb.length >= 1) {

                let arrayId = [];
                let start = 0;
                let start2 = 0;
                let start3 = 0;
                let start4 = 0;

                // iterando la respuesta de la bd
                for (const iterator of resdb) {

                    if (start === 0) {

                        start = 1;
                        arrayId.push({
                            "plan": iterator.plan,
                            "id": iterator.plan,
                            "option": iterator.plan,
                            "periodos": [],
                        })

                    } else {

                        let mark = true;
                        let item = await arrayId;
                        for (const iterator2 of item) {

                            if (iterator.plan == iterator2.plan) {
                                mark = false;
                            }

                        }

                        if (mark === true) {

                            arrayId.push({
                                "plan": iterator.plan,
                                "id": iterator.plan,
                                "option": iterator.plan,
                                "periodos": [],
                            })
                        }

                    }


                }

                // plan
                for (const iterator of arrayId) {

                    // iterando la respuesta de la bd
                    for (const iterator2 of resdb) {

                        if (iterator.plan == iterator2.plan) {

                            if (start2 === 0) {

                                start2 = 1;
                                iterator.periodos.push({
                                    "periodo": iterator2.periodo,
                                    "id": iterator2.periodo,
                                    "option": iterator2.periodo,
                                    "trayectos": [],
                                })

                            } else {

                                let mark = true;

                                for (const iterator3 of iterator.periodos) {

                                    if (iterator2.periodo == iterator3.periodo) {
                                        mark = false;
                                    }

                                }

                                if (mark === true) {

                                    iterator.periodos.push({
                                        "periodo": iterator2.periodo,
                                        "id": iterator2.periodo,
                                        "option": iterator2.periodo,
                                        "trayectos": [],
                                    })
                                }

                            }

                        }

                    }

                }

                // plan
                for (const iterator of arrayId) {

                    // periodo
                    for (const iterator2 of iterator.periodos) {

                        // iterando la respuesta de la bd
                        for (const iterator3 of resdb) {

                            if (iterator.plan == iterator3.plan && iterator2.periodo == iterator3.periodo) {

                                if (start3 === 0) {

                                    start3 = 1;
                                    iterator2.trayectos.push({
                                        "trayecto": iterator3.trayecto,
                                        "id": iterator3.trayecto,
                                        "option": iterator3.trayecto,
                                        "secciones": [],
                                    })

                                } else {

                                    let mark = true;

                                    for (const iterator4 of iterator2.trayectos) {

                                        if (iterator4.trayecto == iterator3.trayecto) {
                                            mark = false;
                                        }

                                    }

                                    if (mark === true) {

                                        iterator2.trayectos.push({
                                            "trayecto": iterator3.trayecto,
                                            "id": iterator3.trayecto,
                                            "option": iterator3.trayecto,
                                            "secciones": [],
                                        })
                                    }

                                }

                            }

                        }

                    }

                }

                // plan
                for (const iterator of arrayId) {

                    // periodo
                    for (const iterator2 of iterator.periodos) {

                        // trayectos
                        for (const iterator3 of iterator2.trayectos) {

                            // iterando la respuesta de la bd
                            for (const iterator4 of resdb) {

                                if (iterator.plan == iterator4.plan && iterator2.periodo == iterator4.periodo && iterator4.trayecto == iterator3.trayecto) {

                                    if (start4 === 0) {

                                        start4 = 1;
                                        iterator3.secciones.push({
                                            "seccion": iterator4.seccion,
                                            "id": iterator4.seccion,
                                            "option": iterator4.seccion,
                                        })

                                    } else {

                                        let mark = true;

                                        for (const iterator5 of iterator3.secciones) {

                                            if (iterator5.seccion == iterator4.seccion) {
                                                mark = false;
                                            }

                                        }

                                        if (mark === true) {

                                            iterator3.secciones.push({
                                                "seccion": iterator4.seccion,
                                                "id": iterator4.seccion,
                                                "option": iterator4.seccion,
                                            })
                                        }

                                    }

                                }

                            }

                        }

                    }

                }

                res.json(arrayId)

            } else {
                // Una lista vacía es una respuesta válida, no un error 404.
                res.json([])
            }

        });


    } catch (error) {
        console.log(error);
    }

}

// Buscar grupos con proyectos GET
exports.searchGroupsWithProjectsST = async (req, res) => {

    const { plan, periodo, trayecto, seccion } = req.query;

    try {

        if (!plan || !periodo || !trayecto || !seccion) {
            res.status(400).json({ "message": `Dato erróneo` })
        } else {

            // busco grupos con proyecto
            Database.getData("SELECT G.id, G.seccion, G.trayecto, G.periodo, G.plan, G.pnf, G.fecha_inicio, G.estado, E.nombre, E.apellido, E.cedula, D.cedula AS cedula_docente, D.nombre AS nombre_docente, D.apellido AS apellido_docente, P.id AS id_proyecto, P.titulo AS titulo_proyecto FROM grupos_st AS G LEFT JOIN estudiantes_grupos_st AS E ON E.id_grupos_st = G.id RIGHT JOIN docentes_grupos_st AS D ON D.id_grupos_st = G.id RIGHT JOIN proyecto_st AS P ON P.id_grupos_st = G.id WHERE G.estado = $1 AND E.estado = $2 AND D.estado = $3 AND D.cargo = $4 AND G.plan = $5 AND G.periodo = $6 AND G.trayecto = $7 AND G.seccion = $8 AND P.estatus <> $9 AND P.estatus <> $10 AND P.estatus <> $11", [true, true, true, "DOCENTE DE AULA", plan, periodo, trayecto, seccion, "FINALIZADO", "CONVALIDACION", "APROBADO"], async function (resdb) {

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
                                "seccion": iterator.seccion,
                                "trayecto": iterator.trayecto,
                                "periodo": iterator.periodo,
                                "plan": iterator.plan,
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
                                    "seccion": iterator.seccion,
                                    "trayecto": iterator.trayecto,
                                    "periodo": iterator.periodo,
                                    "plan": iterator.plan,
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
                            "seccion": iterator.seccion,
                            "trayecto": iterator.trayecto,
                            "periodo": iterator.periodo,
                            "plan": iterator.plan,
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

        }

    } catch (error) {
        console.log(error);
    }

}