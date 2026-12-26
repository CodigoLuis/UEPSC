const Database = globalDataBaseUEPSC;
const moment = require('moment');

// const fs = require("fs");
// const PDF = require("pdfkit-table");

const PDF = require('pdfkit-construct');
var xl = require('excel4node');

// EXCEL
exports.formato1ST = async (req, res) => {

    /*id periodo*/
    const { plan, periodo, trayecto, seccion } = req.query;


    if (!!seccion && seccion != null && seccion != "" && seccion != 0) {

        // busco grupo y proyecto
        await Database.getData("SELECT * FROM grupos_st WHERE estado = $1 AND pnf = $2 AND plan = $3 AND periodo = $4 AND trayecto = $5 AND seccion = $6", [true, req.usuario.pnf, plan, periodo, trayecto, seccion], async function (theGroups) {

            if (theGroups && theGroups.length >= 1) {

                await functionProyecto(theGroups);
            } else {

                return res.status(400).json({ "message": "No hay grupos registrado en la sección seleccionado" });
            }

        });

    } else {

        // busco grupo y proyecto
        await Database.getData("SELECT * FROM grupos_st WHERE estado = $1 AND pnf = $2 AND plan = $3 AND periodo = $4 AND trayecto = $5", [true, req.usuario.pnf, plan, periodo, trayecto], async function (theGroups) {

            if (theGroups && theGroups.length >= 1) {

                await functionProyecto(theGroups);

            } else {

                return res.status(400).json({ "message": "No hay grupos registrado en el trayecto seleccionado" });
            }

        });


    }


    const functionProyecto = async (theGroups) => {

        let lengthSize1 = theGroups.length;
        let lengthSizeStart1 = 0;

        const functionProyectoStart = async () => {

            await Database.getData("SELECT * FROM proyecto_st WHERE id_grupos_st = $1", [theGroups[lengthSizeStart1].id], async function (theProjects) {

                // Guardo los datos del proyecto
                theGroups[lengthSizeStart1].proyecto = theProjects[0];
                let id_the_avances = theProjects && theProjects.length >= 1 ? theProjects[0].id : "xnadax";

                await Database.getData("SELECT * FROM avances WHERE id_proyecto_st = $1 ORDER BY fecha DESC LIMIT 1", [id_the_avances], async function (theProgress) {

                    // Guardo los datos del proyecto
                    theGroups[lengthSizeStart1].avances = theProgress[0];
                    let id_the_tipo_proyecto = theProjects && theProjects.length >= 1 ? theProjects[0].id_tipo_proyecto : "xnadax";

                    await Database.getData("SELECT * FROM tipo_proyecto WHERE id = $1", [id_the_tipo_proyecto], async function (theTypeProjects) {

                        // Guardo tipo de proyecto
                        theGroups[lengthSizeStart1].tipoProyecto = theTypeProjects[0];
                        let id_the_linea_investigacion = theProjects && theProjects.length >= 1 ? theProjects[0].id_linea_investigacion : "xnadax";

                        await Database.getData("SELECT * FROM linea_investigacion WHERE id = $1", [id_the_linea_investigacion], async function (theResearchLine) {

                            // Guardo las linea de investigacion
                            theGroups[lengthSizeStart1].lineaInvestigacion = theResearchLine[0];

                            await Database.getData("SELECT * FROM estudiantes_grupos_st WHERE id_grupos_st = $1 AND estado = $2", [theGroups[lengthSizeStart1].id, true], async function (theStudents) {

                                // Guardo los datos de los estudiantes
                                theGroups[lengthSizeStart1].estudiantes = theStudents;

                                await Database.getData("SELECT * FROM docentes_grupos_st WHERE id_grupos_st = $1 AND estado = $2", [theGroups[lengthSizeStart1].id, true], async function (theTeachers) {

                                    // Guardo los datos de los estudiantes
                                    theGroups[lengthSizeStart1].docente = theTeachers;

                                    let id_the_tutor_comunidad = theProjects && theProjects.length >= 1 ? theProjects[0].id_tutor_comunidad : "xnadax";

                                    await Database.getData("SELECT * FROM tutor_comunidad WHERE id = $1", [id_the_tutor_comunidad], async function (theTutor) {

                                        // Guardo los datos del tutor
                                        theGroups[lengthSizeStart1].tutor = theTutor[0];

                                        let id_the_consejos_comunales = theProjects && theProjects.length >= 1 ? theProjects[0].id_consejo_comunal : "xnadax";

                                        await Database.getData("SELECT * FROM consejos_comunales WHERE id = $1", [id_the_consejos_comunales], async function (theCommunityCouncil) {

                                            // Guardo los datos del consejo comunal
                                            theGroups[lengthSizeStart1].consejoComunal = theCommunityCouncil[0];

                                            let id_the_comunidades = theCommunityCouncil && theCommunityCouncil.length >= 1 ? theCommunityCouncil[0].id_comunidad : "xnadax";

                                            await Database.getData("SELECT * FROM comunidades WHERE id = $1", [id_the_comunidades], async function (theCommunities) {

                                                // Guardo los datos de la comunidad
                                                theGroups[lengthSizeStart1].comunidad = theCommunities[0];

                                                let id_the_parroquias = theCommunities && theCommunities.length >= 1 ? theCommunities[0].id_parroquia : "xnadax";

                                                await Database.getData("SELECT * FROM parroquias WHERE id = $1", [id_the_parroquias], async function (theParishes) {

                                                    // Guardo los datos de la comunidad
                                                    theGroups[lengthSizeStart1].parroquia = theParishes[0];

                                                    let id_the_municipios = theParishes && theParishes.length >= 1 ? theParishes[0].id_municipio : "xnadax";

                                                    await Database.getData("SELECT * FROM municipios WHERE id = $1", [id_the_municipios], async function (theMunicipalities) {

                                                        // Guardo los datos de la comunidad
                                                        theGroups[lengthSizeStart1].municipio = theMunicipalities[0];

                                                        if (lengthSize1 <= 1) {
                                                            // res.json({ "theGroups": theGroups })

                                                            await functionSelection(theGroups);

                                                        } else {

                                                            lengthSize1--;
                                                            lengthSizeStart1++;
                                                            functionProyectoStart();
                                                        }

                                                    });

                                                });

                                            });

                                        });

                                    });

                                });

                            });

                        });

                    });

                });


            });

        }

        await functionProyectoStart();

    };

    const functionSelection = async (theGroups) => {

        let lengthSize1 = theGroups.length;
        let lengthSizeStart1 = 0;

        const theDataArray = [];

        const functionArray = () => {


            // si es el primer intento
            if (lengthSizeStart1 == 0) {

                let array00 = {
                    "plan": theGroups[lengthSizeStart1].plan,
                    "periodo": theGroups[lengthSizeStart1].periodo,
                    "trayecto": theGroups[lengthSizeStart1].trayecto,
                    "seccion": theGroups[lengthSizeStart1].seccion,
                    "pnf": theGroups[lengthSizeStart1].pnf,
                    "theGroups": [],
                }

                array00.theGroups.push(theGroups[lengthSizeStart1]);

                theDataArray.push(array00);

                if (lengthSize1 <= 1) {

                    // funcion que imprime el documento
                    functionExcel00(theDataArray);

                } else {

                    lengthSize1--;
                    lengthSizeStart1++;
                    functionArray();
                }

            } else {

                let lengthSize2 = theDataArray.length;
                let lengthSizeStart2 = 0;

                // reviso y agrego los grupos por seccion
                const functionArray01 = () => {

                    if (theDataArray[lengthSizeStart2].plan == theGroups[lengthSizeStart1].plan && theDataArray[lengthSizeStart2].periodo == theGroups[lengthSizeStart1].periodo && theDataArray[lengthSizeStart2].trayecto == theGroups[lengthSizeStart1].trayecto && theDataArray[lengthSizeStart2].seccion == theGroups[lengthSizeStart1].seccion) {

                        theDataArray[lengthSizeStart2].theGroups.push(theGroups[lengthSizeStart1]);

                    } else {

                        let array00 = {
                            "plan": theGroups[lengthSizeStart1].plan,
                            "periodo": theGroups[lengthSizeStart1].periodo,
                            "trayecto": theGroups[lengthSizeStart1].trayecto,
                            "seccion": theGroups[lengthSizeStart1].seccion,
                            "pnf": theGroups[lengthSizeStart1].pnf,
                            "theGroups": [],
                        }

                        array00.theGroups.push(theGroups[lengthSizeStart1]);

                        theDataArray.push(array00);

                    }

                    if (lengthSize2 <= 1) {

                        if (lengthSize1 <= 1) {

                            // funcion que imprime el documento
                            functionExcel00(theDataArray);

                        } else {

                            lengthSize1--;
                            lengthSizeStart1++;
                            functionArray();
                        }

                    } else {

                        lengthSize2--;
                        lengthSizeStart2++;
                        functionArray01();
                    }

                }

                functionArray01();

            }


        }

        functionArray()
    }

    // -------------------------------------------------------------------------
    const functionExcel00 = async (theDataArray) => {


        let excelLauncher = new xl.Workbook();

        let optionsDefault = {
            sheetFormat: {
                // 'defaultColWidth': Integer,
                'defaultRowHeight': 20,
            },
        };

        let lengthSizeData = theDataArray.length;
        let lengthSizeDataStart = 0;


        const functionExcelStart = async (theData00) => {


            // Add Worksheets to the workbook
            let ws = excelLauncher.addWorksheet(`Sección ${theData00.seccion}`, optionsDefault);
            // Ancho de las columnas
            ws.column(1).setWidth(3, 57);
            ws.column(2).setWidth(4, 86);
            ws.column(3).setWidth(14, 86);
            ws.column(4).setWidth(37);
            ws.column(5).setWidth(38, 43);
            ws.column(6).setWidth(18);
            ws.column(7).setWidth(25, 57);
            ws.column(8).setWidth(14, 14);
            ws.column(9).setWidth(20);
            ws.column(10).setWidth(16, 71);
            ws.column(11).setWidth(12, 57);
            ws.column(12).setWidth(10);
            ws.column(13).setWidth(10);
            ws.column(14).setWidth(10);
            ws.column(15).setWidth(10);
            // Alto de las filas
            ws.row(1).setHeight(47, 25);
            ws.row(2).setHeight(28, 5);
            ws.row(3).setHeight(27, 75);
            ws.row(4).setHeight(35, 25);
            ws.row(5).setHeight(37, 25);
            ws.row(6).setHeight(37, 25);
            ws.row(7).setHeight(20);
            ws.row(8).setHeight(20);
            ws.row(9).setHeight(30);
            ws.row(10).setHeight(20);
            ws.row(11).setHeight(27);
            ws.row(12).setHeight(25);
            ws.row(13).setHeight(25);
            ws.row(14).setHeight(25);
            ws.row(15).setHeight(25);
            ws.row(16).setHeight(25);
            ws.row(17).setHeight(25);
            ws.row(18).setHeight(25);
            ws.row(19).setHeight(25);
            ws.row(20).setHeight(25);
            ws.row(21).setHeight(25);
            ws.row(22).setHeight(21, 75);
            ws.row(23).setHeight(20);
            ws.row(24).setHeight(20);
            ws.row(25).setHeight(19, 5);
            // ws.row(26).setHeight(20);

            ws.addImage({
                path: 'public/logo1comision.png',
                type: 'picture',

                position: {
                    type: 'absoluteAnchor',
                    x: '0in',
                    y: '0in',
                }
            });

            ws.addImage({
                path: 'public/cintillos.png',
                type: 'picture',

                position: {
                    type: 'absoluteAnchor',
                    x: '3in',
                    y: '0in',
                }
            });

            // ws.addImage({
            //     path: 'public/logoUniversidadEnCasa01.png',
            //     type: 'picture',

            //     position: {
            //         type: 'absoluteAnchor',
            //         x: '15.43in',
            //         y: '0.95in',
            //     }
            // });

            ws.cell(3, 1, 3, 13, true)
                .string('UNIDAD EJE PROYECTO Y SERVICIO COMUNITARIO')
                .style({
                    font:
                    {
                        size: 16,
                        color: '#000000',
                        name: 'Arial',
                        bold: true,
                        // underline: true,
                        // italics: true,
                    },
                    alignment: {
                        // vertical: 'center',
                        horizontal: 'center'
                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#DAEEF3',
                    },
                    border: {
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        },
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        }
                    },
                });

            ws.cell(4, 1, 4, 13, true)
                .string('FORMATO EP-01. REGISTRO DE LOS PROYECTOS (EJE TRANSVERSAL PROYECTO)')
                .style({
                    font:
                    {
                        size: 16,
                        color: '#000000',
                        name: 'Arial',
                        bold: true,
                        // underline: true,
                        // italics: true,
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                });

            ws.cell(5, 1, 5, 10, true)
                .string(`Programa Nacional de Formación: ${theData00.pnf}`)
                .style({
                    font:
                    {
                        size: 12,
                        color: '#000000',
                        name: 'Arial',
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'left'
                    }
                });


            ws.cell(5, 11, 5, 13, true)
                .string('CODIGO MESA TECNICA')
                .style({
                    font:
                    {
                        size: 12,
                        color: '#000000',
                        name: 'Calibri',
                        bold: true,
                        // underline: true,
                        // italics: true,
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                    border: {
                        left: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }
                    },
                });


            ws.cell(6, 1, 6, 10, true)
                .string(`Respresentante(s) de la CPEPSC Responsable(s) de Gestión de Proyecto: ${req.usuario.apellido.toUpperCase()} ${req.usuario.nombre.toUpperCase()}`)
                .style({
                    font:
                    {
                        size: 12,
                        color: '#000000',
                        name: 'Arial',
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'left'
                    }
                });

            ws.cell(6, 11, 6, 13, true)
                .string('')
                .style({
                    font:
                    {
                        size: 12,
                        color: '#000000',
                        name: 'Arial',
                    },
                    alignment: {
                        // vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        left: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        }
                    },
                });
            // -----------------------------------INICIO DE LA PRIMERA PARTE--------------------------------------------------------

            // ------------------------SECCIÓN----------------------------

            ws.cell(7, 1, 8, 2, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'SECCIÓN',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(1)'])
                .style({
                    // font:
                    // {
                    //     size: 10,
                    //     color: '#000000',
                    //     name: 'Calibri',
                    // },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'distributed'
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        }
                        //   ['none', 'thin', 'medium', 'dashed', 'dotted', 'medium', 
                        // 'double', 'hair', 'mediumDashed', 'dashDot', 'mediumDashDot', 
                        // 'dashDotDot', 'mediumDashDotDot', 'slantDashDot']

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ----------------------PERIODO------------------------------

            ws.cell(7, 3, 8, 3, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'PERIODO',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(2)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // -------------------------PNF---------------------------

            ws.cell(7, 4, 8, 4, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'PNF',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(3)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });


            // ----------------------TRAYECTO/TRIMESTRE O SEMESTRE------------------------------

            ws.cell(7, 5, 8, 5, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'TRAYECTO/TRIMESTRE O SEMESTRE',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(4)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // -------------------------DOCENTE DE AULA------1---------------------

            ws.cell(7, 6, 7, 13, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'DOCENTE DE AULA',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(5)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // -------------------------Nº C.I------------------2---------

            ws.cell(8, 6)
                .string('Nº C.I')
                .style({
                    font:
                    {
                        size: 9,
                        color: '#000000',
                        name: 'Calibri',
                        bold: true,
                        // underline: true,
                        // italics: true,
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        },

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // -------------------------APELLIDOS Y NOMBRES------------------2---------

            ws.cell(8, 7, 8, 9, true)
                .string('APELLIDOS Y NOMBRES')
                .style({
                    font:
                    {
                        size: 9,
                        color: '#000000',
                        name: 'Calibri',
                        bold: true,
                        // underline: true,
                        // italics: true,
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        },

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // -------------------------TELÉF. / CORREO------------------2---------

            ws.cell(8, 10, 8, 13, true)
                .string('TELÉF. / CORREO')
                .style({
                    font:
                    {
                        size: 9,
                        color: '#000000',
                        name: 'Calibri',
                        bold: true,
                        // underline: true,
                        // italics: true,
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        },

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ---------------------------------------FIN DE LA PRIMERA PARTE----------------------------------------------------

            // -------------------INICIO--------ROW PNF-------------------------------------------------------------------------------------

            ws.cell(9, 1, 9, 2, true)
                .string(`${theData00.seccion}`)
                .style({
                    font:
                    {
                        size: 11,
                        color: '#000000',
                        name: 'Calibri',
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(9, 3)
                .string(`${theData00.periodo}`)
                .style({
                    font:
                    {
                        size: 11,
                        color: '#000000',
                        name: 'Calibri',
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(9, 4)
                .string(`${theData00.pnf}`)
                .style({
                    font:
                    {
                        size: 11,
                        color: '#000000',
                        name: 'Calibri',
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(9, 5)
                .string(`TRAYECTO ${theData00.trayecto}`)
                .style({
                    font:
                    {
                        size: 11,
                        color: '#000000',
                        name: 'Calibri',
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }
                    }
                });

            await theData00.theGroups[0].docente.forEach(async (user, index) => {

                if (user.cargo == "DOCENTE DE AULA") {

                    ws.cell(9, 6) //${theData00.theGroups.docente}
                        .string(user.cedula)
                        .style({
                            font:
                            {
                                size: 11,
                                color: '#000000',
                                name: 'Calibri',
                            },
                            alignment: {
                                vertical: 'center',
                                horizontal: 'center'
                            },
                            border: {
                                top: {
                                    style: 'medium',
                                    color: '#000000'
                                },
                                right: {
                                    style: 'thin',
                                    color: '#000000'
                                },
                                bottom: {
                                    style: 'medium',
                                    color: '#000000'
                                }
                            }
                        });

                    ws.cell(9, 7, 9, 9, true)
                        .string(`${user.apellido.toUpperCase()} ${user.nombre.toUpperCase()}`)
                        .style({
                            font:
                            {
                                size: 11,
                                color: '#000000',
                                name: 'Calibri',
                            },
                            alignment: {
                                vertical: 'center',
                                horizontal: 'center'
                            },
                            border: {
                                top: {
                                    style: 'medium',
                                    color: '#000000'
                                },
                                right: {
                                    style: 'thin',
                                    color: '#000000'
                                },
                                bottom: {
                                    style: 'medium',
                                    color: '#000000'
                                }
                            }
                        });

                    ws.cell(9, 10, 9, 13, true)
                        .string(`${user.telefono != null ? user.telefono : ""} / ${user.correo != null ? user.correo : ""}`)
                        .style({
                            font:
                            {
                                size: 11,
                                color: '#000000',
                                name: 'Calibri',
                            },
                            alignment: {
                                vertical: 'center',
                                horizontal: 'center'
                            },
                            border: {
                                top: {
                                    style: 'medium',
                                    color: '#000000'
                                },
                                right: {
                                    style: 'medium',
                                    color: '#000000'
                                },
                                bottom: {
                                    style: 'medium',
                                    color: '#000000'
                                }
                            }
                        });


                }

            })




            // -------------------FIN--------ROW PNF-------------------------------------------------------------------------------------

            // ---------------------------------------INICIO DE LA SEGUNDA PARTE----------------------------------------------------
            // ---------------------------------------GRUPO (6)--------------------------------------------------

            ws.cell(10, 1, 11, 2, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'GRUPO',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(6)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'distributed',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // --------------------------------TUTOR ACADEMIC (7)----------------------------------------------------------

            ws.cell(10, 3, 10, 5, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'TUTOR ACADEMICO',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(7)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // --------------------------------Nº C.I-----------------------------------------------------------

            ws.cell(11, 3)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'Nº C.I',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // --------------------------------APELLIDOS Y NOMBRES-----------------------------------------------------------

            ws.cell(11, 4)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'APELLIDOS Y NOMBRES',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // --------------------------------TELÉF. / CORREO-----------------------------------------------------------

            ws.cell(11, 5)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'TELÉF. / CORREO',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ---------------------------------------TUTOR  COMUNITARIO (8)----------------------------------------------------

            ws.cell(10, 6, 10, 9, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'TUTOR  COMUNITARIO',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(8)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ---------------------------------------CONSEJO COMUNAL----------------------------------------------------

            ws.cell(11, 6)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'CONSEJO COMUNAL',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ---------------------------------------APELLIDOS Y NOMBRES----------------------------------------------------

            ws.cell(11, 7)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'APELLIDOS Y NOMBRES',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ---------------------------------------TELÉF. / CORREO----------------------------------------------------

            ws.cell(11, 8, 11, 9, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'TELÉF. / CORREO',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ---------------------------------------Línea de Investigación (9)----------------------------------------------------

            ws.cell(10, 10, 11, 11, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'Línea de Investigación',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(9)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ---------------------------------------TIPO DE PROYECTO (10)---------------------------------------------------

            ws.cell(10, 12, 11, 13, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'TIPO DE PROYECTO',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(10)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ----------------------------------------TUTOR------------Fin de la segunda parte ----TUTOR---------------------------

            // -------------------INICIO--------ROW tutor-------theData00.theGroups[0]------------------------------------------------------------------------------

            const users = [{}, {}, {}, {}, {}, {}, {}, {}, {}, {}];

            let theData00TheGroupsZise = theData00.theGroups.length;

            if (theData00TheGroupsZise < 10) {

                await users.forEach(async (user, index) => {

                    if (theData00TheGroupsZise >= 10) {

                    } else {

                        theData00TheGroupsZise++;
                        theData00.theGroups.push({ "nada": "nada" })
                    }

                })

            }

            let theRow00 = 12;
            let theRow0Num1 = 0;

            await theData00.theGroups.forEach(async (user, index) => {

                theRow0Num1++;
                let theRow0 = parseInt(theRow00) + parseInt(index);

                ws.cell(theRow0, 1, theRow0, 2, true)
                    .string(`${theRow0Num1}`)
                    .style({
                        font:
                        {
                            size: 14,
                            color: '#000000',
                            name: 'Arial',
                            bold: true,
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });
                // -----------------------------------------------------------------------------------------
                // theColum0 = 3; // -> 3

                if (!!user.docente && user.docente != undefined) {

                    await user.docente.forEach(async (user01, index) => {

                        if (user01.cargo == "TUTOR ACADEMICO") {


                            ws.cell(theRow0, 3)
                                .string(`${user01.cedula}`)
                                .style({
                                    font:
                                    {
                                        size: 11,
                                        color: '#000000',
                                        name: 'Arial',
                                    },
                                    alignment: {
                                        vertical: 'center',
                                        horizontal: 'center'
                                    },
                                    border: {
                                        top: {
                                            style: 'thin',
                                            color: '#000000'
                                        },
                                        right: {
                                            style: 'thin',
                                            color: '#000000'
                                        },
                                        bottom: {
                                            style: 'thin',
                                            color: '#000000'
                                        }
                                    }
                                });
                            // ------------------------------------------------------------------------------------
                            // theColum0++; // -> 4

                            ws.cell(theRow0, 4)
                                .string(`${user01.apellido} ${user01.nombre.toUpperCase()}`)
                                .style({
                                    font:
                                    {
                                        size: 9,
                                        color: '#000000',
                                        name: 'Arial',
                                    },
                                    alignment: {
                                        vertical: 'center',
                                        horizontal: 'center'
                                    },
                                    border: {
                                        top: {
                                            style: 'thin',
                                            color: '#000000'
                                        },
                                        right: {
                                            style: 'thin',
                                            color: '#000000'
                                        },
                                        bottom: {
                                            style: 'thin',
                                            color: '#000000'
                                        }
                                    }
                                });
                            // ---------------------------------------------------------------------------------------------

                            // theColum0++; // -> 5

                            ws.cell(theRow0, 5)
                                .string(`${user01.telefono} / ${user01.correo}`)
                                .style({
                                    font:
                                    {
                                        size: 11,
                                        color: '#000000',
                                        name: 'Arial',
                                    },
                                    alignment: {
                                        vertical: 'center',
                                        horizontal: 'center'
                                    },
                                    border: {
                                        top: {
                                            style: 'thin',
                                            color: '#000000'
                                        },
                                        right: {
                                            style: 'medium',
                                            color: '#000000'
                                        },
                                        bottom: {
                                            style: 'thin',
                                            color: '#000000'
                                        }
                                    }
                                });

                        }

                        if (user.docente.length == 1) {

                            ws.cell(theRow0, 3)
                                .string(``)
                                .style({
                                    font:
                                    {
                                        size: 11,
                                        color: '#000000',
                                        name: 'Arial',
                                    },
                                    alignment: {
                                        vertical: 'center',
                                        horizontal: 'center'
                                    },
                                    border: {
                                        top: {
                                            style: 'thin',
                                            color: '#000000'
                                        },
                                        right: {
                                            style: 'thin',
                                            color: '#000000'
                                        },
                                        bottom: {
                                            style: 'thin',
                                            color: '#000000'
                                        }
                                    }
                                });
                            // ------------------------------------------------------------------------------------
                            // theColum0++; // -> 4

                            ws.cell(theRow0, 4)
                                .string(``)
                                .style({
                                    font:
                                    {
                                        size: 9,
                                        color: '#000000',
                                        name: 'Arial',
                                    },
                                    alignment: {
                                        vertical: 'center',
                                        horizontal: 'center'
                                    },
                                    border: {
                                        top: {
                                            style: 'thin',
                                            color: '#000000'
                                        },
                                        right: {
                                            style: 'thin',
                                            color: '#000000'
                                        },
                                        bottom: {
                                            style: 'thin',
                                            color: '#000000'
                                        }
                                    }
                                });
                            // ---------------------------------------------------------------------------------------------

                            // theColum0++; // -> 5

                            ws.cell(theRow0, 5)
                                .string(``)
                                .style({
                                    font:
                                    {
                                        size: 11,
                                        color: '#000000',
                                        name: 'Arial',
                                    },
                                    alignment: {
                                        vertical: 'center',
                                        horizontal: 'center'
                                    },
                                    border: {
                                        top: {
                                            style: 'thin',
                                            color: '#000000'
                                        },
                                        right: {
                                            style: 'medium',
                                            color: '#000000'
                                        },
                                        bottom: {
                                            style: 'thin',
                                            color: '#000000'
                                        }
                                    }
                                });


                        }

                    })

                } else {

                    ws.cell(theRow0, 3)
                        .string(``)
                        .style({
                            font:
                            {
                                size: 11,
                                color: '#000000',
                                name: 'Arial',
                            },
                            alignment: {
                                vertical: 'center',
                                horizontal: 'center'
                            },
                            border: {
                                top: {
                                    style: 'thin',
                                    color: '#000000'
                                },
                                right: {
                                    style: 'thin',
                                    color: '#000000'
                                },
                                bottom: {
                                    style: 'thin',
                                    color: '#000000'
                                }
                            }
                        });
                    // ------------------------------------------------------------------------------------
                    // theColum0++; // -> 4

                    ws.cell(theRow0, 4)
                        .string(``)
                        .style({
                            font:
                            {
                                size: 9,
                                color: '#000000',
                                name: 'Arial',
                            },
                            alignment: {
                                vertical: 'center',
                                horizontal: 'center'
                            },
                            border: {
                                top: {
                                    style: 'thin',
                                    color: '#000000'
                                },
                                right: {
                                    style: 'thin',
                                    color: '#000000'
                                },
                                bottom: {
                                    style: 'thin',
                                    color: '#000000'
                                }
                            }
                        });
                    // ---------------------------------------------------------------------------------------------

                    // theColum0++; // -> 5

                    ws.cell(theRow0, 5)
                        .string(``)
                        .style({
                            font:
                            {
                                size: 11,
                                color: '#000000',
                                name: 'Arial',
                            },
                            alignment: {
                                vertical: 'center',
                                horizontal: 'center'
                            },
                            border: {
                                top: {
                                    style: 'thin',
                                    color: '#000000'
                                },
                                right: {
                                    style: 'medium',
                                    color: '#000000'
                                },
                                bottom: {
                                    style: 'thin',
                                    color: '#000000'
                                }
                            }
                        });





                }
                // ----------------------------------------------------

                // theColum0++; // -> 6

                ws.cell(theRow0, 6)
                    .string(`${!!user.consejoComunal ? user.consejoComunal.nombre : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });
                // -----------------------------------------------------------------------

                // theColum0++; // -> 7

                ws.cell(theRow0, 7)
                    .string(`${!!user.tutor ? user.tutor.apellido : ""} ${!!user.tutor ? user.tutor.nombre : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });
                // ------------------------------------------------------------------------

                // theColum0++; // -> 8
                // theColum0Part1 = parseInt(theColum0) + parseInt(1);

                ws.cell(theRow0, 8, theRow0, 9, true)
                    .string(`${!!user.tutor ? user.tutor.telefono : ""} ${!!user.tutor ? user.tutor.correo : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                // --------------------------------------------------------------------------------------------
                // theColum0 = 10; // -> 10
                // theColum0Part1 = parseInt(theColum0) + parseInt(1);

                ws.cell(theRow0, 10, theRow0, 11, true)
                    .string(`${!!user.lineaInvestigacion ? user.lineaInvestigacion.nombre : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });
                // ----------------------------------------------------------------------
                // theColum0 = 12; // -> 12
                // theColum0Part1 = parseInt(theColum0) + parseInt(1);

                ws.cell(theRow0, 12, theRow0, 13, true)
                    .string(`${!!user.tipoProyecto ? user.tipoProyecto.nombre : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });


            });

            // -------------------FIN--------ROW tutor-------------------------------------------------------------------------------------



            // ----------------------------------------------------inicio de la tercera parte -----DATOS DEL PROYECTO--------------------------

            ws.cell(22, 5, 22, 13, true)
                .string([{
                    color: '#000000',
                    size: 14,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'DATOS DEL PROYECTO',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        left: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    // fill: {
                    //     type: 'pattern',
                    //     patternType: 'solid',
                    //     fgColor: '#EBF1DE',
                    // },
                });

            // --------------------------------------GRUPO (6)-----------------------------------------------------------

            ws.cell(24, 1, 25, 2, true)
                .string([{
                    color: '#000000',
                    size: 11,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'GRUPO',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(6)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'distributed',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        // bottom: {
                        //     style: 'medium',
                        //     color: '#000000'
                        // }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ---------------------ESTUDIANTES (11)---------------------------------

            ws.cell(23, 3, 23, 4, true)
                .string([{
                    color: '#000000',
                    size: 12,
                    name: 'Calibri',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'ESTUDIANTES',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(11)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        left: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        // bottom: {
                        //     style: 'medium',
                        //     color: '#000000'
                        // }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ------------------------------Nº C.I-------------------------------------------------------------

            ws.cell(24, 3, 25, 3, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    // bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'Nº C.I'
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // -----------------------------APELLIDOS Y NOMBRES-------------------------------------------

            ws.cell(24, 4, 25, 4, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    // bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'APELLIDOS Y NOMBRES'
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });


            // ------------------------------------TÍTULO DEL PROYECTO (12)------------------------------------------------------

            ws.cell(23, 5, 25, 5, true)
                .string([{
                    color: '#000000',
                    size: 12,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'TÍTULO DEL PROYECTO',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(12)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        left: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        // bottom: {
                        //     style: 'medium',
                        //     color: '#000000'
                        // }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ------------------------------------COMUNIDAD ATENDIDA (13)---------------------------------------------------

            ws.cell(23, 6, 23, 8, true)
                .string([{
                    color: '#000000',
                    size: 12,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'COMUNIDAD ATENDIDA',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(13)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        left: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });


            // ----------------------------------NOMBRE--------------------------------------------------

            ws.cell(24, 6, 25, 6, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    // bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'NOMBRE'
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ---------------------------------PARROQUIA---------------------------------------------------

            ws.cell(24, 7, 25, 7, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    // bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'PARROQUIA'
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // -------------------------MUNICIPIO-----------------------------------------------------------

            ws.cell(24, 8, 25, 8, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    // bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'MUNICIPIO'
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });


            // ------------------PRODUCTO DEL PROYECTO (14)------------------------------

            ws.cell(23, 9, 25, 9, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'PRODUCTO DEL',
                    ' ',
                    'PROYECTO',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(14)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                        wrapText: true,
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        left: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });


            // -------------------STATUS (15)-----------------------------

            ws.cell(23, 10, 23, 10, true)
                .string([{
                    color: '#000000',
                    size: 12,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'STATUS',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(15)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        left: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // -------------------'1. EJECUCIÓN', '2. REVISIÓN', '3. APROBADO'-----------------------------

            ws.cell(24, 10, 25, 10, true)
                .string([{
                    color: '#000000',
                    size: 8,
                    name: 'Arial',
                    // bold: true,
                    // underline: true,
                    // italics: true,
                },
                    '1.EJECUCIÓN',
                    ' ',
                    ' ',
                    '2.REVISIÓN',
                    ' ',
                    ' ',
                    '3.APROBADO'])
                .style({
                    alignment: {
                        vertical: 'distributed',
                        horizontal: 'left',
                        wrapText: true,
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        left: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ------------------------------------------NÚM.BENEFIC.(16)----------------------------
            ws.cell(23, 11, 25, 11, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'NÚM.',
                    ' ',
                    'BENEFIC.',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(16)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                        wrapText: true,
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        left: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            // ----------------------FECHAS DE: (17)--------------------------

            ws.cell(23, 12, 23, 13, true)
                .string([{
                    color: '#000000',
                    size: 12,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'FECHAS DE:',
                    ' ',
                {
                    color: '#FF0000',
                    size: 8,
                    name: 'Arial',
                    bold: false,
                },
                    '(17)'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        left: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });


            // ----------------------INICIO------------------------------

            ws.cell(24, 12, 25, 12, true)
                .string([{
                    color: '#000000',
                    size: 8,
                    name: 'Arial',
                    // bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'INICIO',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        left: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });

            //    ---------------------FIN----------------------------

            ws.cell(24, 13, 25, 13, true)
                .string([{
                    color: '#000000',
                    size: 8,
                    name: 'Arial',
                    // bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'FIN',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        left: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#EBF1DE',
                    },
                });


            // --------------------------------fin de la tercera parte ----------DATOS DEL PROYECTO----------------------------------------------------------

            // -----theData00.theGroups------------------------------GRUPO-------INICIO ROW ------------------------------------


            let theRow0011 = 26;
            let theRow0012 = 27;
            let theRow0013 = 28;
            let theRow0014 = 29;
            let theRow0015 = 30;
            // let theColum0 = 1;
            let theRow0Num01 = 0;

            await theData00.theGroups.forEach(async (user02, index) => {

                if (theRow0Num01 != 0) {

                    theRow0011 = parseInt(theRow0011) + parseInt(5);
                    theRow0012 = parseInt(theRow0012) + parseInt(5);
                    theRow0013 = parseInt(theRow0013) + parseInt(5);
                    theRow0014 = parseInt(theRow0014) + parseInt(5);
                    theRow0015 = parseInt(theRow0015) + parseInt(5);
                }

                theRow0Num01++;

                ws.cell(theRow0011, 1, theRow0015, 1, true)
                    .string(`${theRow0Num01}`)
                    .style({
                        font:
                        {
                            size: 14,
                            color: '#000000',
                            name: 'Arial',
                            bold: true,
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -----------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 2)
                    .string('1')
                    .style({
                        font:
                        {
                            size: 10,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0012, 2)
                    .string('2')
                    .style({
                        font:
                        {
                            size: 10,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0013, 2)
                    .string('3')
                    .style({
                        font:
                        {
                            size: 10,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0014, 2)
                    .string('4')
                    .style({
                        font:
                        {
                            size: 10,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0015, 2)
                    .string('5')
                    .style({
                        font:
                        {
                            size: 10,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // ---------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 3)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[0] ? user02.estudiantes[0].cedula : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0012, 3)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[1] ? user02.estudiantes[1].cedula : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0013, 3)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[2] ? user02.estudiantes[2].cedula : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0014, 3)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[3] ? user02.estudiantes[3].cedula : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0015, 3)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[4] ? user02.estudiantes[4].cedula : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -----------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 4)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[0] ? user02.estudiantes[0].apellido.toUpperCase() : ""} ${!!user02.estudiantes && !!user02.estudiantes[0] ? user02.estudiantes[0].nombre.toUpperCase() : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0012, 4)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[1] ? user02.estudiantes[1].apellido.toUpperCase() : ""} ${!!user02.estudiantes && !!user02.estudiantes[1] ? user02.estudiantes[1].nombre.toUpperCase() : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0013, 4)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[2] ? user02.estudiantes[2].apellido.toUpperCase() : ""} ${!!user02.estudiantes && !!user02.estudiantes[2] ? user02.estudiantes[2].nombre.toUpperCase() : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0014, 4)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[3] ? user02.estudiantes[3].apellido.toUpperCase() : ""} ${!!user02.estudiantes && !!user02.estudiantes[3] ? user02.estudiantes[3].nombre.toUpperCase() : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0015, 4)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[4] ? user02.estudiantes[4].apellido.toUpperCase() : ""} ${!!user02.estudiantes && !!user02.estudiantes[4] ? user02.estudiantes[4].nombre.toUpperCase() : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -------------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 5, theRow0015, 5, true)
                    .string(`${!!user02.proyecto ? user02.proyecto.titulo.toUpperCase() : ""}`)
                    .style({
                        font:
                        {
                            size: 7,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center',
                            wrapText: true,
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -----------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 6, theRow0015, 6, true)
                    .string(`${!!user02.comunidad ? user02.comunidad.nombre : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center',
                            wrapText: true,
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0011, 7, theRow0015, 7, true)
                    .string(`${!!user02.parroquia ? user02.parroquia.nombre : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center',
                            wrapText: true,
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0011, 8, theRow0015, 8, true)
                    .string(`${!!user02.municipio ? user02.municipio.nombre : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center',
                            wrapText: true,
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -----------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 9, theRow0015, 9, true)
                    .string(`${!!user02.proyecto && user02.proyecto.producto != null ? user02.proyecto.producto : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -----------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 10, theRow0015, 10, true)
                    .string(`${!!user02.proyecto ? user02.proyecto.estatus == "FINALIZADO" ? "APROBADO" : user02.proyecto.estatus : ""}`)
                    .style({
                        font:
                        {
                            size: 10,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -----------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 11, theRow0015, 11, true)
                    .string(`${!!user02.proyecto && user02.proyecto.n_beneficiarios != null ? user02.proyecto.n_beneficiarios : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -----------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 12, theRow0015, 12, true)
                    .string(`${!!user02.proyecto && user02.proyecto.fecha_inicio != null ? moment(user02.proyecto.fecha_inicio).format("YYYY-MM-DD") : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0011, 13, theRow0015, 13, true)
                    .string(`${!!user02.proyecto && user02.proyecto.fecha_fin != null ? moment(user02.proyecto.fecha_fin).format("YYYY-MM-DD") : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

            });

            // ----------------------------------------------------------GRUPO----------FIN ROW ------------------------------------


            if (lengthSizeData <= 1) {

                // este es el fin.... imprimo
                excelLauncher.write('excel.xlsx', res);

            } else {

                lengthSizeData--;
                lengthSizeDataStart++;
                functionExcelStart(theDataArray[lengthSizeDataStart])
            }


        };

        functionExcelStart(theDataArray[lengthSizeDataStart]);

    };

}

// ----------------------------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------------------
// ----------------------------------------------|------------------------------------------------------------------
// -------------------------------|---------------------------------------------------------------------------------
// ----------------------|------------------------------------------------------------------------------------------
// ----------------------|----------------|-----------------|--------------------------------------------------------
// ----------------------|------------------|------------------------------------------------------------------------
// ----------------------|------------------------------------------------------------------------------------------
// ----------------------------------------||------------------------------------------------------------------------
// -------------------------------------------------------------||||---------------------------------------------------
// ---------------------------------------||-------------------------------------------------------------------------
// ----------------------||-------|----------------|||-------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------------------
// ----------------------------------------------------------|||------------------------------------------------------
// ----------------------------------------------------------------------------------------------------------------
// -----------------------------------------------||-----------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------------------

// PDF
exports.formato2ST = async (req, res) => {

    /*id periodo*/
    const { plan, periodo, trayecto, seccion } = req.query;


    if (!!seccion && seccion != null && seccion != "" && seccion != 0) {

        // busco grupo y proyecto
        await Database.getData("SELECT G.* FROM grupos_st AS G LEFT JOIN proyecto_st AS P ON P.id_grupos_st = G.id LEFT JOIN avances AS A ON A.id_proyecto_st = P.id WHERE G.estado = $1 AND G.pnf = $2 AND G.plan = $3 AND G.periodo = $4 AND G.trayecto = $5 AND G.seccion = $6 AND exists (select * from avances AS A0 where P.id = A0.id_proyecto_st)", [true, req.usuario.pnf, plan, periodo, trayecto, seccion], async function (theGroups) {

            if (theGroups && theGroups.length >= 1) {

                await functionProyecto(theGroups);
            } else {

                return res.status(400).json({ "message": "No hay grupos registrado con avaces en la seccion seleccionado" });
            }

        });

    } else {

        return res.status(400).json({ "message": "No hay grupos registrado en la seccion seleccionada" });

    }

    const functionProyecto = async (theGroups) => {

        let lengthSize1 = theGroups.length;
        let lengthSizeStart1 = 0;

        const functionProyectoStart = async () => {

            await Database.getData("SELECT * FROM proyecto_st WHERE id_grupos_st = $1", [theGroups[lengthSizeStart1].id], async function (theProjects) {

                // Guardo los datos del proyecto
                theGroups[lengthSizeStart1].proyecto = theProjects[0];
                let id_the_avances = theProjects && theProjects.length >= 1 ? theProjects[0].id : "xnadax";

                await Database.getData("SELECT * FROM avances WHERE id_proyecto_st = $1", [id_the_avances], async function (theAvances) {

                    // Guardo los datos de los avances del proyecto
                    theGroups[lengthSizeStart1].avances = theAvances;

                    await Database.getData("SELECT * FROM estudiantes_grupos_st WHERE id_grupos_st = $1 AND estado = $2", [theGroups[lengthSizeStart1].id, true], async function (theStudents) {

                        // Guardo los datos de los estudiantes
                        theGroups[lengthSizeStart1].estudiantes = theStudents;

                        await Database.getData("SELECT * FROM docentes_grupos_st WHERE id_grupos_st = $1 AND estado = $2", [theGroups[lengthSizeStart1].id, true], async function (theTeachers) {

                            // Guardo los datos de los estudiantes
                            theGroups[lengthSizeStart1].docente = theTeachers;

                            if (lengthSize1 <= 1) {
                                // res.json({ "theGroups": theGroups })

                                await functionSelection(theGroups);

                            } else {

                                lengthSize1--;
                                lengthSizeStart1++;
                                functionProyectoStart();
                            }

                        });

                    });

                });


            });

        }

        await functionProyectoStart();

    };

    const functionSelection = async (theGroups) => {

        let lengthSize1 = theGroups.length;
        let lengthSizeStart1 = 0;

        const theDataArray = [];

        const functionArray = () => {


            // si es el primer intento
            if (lengthSizeStart1 == 0) {

                let array00 = {
                    "plan": theGroups[lengthSizeStart1].plan,
                    "periodo": theGroups[lengthSizeStart1].periodo,
                    "trayecto": theGroups[lengthSizeStart1].trayecto,
                    "seccion": theGroups[lengthSizeStart1].seccion,
                    "pnf": theGroups[lengthSizeStart1].pnf,
                    "theGroups": [],
                }

                array00.theGroups.push(theGroups[lengthSizeStart1]);

                theDataArray.push(array00);

                if (lengthSize1 <= 1) {

                    // funcion que imprime el documento
                    functionExcel00(theDataArray);

                } else {

                    lengthSize1--;
                    lengthSizeStart1++;
                    functionArray();
                }

            } else {

                let lengthSize2 = theDataArray.length;
                let lengthSizeStart2 = 0;

                // reviso y agrego los grupos por seccion
                const functionArray01 = () => {

                    if (theDataArray[lengthSizeStart2].plan == theGroups[lengthSizeStart1].plan && theDataArray[lengthSizeStart2].periodo == theGroups[lengthSizeStart1].periodo && theDataArray[lengthSizeStart2].trayecto == theGroups[lengthSizeStart1].trayecto && theDataArray[lengthSizeStart2].seccion == theGroups[lengthSizeStart1].seccion) {

                        theDataArray[lengthSizeStart2].theGroups.push(theGroups[lengthSizeStart1]);

                    } else {

                        let array00 = {
                            "plan": theGroups[lengthSizeStart1].plan,
                            "periodo": theGroups[lengthSizeStart1].periodo,
                            "trayecto": theGroups[lengthSizeStart1].trayecto,
                            "seccion": theGroups[lengthSizeStart1].seccion,
                            "pnf": theGroups[lengthSizeStart1].pnf,
                            "theGroups": [],
                        }

                        array00.theGroups.push(theGroups[lengthSizeStart1]);

                        theDataArray.push(array00);

                    }

                    if (lengthSize2 <= 1) {

                        if (lengthSize1 <= 1) {

                            // funcion que imprime el documento
                            functionExcel00(theDataArray);

                        } else {

                            lengthSize1--;
                            lengthSizeStart1++;
                            functionArray();
                        }

                    } else {

                        lengthSize2--;
                        lengthSizeStart2++;
                        functionArray01();
                    }

                }

                functionArray01();

            }


        }

        functionArray()
    }

    const functionExcel00 = async (theDataArray) => {

        return res.json(theDataArray[0]);
    }

}

// PDF
exports.downloader2ST = async (req, res) => {

    /*id periodo*/
    const { data } = req.query;

    let theData;
    try {
        theData = JSON.parse(data);
    } catch (error) {
        return res.status(400).json({ "message": "Los datos para generar el PDF no son válidos" });
    }

    if (!theData || !Array.isArray(theData.avances) || !Array.isArray(theData.docente) || !Array.isArray(theData.estudiantes)) {
        return res.status(400).json({ "message": "Los datos para generar el PDF están incompletos" });
    }

    const doc = new PDF({
        size: 'A4',
        margins: { top: 60, left: 40, right: 50, bottom: 20 },
        bufferPages: true,
        font: 'Courier',
    });

    const filename = `formato2_${Date.now()}.pdf`;

    const stream = res.writeHead(200, {
        'Content-Type': 'application/pdf',
        'Content-disposition': `attachment;filename=${filename}`
    });

    doc.on('data', (data) => { stream.write(data) });
    doc.on('end', () => { stream.end() });

    // cabecera de la hoja
    doc.setDocumentHeader({ height: "20%", }, async () => {

        doc.lineJoin('miter')
        // .rect(0, 0, doc.page.width, doc.header.options.heightNumber).fill("#ededed");

        // Aqui pongo la imagen
        doc.image('public/cintillo02.png', 40, 38, { width: 520, height: 45 })
        // ----------------------------------------------------------------

        doc.fill("#1F497D")
            .fontSize(10)
            .text("UNIDAD EJE PROYECTO Y SERVICIO COMUNITARIO (UEPSC)", doc.header.x + 100, doc.header.y + 27);


        // Aqui dibujo la linea horizontal
        doc.moveTo(35, 100)
            .lineTo(560, 100)
            .stroke();
        // --------------------------------------------------------------------

        doc.fill("#000000")
            .fontSize(12)
            .text("Formato EP-02", doc.header.x + 410, doc.header.y + 47);


        doc.fill("#000000")
            .fontSize(14)
            .text("REPORTE DE AVANCE DE PROYECTOS", doc.header.x + 110, doc.header.y + 70);

        doc.fill("#000000")
            .fontSize(12)
            .text("PERIODO REPORTADO:", doc.header.x + 100, doc.header.y + 100);

        doc.fill("#000000")
            .fontSize(12)
            .text(`${!!theData.periodo ? theData.periodo : ''}`, doc.header.x + 240, doc.header.y + 100);

        // Aqui dibujo la linea horizontal
        doc.moveTo(278, 171)
            .lineTo(435, 171)
            .stroke();
        // --------------------------------------------------------------------

        doc.fill("#000000")
            .fontSize(10)
            .text(`NOMBRE DEL PNF: ${!!theData.pnf ? theData.pnf.toUpperCase() : ''}`, doc.header.x + 1, doc.header.y + 125)

        await theData.docente.forEach(async (user, index) => {

            if (user.cargo == "DOCENTE DE AULA") {

                doc.fill("#000000")
                    .fontSize(10)
                    .text(`RESPONSABLE(S): ${!!user.apellido ? user.apellido.toUpperCase() : ''} ${!!user.nombre ? user.nombre.toUpperCase() : ''}`, doc.header.x + 1, doc.header.y + 140)

            }


        })

        doc.fill("#000000")
            .fontSize(10)
            .text("TIPO DE PROYECTOS: (EJE PROYECTO O SERVICIO COMUNITARIO)", doc.header.x + 1, doc.header.y + 155)


    });

    // pie de la hoja
    doc.setDocumentFooter({ height: "25%", }, () => {

        doc.lineJoin('miter')
        // .rect(0, doc.footer.y, doc.page.width, doc.footer.options.heightNumber).fill("#c2edbe");


        doc.fill("#1F497D")
            .fontSize(14)
            .underline(doc.footer.x + 200, doc.footer.y - 32, 69, 27, { color: '#1F497D' })
            .text("LEYENDA:", doc.footer.x + 200, doc.footer.y - 20);

        // -------------------------------------------------------------------------------------


        doc.fill("#000000").font('Helvetica-Bold')
            .fontSize(10)
            .text("ESTUDIANTES:", doc.footer.x + 1, doc.footer.y + 9);

        doc.fill("#000000").font('Helvetica')
            .fontSize(10)
            .text("Nombres de los estudiantes autores del proyecto.", doc.footer.x + 80, doc.footer.y + 9);
        // -------------------------------------------------------------------------------------

        doc.fill("#000000").font('Helvetica-Bold')
            .fontSize(10)
            .text("TÍTULO DEL PROYECTO:", doc.footer.x + 1, doc.footer.y + 23);

        doc.fill("#000000").font('Helvetica')
            .fontSize(10)
            .text("titulo del proyecto incluyendo comunidad, municipio y parroquia atendida. Si aún", doc.footer.x + 125, doc.footer.y + 23);

        doc.fill("#000000").font('Helvetica')
            .fontSize(10)
            .text("no tiene título, colocar POR ASIGNAR y en la columna Observación debe colocar la razón.", doc.footer.x + 1, doc.footer.y + 34);

        // -------------------------------------------------------------------------------------


        doc.fill("#000000").font('Helvetica-Bold')
            .fontSize(10)
            .text("TUTOR(ES):", doc.footer.x + 1, doc.footer.y + 49);

        doc.fill("#000000").font('Helvetica')
            .fontSize(10)
            .text("Nombre y Apellido del o los tutores encargados del proyecto.", doc.footer.x + 62, doc.footer.y + 49);

        // -------------------------------------------------------------------------------------

        doc.fill("#000000").font('Helvetica-Bold')
            .fontSize(10)
            .text("TRAYECTO-TRIMESTRE-SECCIÓN:", doc.footer.x + 1, doc.footer.y + 63);

        doc.fill("#000000").font('Helvetica')
            .fontSize(10)
            .text("Colocar el número del trayecto, trimestre y la sección asociados", doc.footer.x + 170, doc.footer.y + 63);

        doc.fill("#000000").font('Helvetica')
            .fontSize(10)
            .text("al proyecto.", doc.footer.x + 1, doc.footer.y + 73);


        // -------------------------------------------------------------------------------------

        doc.fill("#000000").font('Helvetica-Bold')
            .fontSize(10)
            .text("ESTATUS:", doc.footer.x + 1, doc.footer.y + 88);

        doc.fill("#000000").font('Helvetica')
            .fontSize(10)
            .text("Se debe colocar el estado actual del proyecto. En cada caso se debe dar razón del mismo en la", doc.footer.x + 52, doc.footer.y + 88);


        doc.fill("#000000").font('Helvetica')
            .fontSize(10)
            .text("columna AVANCE. Si es Culminado se debe indicar si tiene constancia de SC o acta de defensa o aprobación. Si está en Ejecución, debe indicar el porcentaje de desarrollo hasta la fecha del periodo reportado. Si está en Revisión, debe indicar si se está atendiendo o no.", doc.footer.x + 1, doc.footer.y + 100);


        // -------------------------------------------------------------------------------------


        doc.fill("#000000").font('Helvetica-Bold')
            .fontSize(10)
            .text("AVANCE:", doc.footer.x + 1, doc.footer.y + 138)


        doc.fill("#000000").font('Helvetica')
            .fontSize(10)
            .text("Se colocan los % de avances del proyecto más otros aspectos de interés que ayuden a validar o", doc.footer.x + 48, doc.footer.y + 138);

        doc.fill("#000000").font('Helvetica')
            .fontSize(10)
            .text("justificar el estado actual del proyecto.", doc.footer.x + 1, doc.footer.y + 150);


        // -------------------------------------------------------------------------------------


    });


    let datasize00 = theData.avances.length;
    let datasizeStart00 = 0;

    const functionExcel00 = async () => {

        let tutorAcademico = "ninguno";

        await theData.docente.forEach(async (user, index) => {
            if (user.cargo == "TUTOR ACADEMICO") {
                tutorAcademico = `${user.apellido.toUpperCase()} ${user.nombre.toUpperCase()}`;
            }
        })

        // `${!!theData.estudiantes[0] ? : ''`
        let products = [

            {
                estudiantes: `${!!theData.estudiantes[0] ? `${theData.estudiantes[0].apellido.toUpperCase()} ${theData.estudiantes[0].nombre.toUpperCase()}` : ''}`,
                titulo: `${!!theData.estudiantes[0] && !!theData.proyecto ? theData.proyecto.titulo.toUpperCase() : ''}`,
                tutor: `${!!theData.estudiantes[0] && tutorAcademico != "ninguno" ? tutorAcademico : ''}`,
                trayecto: `${!!theData.estudiantes[0] && !!theData.trayecto ? `0${theData.trayecto}` : ''}${!!theData.estudiantes[0] && !!theData.avances[datasizeStart00] ? `-0${theData.avances[datasizeStart00].trimestre}` : ''}${!!theData.estudiantes[0] && !!theData.seccion ? `-${theData.seccion}` : ''}`,
                estatus: `${!!theData.estudiantes[0] && !!theData.avances[datasizeStart00] ? theData.avances[datasizeStart00].estatus : ''}`,
                avance: `${!!theData.estudiantes[0] && !!theData.avances[datasizeStart00] ? (theData.avances[datasizeStart00].porcentaje + '%') : ''}`,
            },
            {
                estudiantes: `${!!theData.estudiantes[1] ? `${theData.estudiantes[1].apellido.toUpperCase()} ${theData.estudiantes[1].nombre.toUpperCase()}` : ''}`,
                titulo: ``,
                tutor: `${!!theData.estudiantes[1] && tutorAcademico != "ninguno" ? tutorAcademico : ''}`,
                trayecto: `${!!theData.estudiantes[1] && !!theData.trayecto ? `0${theData.trayecto}` : ''}${!!theData.estudiantes[1] && !!theData.avances[datasizeStart00] ? `-0${theData.avances[datasizeStart00].trimestre}` : ''}${!!theData.estudiantes[1] && !!theData.seccion ? `-${theData.seccion}` : ''}`,
                estatus: `${!!theData.estudiantes[1] && !!theData.avances[datasizeStart00] ? theData.avances[datasizeStart00].estatus : ''}`,
                avance: `${!!theData.estudiantes[1] && !!theData.avances[datasizeStart00] ? (theData.avances[datasizeStart00].porcentaje + '%') : ''}`,
            },
            {
                estudiantes: `${!!theData.estudiantes[2] ? `${theData.estudiantes[2].apellido.toUpperCase()} ${theData.estudiantes[2].nombre.toUpperCase()}` : ''}`,
                titulo: ``,
                tutor: `${!!theData.estudiantes[2] && tutorAcademico != "ninguno" ? tutorAcademico : ''}`,
                trayecto: `${!!theData.estudiantes[2] && !!theData.trayecto ? `0${theData.trayecto}` : ''}${!!theData.estudiantes[2] && !!theData.avances[datasizeStart00] ? `-0${theData.avances[datasizeStart00].trimestre}` : ''}${!!theData.estudiantes[2] && !!theData.seccion ? `-${theData.seccion}` : ''}`,
                estatus: `${!!theData.estudiantes[2] && !!theData.avances[datasizeStart00] ? theData.avances[datasizeStart00].estatus : ''}`,
                avance: `${!!theData.estudiantes[2] && !!theData.avances[datasizeStart00] ? (theData.avances[datasizeStart00].porcentaje + '%') : ''}`,
            },
            {
                estudiantes: `${!!theData.estudiantes[3] ? `${theData.estudiantes[3].apellido.toUpperCase()} ${theData.estudiantes[3].nombre.toUpperCase()}` : ''}`,
                titulo: ``,
                tutor: `${!!theData.estudiantes[3] && tutorAcademico != "ninguno" ? tutorAcademico : ''}`,
                trayecto: `${!!theData.estudiantes[3] && !!theData.trayecto ? `0${theData.trayecto}` : ''}${!!theData.estudiantes[3] && !!theData.avances[datasizeStart00] ? `-0${theData.avances[datasizeStart00].trimestre}` : ''}${!!theData.estudiantes[3] && !!theData.seccion ? `-${theData.seccion}` : ''}`,
                estatus: `${!!theData.estudiantes[3] && !!theData.avances[datasizeStart00] ? theData.avances[datasizeStart00].estatus : ''}`,
                avance: `${!!theData.estudiantes[3] && !!theData.avances[datasizeStart00] ? (theData.avances[datasizeStart00].porcentaje + '%') : ''}`,
            },
            {
                estudiantes: `${!!theData.estudiantes[4] ? `${theData.estudiantes[4].apellido.toUpperCase()} ${theData.estudiantes[4].nombre.toUpperCase()}` : ''}`,
                titulo: ``,
                tutor: `${!!theData.estudiantes[4] && tutorAcademico != "ninguno" ? tutorAcademico : ''}`,
                trayecto: `${!!theData.estudiantes[4] && !!theData.trayecto ? `0${theData.trayecto}` : ''}${!!theData.estudiantes[4] && !!theData.avances[datasizeStart00] ? `-0${theData.avances[datasizeStart00].trimestre}` : ''}${!!theData.estudiantes[4] && !!theData.seccion ? `-${theData.seccion}` : ''}`,
                estatus: `${!!theData.estudiantes[4] && !!theData.avances[datasizeStart00] ? theData.avances[datasizeStart00].estatus : ''}`,
                avance: `${!!theData.estudiantes[4] && !!theData.avances[datasizeStart00] ? (theData.avances[datasizeStart00].porcentaje + '%') : ''}`,
            },
        ]


        await doc.addTable(
            [
                { key: 'estudiantes', label: 'ESTUDIANTES' },
                { key: 'titulo', label: 'TÍTULO DEL PROYECTO' },
                { key: 'tutor', label: 'TUTOR(ES)' },
                { key: 'trayecto', label: 'TRAYECTO-TRIM-SEC.' },
                // { key: 'estatus', label: 'ESTATUS (Aprobado, Ejecución, Revisión)' },
                { key: 'estatus', label: 'ESTATUS' },
                // { key: 'avance', label: 'AVANCE (PORC.+ Otros aspectos de interés)' },
                { key: 'avance', label: 'AVANCE' },
            ],
            products,
            {
                border: { size: 0.01, color: '#000000' },
                width: "fill_body",
                cellsAlign: 'center',
                // cellsFont: "Arial",
                striped: false,
                // stripedColors: ["#B8CCE4"],
                headBackground: "#B8CCE4",
                headFontSize: 8,
                cellsFontSize: 7,
                // marginTop: 0,
                cellsMaxWidth: 94,
                cellsPadding: 5,
                // marginLeft: 50,
                // marginRight: 50,
                // headAlign: 'left'
            },

        );

        await doc.render();



        if (datasize00 <= 1) {
            doc.end();
        } else {
            datasize00--;
            datasizeStart00++;
            functionExcel00();
        }

    }

    await functionExcel00();


}
// ----------------------------------------------------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------------------
// ----------------------------------------------|------------------------------------------------------------------
// -------------------------------|---------------------------------------------------------------------------------
// ----------------------|------------------------------------------------------------------------------------------
// ----------------------|----------------|-----------------|--------------------------------------------------------
// ----------------------|------------------|------------------------------------------------------------------------
// ----------------------|------------------------------------------------------------------------------------------
// ----------------------------------------||------------------------------------------------------------------------
// -------------------------------------------------------------||||---------------------------------------------------
// ---------------------------------------||-------------------------------------------------------------------------
// ----------------------||-------|----------------|||-------------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------------------
// ----------------------------------------------------------|||------------------------------------------------------
// ----------------------------------------------------------------------------------------------------------------
// -----------------------------------------------||-----------------------------------------------------------------
// ----------------------------------------------------------------------------------------------------------------

// EXCEL
exports.formato3ST = async (req, res) => {

    /*id periodo*/
    const { plan, periodo, trayecto, seccion } = req.query;


    if (!!seccion && seccion != null && seccion != "" && seccion != 0) {

        // busco grupo y proyecto
        await Database.getData("SELECT G.* FROM grupos_st AS G LEFT JOIN proyecto_st AS P ON P.id_grupos_st = G.id LEFT JOIN defensa AS D ON D.id_proyecto_st = P.id WHERE G.estado = $1 AND G.pnf = $2 AND G.plan = $3 AND G.periodo = $4 AND G.trayecto = $5 AND G.seccion = $6 AND exists (select * from defensa AS D0 where P.id = D0.id_proyecto_st)", [true, req.usuario.pnf, plan, periodo, trayecto, seccion], async function (theGroups) {

            if (theGroups && theGroups.length >= 1) {

                await functionProyecto(theGroups);
            } else {

                return res.status(400).json({ "message": "No hay grupos registrado en la seccion seleccionado" });
            }

        });

    } else {

        // busco grupo y proyecto
        await Database.getData("SELECT G.* FROM grupos_st AS G LEFT JOIN proyecto_st AS P ON P.id_grupos_st = G.id LEFT JOIN defensa AS D ON D.id_proyecto_st = P.id WHERE G.estado = $1 AND G.pnf = $2 AND G.plan = $3 AND G.periodo = $4 AND G.trayecto = $5 AND exists (select * from defensa AS D0 where P.id = D0.id_proyecto_st)", [true, req.usuario.pnf, plan, periodo, trayecto], async function (theGroups) {

            if (theGroups && theGroups.length >= 1) {

                await functionProyecto(theGroups);

            } else {

                return res.status(400).json({ "message": "No hay grupos registrado en el trayecto seleccionado" });
            }

        });

    }

    const functionProyecto = async (theGroups) => {

        let lengthSize1 = theGroups.length;
        let lengthSizeStart1 = 0;

        const functionProyectoStart = async () => {

            await Database.getData("SELECT * FROM proyecto_st WHERE id_grupos_st = $1", [theGroups[lengthSizeStart1].id], async function (theProjects) {

                // Guardo los datos del proyecto
                theGroups[lengthSizeStart1].proyecto = theProjects[0];
                let id_the_defensa = theProjects && theProjects.length >= 1 ? theProjects[0].id : "xnadax";

                await Database.getData("SELECT * FROM defensa WHERE id_proyecto_st = $1", [id_the_defensa], async function (theDefending) {

                    // Guardo los datos de la defensa del proyecto
                    theGroups[lengthSizeStart1].defensa = theDefending[0];
                    let id_the_jurado = theProjects && theProjects.length >= 1 ? theDefending[0].id : "xnadax";

                    await Database.getData("SELECT * FROM jurado WHERE id_defensa = $1", [id_the_jurado], async function (theJury) {

                        // Guardo los datos de los jurados de la defensa del proyecto
                        theGroups[lengthSizeStart1].jurado = theJury;
                        let id_the_tipo_proyecto = theProjects && theProjects.length >= 1 ? theProjects[0].id_tipo_proyecto : "xnadax";

                        await Database.getData("SELECT * FROM tipo_proyecto WHERE id = $1", [id_the_tipo_proyecto], async function (theTypeProjects) {

                            // Guardo tipo de proyecto
                            theGroups[lengthSizeStart1].tipoProyecto = theTypeProjects[0];
                            let id_the_linea_investigacion = theProjects && theProjects.length >= 1 ? theProjects[0].id_linea_investigacion : "xnadax";

                            await Database.getData("SELECT * FROM linea_investigacion WHERE id = $1", [id_the_linea_investigacion], async function (theResearchLine) {

                                // Guardo las linea de investigacion
                                theGroups[lengthSizeStart1].lineaInvestigacion = theResearchLine[0];

                                await Database.getData("SELECT * FROM estudiantes_grupos_st WHERE id_grupos_st = $1 AND estado = $2", [theGroups[lengthSizeStart1].id, true], async function (theStudents) {

                                    // Guardo los datos de los estudiantes
                                    theGroups[lengthSizeStart1].estudiantes = theStudents;

                                    await Database.getData("SELECT * FROM docentes_grupos_st WHERE id_grupos_st = $1 AND estado = $2", [theGroups[lengthSizeStart1].id, true], async function (theTeachers) {

                                        // Guardo los datos de los estudiantes
                                        theGroups[lengthSizeStart1].docente = theTeachers;

                                        let id_the_tutor_comunidad = theProjects && theProjects.length >= 1 ? theProjects[0].id_tutor_comunidad : "xnadax";

                                        await Database.getData("SELECT * FROM tutor_comunidad WHERE id = $1", [id_the_tutor_comunidad], async function (theTutor) {

                                            // Guardo los datos del tutor
                                            theGroups[lengthSizeStart1].tutor = theTutor[0];

                                            let id_the_consejos_comunales = theProjects && theProjects.length >= 1 ? theProjects[0].id_consejo_comunal : "xnadax";

                                            await Database.getData("SELECT * FROM consejos_comunales WHERE id = $1", [id_the_consejos_comunales], async function (theCommunityCouncil) {

                                                // Guardo los datos del consejo comunal
                                                theGroups[lengthSizeStart1].consejoComunal = theCommunityCouncil[0];

                                                let id_the_comunidades = theCommunityCouncil && theCommunityCouncil.length >= 1 ? theCommunityCouncil[0].id_comunidad : "xnadax";

                                                await Database.getData("SELECT * FROM comunidades WHERE id = $1", [id_the_comunidades], async function (theCommunities) {

                                                    // Guardo los datos de la comunidad
                                                    theGroups[lengthSizeStart1].comunidad = theCommunities[0];

                                                    let id_the_parroquias = theCommunities && theCommunities.length >= 1 ? theCommunities[0].id_parroquia : "xnadax";

                                                    await Database.getData("SELECT * FROM parroquias WHERE id = $1", [id_the_parroquias], async function (theParishes) {

                                                        // Guardo los datos de la comunidad
                                                        theGroups[lengthSizeStart1].parroquia = theParishes[0];

                                                        let id_the_municipios = theParishes && theParishes.length >= 1 ? theParishes[0].id_municipio : "xnadax";

                                                        await Database.getData("SELECT * FROM municipios WHERE id = $1", [id_the_municipios], async function (theMunicipalities) {

                                                            // Guardo los datos de la comunidad
                                                            theGroups[lengthSizeStart1].municipio = theMunicipalities[0];

                                                            if (lengthSize1 <= 1) {
                                                                // res.json({ "theGroups": theGroups })

                                                                await functionSelection(theGroups);

                                                            } else {

                                                                lengthSize1--;
                                                                lengthSizeStart1++;
                                                                functionProyectoStart();
                                                            }

                                                        });

                                                    });

                                                });

                                            });

                                        });

                                    });

                                });

                            });

                        });

                    });

                });


            });

        }

        await functionProyectoStart();

    };

    const functionSelection = async (theGroups) => {

        let lengthSize1 = theGroups.length;
        let lengthSizeStart1 = 0;

        const theDataArray = [];

        const functionArray = () => {


            // si es el primer intento
            if (lengthSizeStart1 == 0) {

                let array00 = {
                    "plan": theGroups[lengthSizeStart1].plan,
                    "periodo": theGroups[lengthSizeStart1].periodo,
                    "trayecto": theGroups[lengthSizeStart1].trayecto,
                    "seccion": theGroups[lengthSizeStart1].seccion,
                    "pnf": theGroups[lengthSizeStart1].pnf,
                    "theGroups": [],
                }

                array00.theGroups.push(theGroups[lengthSizeStart1]);

                theDataArray.push(array00);

                if (lengthSize1 <= 1) {

                    // funcion que imprime el documento
                    functionExcel00(theDataArray);

                } else {

                    lengthSize1--;
                    lengthSizeStart1++;
                    functionArray();
                }

            } else {

                let lengthSize2 = theDataArray.length;
                let lengthSizeStart2 = 0;

                // reviso y agrego los grupos por seccion
                const functionArray01 = () => {

                    if (theDataArray[lengthSizeStart2].plan == theGroups[lengthSizeStart1].plan && theDataArray[lengthSizeStart2].periodo == theGroups[lengthSizeStart1].periodo && theDataArray[lengthSizeStart2].trayecto == theGroups[lengthSizeStart1].trayecto && theDataArray[lengthSizeStart2].seccion == theGroups[lengthSizeStart1].seccion) {

                        theDataArray[lengthSizeStart2].theGroups.push(theGroups[lengthSizeStart1]);

                    } else {

                        let array00 = {
                            "plan": theGroups[lengthSizeStart1].plan,
                            "periodo": theGroups[lengthSizeStart1].periodo,
                            "trayecto": theGroups[lengthSizeStart1].trayecto,
                            "seccion": theGroups[lengthSizeStart1].seccion,
                            "pnf": theGroups[lengthSizeStart1].pnf,
                            "theGroups": [],
                        }

                        array00.theGroups.push(theGroups[lengthSizeStart1]);

                        theDataArray.push(array00);

                    }

                    if (lengthSize2 <= 1) {

                        if (lengthSize1 <= 1) {

                            // funcion que imprime el documento
                            functionExcel00(theDataArray);

                        } else {

                            lengthSize1--;
                            lengthSizeStart1++;
                            functionArray();
                        }

                    } else {

                        lengthSize2--;
                        lengthSizeStart2++;
                        functionArray01();
                    }

                }

                functionArray01();

            }


        }

        functionArray()
    }


    const functionExcel00 = async (theDataArray) => {

        let excelLauncher = new xl.Workbook();

        let optionsDefault = {
            sheetFormat: {
                // 'defaultColWidth': Integer,
                'defaultRowHeight': 16,
            },
        };

        let lengthSizeData = theDataArray.length;
        let lengthSizeDataStart = 0;

        const functionExcelStart = async (theData00) => {


            // Add Worksheets to the workbook
            let ws = excelLauncher.addWorksheet(`Sección ${theData00.seccion}`, optionsDefault);

            // Ancho de las columnas
            ws.column(1).setWidth(4, 43);
            ws.column(2).setWidth(5, 71);
            ws.column(3).setWidth(14);
            ws.column(4).setWidth(28, 29);
            ws.column(5).setWidth(31, 57);
            ws.column(6).setWidth(14, 86);
            ws.column(7).setWidth(10, 71);
            ws.column(8).setWidth(7);
            ws.column(9).setWidth(18, 71);
            ws.column(10).setWidth(27, 29);
            ws.column(11).setWidth(19, 29);
            ws.column(12).setWidth(23);
            ws.column(13).setWidth(23);
            ws.column(14).setWidth(9, 86);
            ws.column(15).setWidth(9, 86);
            // Alto de las filas
            ws.row(1).setHeight(15);
            ws.row(2).setHeight(15);
            ws.row(3).setHeight(15);
            ws.row(4).setHeight(15);
            ws.row(5).setHeight(15, 75);
            ws.row(6).setHeight(21);
            ws.row(7).setHeight(27, 5);
            ws.row(8).setHeight(23, 25);
            ws.row(9).setHeight(23, 25);
            ws.row(10).setHeight(21);
            ws.row(11).setHeight(16, 5);
            ws.row(12).setHeight(13, 5);
            ws.row(13).setHeight(30, 75);
            ws.row(14).setHeight(16, 5);
            ws.row(15).setHeight(15, 75);
            ws.row(16).setHeight(15);
            // ws.row(17).setHeight(15,75);
            // ws.row(18).setHeight(15,75);
            // ws.row(19).setHeight(15,75);
            // ws.row(20).setHeight(15,75);
            // ws.row(21).setHeight(15,75);
            // ws.row(22).setHeight(15,75);
            // ws.row(23).setHeight(15,75);
            // ws.row(24).setHeight(15,75);
            // ws.row(25).setHeight(15,75);
            // ws.row(26).setHeight(15,75);

            ws.addImage({
                path: 'public/logo1comision.png',
                type: 'picture',

                position: {
                    type: 'absoluteAnchor',
                    x: '0in',
                    y: '0in',
                }
            });

            ws.addImage({
                path: 'public/cintillos.png',
                type: 'picture',

                position: {
                    type: 'absoluteAnchor',
                    x: '3in',
                    y: '0in',
                }
            });

            // ws.addImage({
            //     path: 'public/logoUniversidadEnCasa01.png',
            //     type: 'picture',

            //     position: {
            //         type: 'absoluteAnchor',
            //         x: '15.43in',
            //         y: '0.95in',
            //     }
            // });

            ws.cell(6, 1, 6, 12, true)
                .string('UNIDAD EJE PROYECTO Y SERVICIO COMUNITARIO')
                .style({
                    font:
                    {
                        size: 16,
                        color: '#000000',
                        name: 'Arial',
                        bold: true,
                        // underline: true,
                        // italics: true,
                    },
                    alignment: {
                        // vertical: 'center',
                        horizontal: 'center'
                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#DAE3F3',
                    },
                    border: {
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        },
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        }
                    },
                });

            ws.cell(7, 1, 7, 12, true)
                .string('FORMATO EP-03. REPORTE DE DEFENSA DE LA UNIDAD CURRICULAR PROYECTO')
                .style({
                    font:
                    {
                        size: 12,
                        color: '#000000',
                        name: 'Arial',
                        bold: true,
                        // underline: true,
                        // italics: true,
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                });

            ws.cell(8, 1, 8, 12, true)
                .string(`Programa Nacional de Formación: ${theData00.pnf}`)
                .style({
                    font:
                    {
                        size: 12,
                        color: '#000000',
                        name: 'Arial',
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'left'
                    },
                    border: {
                        right: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                });

            ws.cell(9, 1, 9, 12, true)
                .string(`Respresentante(s) de la CPEPSC Responsable(s) de la(s) defensa(s): ${req.usuario.nombre} ${req.usuario.apellido}`)
                .style({
                    font:
                    {
                        size: 12,
                        color: '#000000',
                        name: 'Arial',
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'left'
                    },
                    border: {
                        right: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    
                });

            ws.cell(10, 1, 10, 12, true)
                .string('')
                .style({
                    font:
                    {
                        size: 12,
                        color: '#000000',
                        name: 'Arial',
                    },
                    alignment: {
                        // vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        left: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        }
                    },
                });
            // -----------------------------------INICIO DE LA PRIMERA PARTE--------------------------------------------------------

            // ------------------------SECCIÓN----------------------------

            ws.cell(11, 1, 12, 2, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'SECCIÓN',
                ])
                .style({
                    // font:
                    // {
                    //     size: 10,
                    //     color: '#000000',
                    //     name: 'Calibri',
                    // },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'distributed'
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        }
                        //   ['none', 'thin', 'medium', 'dashed', 'dotted', 'medium', 
                        // 'double', 'hair', 'mediumDashed', 'dashDot', 'mediumDashDot', 
                        // 'dashDotDot', 'mediumDashDotDot', 'slantDashDot']

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // ----------------------PERIODO------------------------------

            ws.cell(11, 3, 12, 3, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'PERIODO',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // -------------------------PNF---------------------------

            ws.cell(11, 4, 12, 4, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'PNF'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });


            // ----------------------TRAYECTO/TRIMESTRE O SEMESTRE------------------------------

            ws.cell(11, 5, 12, 5, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'TRAYECTO',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // -------------------------DOCENTE DE AULA------1---------------------

            ws.cell(11, 6, 11, 12, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'TUTOR ACADÉMICO',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // -------------------------Nº C.I------------------2---------

            ws.cell(12, 6)
                .string('Nº C.I')
                .style({
                    font:
                    {
                        size: 10,
                        color: '#000000',
                        name: 'Arial',
                        bold: true,
                        // underline: true,
                        // italics: true,
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        },

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // -------------------------APELLIDOS Y NOMBRES------------------2---------

            ws.cell(12, 7, 12, 9, true)
                .string('APELLIDOS Y NOMBRES')
                .style({
                    font:
                    {
                        size: 10,
                        color: '#000000',
                        name: 'Arial',
                        bold: true,
                        // underline: true,
                        // italics: true,
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        },

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // -------------------------TELÉF. / CORREO------------------2---------

            ws.cell(12, 10, 12, 12, true)
                .string('TELÉF. / CORREO')
                .style({
                    font:
                    {
                        size: 10,
                        color: '#000000',
                        name: 'Arial',
                        bold: true,
                        // underline: true,
                        // italics: true,
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        top: {
                            style: 'thin',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        },

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // ---------------------------------------FIN DE LA PRIMERA PARTE----------------------------------------------------

            // -------------------INICIO--------ROW PNF-------------------------------------------------------------------------------------

            ws.cell(13, 1, 13, 2, true)
                .string(`${theData00.seccion}`)
                .style({
                    font:
                    {
                        size: 9,
                        color: '#000000',
                        name: 'Arial',
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(13, 3)
                .string(`${theData00.periodo}`)
                .style({
                    font:
                    {
                        size: 9,
                        color: '#000000',
                        name: 'Arial',
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(13, 4)
                .string(`${theData00.pnf}`)
                .style({
                    font:
                    {
                        size: 9,
                        color: '#000000',
                        name: 'Arial',
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(13, 5)
                .string(`${theData00.trayecto}`)
                .style({
                    font:
                    {
                        size: 9,
                        color: '#000000',
                        name: 'Arial',
                    },
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center'
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }
                    }
                });

            await theData00.theGroups[0].docente.forEach(async (user, index) => {

                if (user.cargo == "TUTOR ACADEMICO") {

                    ws.cell(13, 6)
                        .string(`${user.cedula}`)
                        .style({
                            font:
                            {
                                size: 9,
                                color: '#000000',
                                name: 'Arial',
                            },
                            alignment: {
                                vertical: 'center',
                                horizontal: 'center'
                            },
                            border: {
                                top: {
                                    style: 'medium',
                                    color: '#000000'
                                },
                                right: {
                                    style: 'thin',
                                    color: '#000000'
                                },
                                bottom: {
                                    style: 'medium',
                                    color: '#000000'
                                }
                            }
                        });

                    ws.cell(13, 7, 13, 9, true)
                        .string(`${user.apellido.toUpperCase()} ${user.nombre.toUpperCase()}`)
                        .style({
                            font:
                            {
                                size: 9,
                                color: '#000000',
                                name: 'Arial',
                            },
                            alignment: {
                                vertical: 'center',
                                horizontal: 'center'
                            },
                            border: {
                                top: {
                                    style: 'medium',
                                    color: '#000000'
                                },
                                right: {
                                    style: 'thin',
                                    color: '#000000'
                                },
                                bottom: {
                                    style: 'medium',
                                    color: '#000000'
                                }
                            }
                        });

                    ws.cell(13, 10, 13, 12, true)
                        .string(`${user.telefono} / ${user.correo}`)
                        .style({
                            font:
                            {
                                size: 9,
                                color: '#000000',
                                name: 'Arial',
                            },
                            alignment: {
                                vertical: 'center',
                                horizontal: 'center'
                            },
                            border: {
                                top: {
                                    style: 'medium',
                                    color: '#000000'
                                },
                                right: {
                                    style: 'medium',
                                    color: '#000000'
                                },
                                bottom: {
                                    style: 'medium',
                                    color: '#000000'
                                }
                            }
                        });

                }

            });

            // -------------------FIN--------ROW PNF-------------------------------------------------------------------------------------

            // ---------------------------------------INICIO DE LA SEGUNDA PARTE----------------------------------------------------

            // ---------------------------------------ESTUDIANTES--------------------------------------------------

            ws.cell(14, 1, 14, 4, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'ESTUDIANTES',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'distributed',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // ---------------------------------------GRUPO--------------------------------------------------

            ws.cell(15, 1, 16, 2, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'GRUPO',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'distributed',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // --------------------------------Nº C.I----------------------------------------------------------

            ws.cell(15, 3, 16, 3, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'Nº C.I',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // --------------------------------APELLIDOS Y NOMBRES-----------------------------------------------------------

            ws.cell(15, 4, 16, 4, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'APELLIDOS Y NOMBRES',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // --------------------------------TELÉF. / CORREO-----------------------------------------------------------

            ws.cell(14, 5, 16, 5, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'TELÉF. / CORREO',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // --------------------------------TÍTULO DEL PROYECTO-----------------------------------------------------------

            ws.cell(14, 6, 16, 8, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'TÍTULO DEL PROYECTO',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // ---------------------------------------JURADOS DESIGNADOS----------------------------------------------------

            ws.cell(14, 9, 16, 9, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'JURADOS',
                    ' ',
                    'DESIGNADOS'])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                        wrapText: true,
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // ---------------------------------------MODALIDAD DE DEFENSA (presencial o a distancia)----------------------------------------------------

            ws.cell(14, 10, 16, 10, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'MODALIDAD DE',
                    ' ',
                    'DEFENSA',
                    ' ',
                    '(presencial o a distancia)',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                        wrapText: true,
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // ---------------------------------------FECHA Y LUGAR DE LA DEFENSA----------------------------------------------------

            ws.cell(14, 11, 16, 11, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'FECHA Y LUGAR',
                    ' ',
                    'DE LA DEFENSA',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                        wrapText: true,
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // ---------------------------------------VEREDICTO Y NUM. DE ACTA----------------------------------------------------

            ws.cell(14, 12, 16, 12, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'VEREDICTO Y NUM.',
                    ' ',
                    'DE ACTA',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                        wrapText: true,
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // ---------------------------------------OBSERVACIONES----------------------------------------------------

            ws.cell(14, 13, 16, 13, true)
                .string([{
                    color: '#000000',
                    size: 10,
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                    'OBSERVACIONES',
                ])
                .style({
                    alignment: {
                        vertical: 'center',
                        horizontal: 'center',
                    },
                    border: {
                        top: {
                            style: 'medium',
                            color: '#000000'
                        },
                        right: {
                            style: 'medium',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }

                    },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: '#B8CCE4',
                    },
                });

            // --------------------------------fin de la segunda parte --------------------------------------------------------------------

            // -------------------------------------------------------------GRUPO-------INICIO ROW ------------------------------------



            const users = [{}, {}, {}, {}, {}, {}, {}, {}, {}, {}];

            let theData00TheGroupsZise = theData00.theGroups.length;

            if (theData00TheGroupsZise < 10) {

                await users.forEach(async (user, index) => {

                    if (theData00TheGroupsZise >= 10) {

                    } else {

                        theData00TheGroupsZise++;
                        theData00.theGroups.push({ "nada": "nada" })
                    }

                })

            }


            let theRow0011 = 17;
            let theRow0012 = 18;
            let theRow0013 = 19;
            let theRow0014 = 20;
            let theRow0015 = 21;

            let theRow0Num01 = 0;

            await theData00.theGroups.forEach(async (user02, index) => {

                if (theRow0Num01 != 0) {

                    theRow0011 = parseInt(theRow0011) + parseInt(5);
                    theRow0012 = parseInt(theRow0012) + parseInt(5);
                    theRow0013 = parseInt(theRow0013) + parseInt(5);
                    theRow0014 = parseInt(theRow0014) + parseInt(5);
                    theRow0015 = parseInt(theRow0015) + parseInt(5);
                }

                theRow0Num01++;

                ws.cell(theRow0011, 1, theRow0015, 1, true)
                    .string(`${theRow0Num01}`)
                    .style({
                        font:
                        {
                            size: 14,
                            color: '#000000',
                            name: 'Arial',
                            bold: true,
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -----------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 2)
                    .string('1')
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0012, 2)
                    .string('2')
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0013, 2)
                    .string('3')
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0014, 2)
                    .string('4')
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0015, 2)
                    .string('5')
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // ---------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 3)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[0] ? user02.estudiantes[0].cedula : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0012, 3)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[1] ? user02.estudiantes[1].cedula : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0013, 3)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[2] ? user02.estudiantes[2].cedula : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0014, 3)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[3] ? user02.estudiantes[3].cedula : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0015, 3)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[4] ? user02.estudiantes[4].cedula : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -----------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 4)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[0] ? user02.estudiantes[0].apellido.toUpperCase() : ""} ${!!user02.estudiantes && !!user02.estudiantes[0] ? user02.estudiantes[0].nombre.toUpperCase() : ""}`)
                    .style({
                        font:
                        {
                            size: 8,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0012, 4)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[1] ? user02.estudiantes[1].apellido.toUpperCase() : ""} ${!!user02.estudiantes && !!user02.estudiantes[1] ? user02.estudiantes[1].nombre.toUpperCase() : ""}`)
                    .style({
                        font:
                        {
                            size: 8,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0013, 4)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[2] ? user02.estudiantes[2].apellido.toUpperCase() : ""} ${!!user02.estudiantes && !!user02.estudiantes[2] ? user02.estudiantes[2].nombre.toUpperCase() : ""}`)
                    .style({
                        font:
                        {
                            size: 8,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0014, 4)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[3] ? user02.estudiantes[3].apellido.toUpperCase() : ""} ${!!user02.estudiantes && !!user02.estudiantes[3] ? user02.estudiantes[3].nombre.toUpperCase() : ""}`)
                    .style({
                        font:
                        {
                            size: 8,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0015, 4)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[4] ? user02.estudiantes[4].apellido.toUpperCase() : ""} ${!!user02.estudiantes && !!user02.estudiantes[4] ? user02.estudiantes[4].nombre.toUpperCase() : ""}`)
                    .style({
                        font:
                        {
                            size: 8,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -----------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 5)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[0] && !!user02.estudiantes[0].telefono != "" ? user02.estudiantes[0].telefono : ""}  ${!!user02.estudiantes && !!user02.estudiantes[0] && !!user02.estudiantes[0].correo != null ? user02.estudiantes[0].correo : ""}`)
                    .style({
                        font:
                        {
                            size: 8,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0012, 5)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[1] && !!user02.estudiantes[1].telefono != "" ? user02.estudiantes[1].telefono : ""}  ${!!user02.estudiantes && !!user02.estudiantes[1] && !!user02.estudiantes[1].correo != null ? user02.estudiantes[1].correo : ""}`)
                    .style({
                        font:
                        {
                            size: 8,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0013, 5)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[2] && !!user02.estudiantes[2].telefono != "" ? user02.estudiantes[2].telefono : ""}  ${!!user02.estudiantes && !!user02.estudiantes[2] && !!user02.estudiantes[2].correo != null ? user02.estudiantes[2].correo : ""}`)
                    .style({
                        font:
                        {
                            size: 8,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0014, 5)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[3] && !!user02.estudiantes[3].telefono != "" ? user02.estudiantes[3].telefono : ""}  ${!!user02.estudiantes && !!user02.estudiantes[3] && !!user02.estudiantes[3].correo != null ? user02.estudiantes[3].correo : ""}`)
                    .style({
                        font:
                        {
                            size: 8,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'thin',
                                color: '#000000'
                            }
                        }
                    });

                ws.cell(theRow0015, 5)
                    .string(`${!!user02.estudiantes && !!user02.estudiantes[4] && !!user02.estudiantes[4].telefono != "" ? user02.estudiantes[4].telefono : ""}  ${!!user02.estudiantes && !!user02.estudiantes[4] && !!user02.estudiantes[4].correo != null ? user02.estudiantes[4].correo : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left'
                        },
                        border: {
                            top: {
                                style: 'thin',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });


                // -------------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 6, theRow0015, 8, true)
                    .string(`${!!user02.proyecto && user02.proyecto.titulo != "" ? user02.proyecto.titulo.toUpperCase() : ""}`)
                    .style({
                        font:
                        {
                            size: 6,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center',
                            wrapText: true,
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -----------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 9, theRow0015, 9, true)
                    .string([
                        `${!!user02.jurado && !!user02.jurado[0] ? user02.jurado[0].apellido.toUpperCase() : ""} ${!!user02.jurado && !!user02.jurado[0] ? user02.jurado[0].nombre.toUpperCase() : ""}`,
                        `${!!user02.jurado && !!user02.jurado[1] ? user02.jurado[1].apellido.toUpperCase() : ""} ${!!user02.jurado && !!user02.jurado[1] ? user02.jurado[1].nombre.toUpperCase() : ""}`,
                        `${!!user02.jurado && !!user02.jurado[2] ? user02.jurado[2].apellido.toUpperCase() : ""} ${!!user02.jurado && !!user02.jurado[2] ? user02.jurado[2].nombre.toUpperCase() : ""}`,
                        `${!!user02.jurado && !!user02.jurado[3] ? user02.jurado[3].apellido.toUpperCase() : ""} ${!!user02.jurado && !!user02.jurado[3] ? user02.jurado[3].nombre.toUpperCase() : ""}`,
                        `${!!user02.jurado && !!user02.jurado[4] ? user02.jurado[4].apellido.toUpperCase() : ""} ${!!user02.jurado && !!user02.jurado[4] ? user02.jurado[4].nombre.toUpperCase() : ""}`,
                        `${!!user02.jurado && !!user02.jurado[5] ? user02.jurado[5].apellido.toUpperCase() : ""} ${!!user02.jurado && !!user02.jurado[5] ? user02.jurado[5].nombre.toUpperCase() : ""}`,
                    ])
                    .style({
                        font:
                        {
                            size: 7,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'left',
                            wrapText: true,
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });
                // ----------------------------------------------------------------------------------
                ws.cell(theRow0011, 10, theRow0015, 10, true)
                    .string(`${!!user02.defensa && user02.defensa.modalidad != "" ? user02.defensa.modalidad : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'thin',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -----------------------------------------------------------------------------------

                ws.cell(theRow0011, 11, theRow0015, 11, true)
                    .string([
                        `${!!user02.defensa && user02.defensa.fecha != "" ? moment(user02.defensa.fecha).format("YYYY-MM-DD") : ""} `,
                        ` -  ${!!user02.defensa && user02.defensa.ubicacion != "" ? user02.defensa.ubicacion : ""}`,
                    ])
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center',
                            wrapText: true,
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -----------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 12, theRow0015, 12, true)
                    .string(`${!!user02.defensa && user02.defensa.veredito_numero_apta != "" ? user02.defensa.veredito_numero_apta : ""}`)
                    .style({
                        font:
                        {
                            size: 9,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center'
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });

                // -----------------------------------------------------------------------------------------------

                ws.cell(theRow0011, 13, theRow0015, 13, true)
                    .string(`${!!user02.defensa && user02.defensa.observaciones != "" ? user02.defensa.observaciones : ""}`)
                    .style({
                        font:
                        {
                            size: 7,
                            color: '#000000',
                            name: 'Arial',
                        },
                        alignment: {
                            vertical: 'center',
                            horizontal: 'center',
                            wrapText: true,
                        },
                        border: {
                            top: {
                                style: 'medium',
                                color: '#000000'
                            },
                            right: {
                                style: 'medium',
                                color: '#000000'
                            },
                            bottom: {
                                style: 'medium',
                                color: '#000000'
                            }
                        }
                    });


            });

            // ----------------------------------------------------------GRUPO----------FIN ROW ------------------------------------

            if (lengthSizeData <= 1) {

                // este es el fin.... imprimo
                excelLauncher.write('excel.xlsx', res);

            } else {

                lengthSizeData--;
                lengthSizeDataStart++;
                functionExcelStart(theDataArray[lengthSizeDataStart])
            }

        };

        functionExcelStart(theDataArray[lengthSizeDataStart]);

    }

}

