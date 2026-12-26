const Database = globalDataBaseUEPSC;
const moment = require('moment');


var xl = require('excel4node');

// EXCEL
exports.formato4SC = async (req, res) => {

    /*id periodo*/
    const { id } = req.query;

    // busco grupo y proyecto
    await Database.getData("SELECT * FROM periodo WHERE id = $1", [id], async function (thePeriod) {

        await Database.getData("SELECT * FROM grupos_sc WHERE id_periodo = $1 AND estado = $2", [id, true], async function (theGroups) {

            if (theGroups && theGroups.length >= 1) {

                await functionProyecto(thePeriod[0], theGroups);

            } else {

                return res.status(400).json({ "message": "No hay grupos registrado en el período seleccionado" });
            }

        });
    });


    const functionProyecto = async (thePeriod, theGroups) => {

        let lengthSize1 = theGroups.length;
        let lengthSizeStart1 = 0;

        const functionProyectoStart = async () => {

            await Database.getData("SELECT * FROM proyecto_sc WHERE id_grupos_sc = $1", [theGroups[lengthSizeStart1].id], async function (theProjects) {

                // Guardo los datos del proyecto
                theGroups[lengthSizeStart1].proyecto = theProjects[0];
                let id_the_tipo_proyecto = theProjects && theProjects.length >= 1 ? theProjects[0].id_tipo_proyecto : "xnadax";

                await Database.getData("SELECT * FROM tipo_proyecto WHERE id = $1", [id_the_tipo_proyecto], async function (theTypeProjects) {

                    // Guardo tipo de proyecto
                    theGroups[lengthSizeStart1].tipoProyecto = theTypeProjects[0];
                    let id_the_linea_investigacion = theProjects && theProjects.length >= 1 ? theProjects[0].id_linea_investigacion : "xnadax";

                    await Database.getData("SELECT * FROM linea_investigacion WHERE id = $1", [id_the_linea_investigacion], async function (theResearchLine) {

                        // Guardo las linea de investigacion
                        theGroups[lengthSizeStart1].lineaInvestigacion = theResearchLine[0];

                        await Database.getData("SELECT * FROM estudiantes_grupos_sc WHERE id_grupos_sc = $1 AND estado = $2", [theGroups[lengthSizeStart1].id, true], async function (theStudents) {

                            // Guardo los datos de los estudiantes
                            theGroups[lengthSizeStart1].estudiantes = theStudents;

                            await Database.getData("SELECT * FROM docentes_grupos_sc WHERE id_grupos_sc = $1 AND estado = $2", [theGroups[lengthSizeStart1].id, true], async function (theTeachers) {

                                // Guardo los datos de los estudiantes
                                theGroups[lengthSizeStart1].docente = theTeachers[0];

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
                                                        // res.json({ "thePeriod": thePeriod, "theGroups": theGroups })

                                                        await functionExcel00(thePeriod, theGroups);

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

        }

        await functionProyectoStart();

    };


    const functionExcel00 = async (thePeriod, theGroups) => {

        var wb = new xl.Workbook();

        var optionsDefault = {
            sheetFormat: {
                // 'defaultColWidth': Integer,
                'defaultRowHeight': 15,
            },
        };

        // Add Worksheets to the workbook
        var ws = wb.addWorksheet('Sheet 1', optionsDefault);
        var ws2 = wb.addWorksheet('Sheet 2');
        // Ancho de las columnas
        ws.column(1).setWidth(2);
        ws.column(2).setWidth(3);
        ws.column(3).setWidth(29, 29);
        ws.column(4).setWidth(39, 86);
        ws.column(5).setWidth(7);
        ws.column(6).setWidth(8);
        ws.column(7).setWidth(27, 86);
        ws.column(8).setWidth(15, 86);
        ws.column(9).setWidth(13, 71);
        ws.column(10).setWidth(14, 14);
        ws.column(11).setWidth(10, 71);
        ws.column(12).setWidth(13, 86);
        ws.column(13).setWidth(10);
        ws.column(14).setWidth(12, 29);
        ws.column(15).setWidth(12, 71);
        ws.column(16).setWidth(13, 57);
        ws.column(17).setWidth(10);
        ws.column(18).setWidth(9, 43);
        ws.column(19).setWidth(28, 43);
        ws.column(20).setWidth(19, 57);
        ws.column(21).setWidth(12, 57);
        ws.column(22).setWidth(10, 86);
        ws.column(23).setWidth(10, 86);
        // Alto de las filas
        ws.row(1).setHeight(48, 5);
        ws.row(2).setHeight(18, 5);
        ws.row(3).setHeight(9, 5);
        ws.row(4).setHeight(15);
        ws.row(5).setHeight(15);
        ws.row(6).setHeight(17, 25);
        ws.row(7).setHeight(17);
        ws.row(8).setHeight(33, 75);
        ws.row(9).setHeight(15);


        ws.addImage({
            path: 'public/cintillo002.png',
            type: 'picture',

            position: {
                type: 'absoluteAnchor',
                x: '1in',
                y: '0in',
            }
        });

        ws.addImage({
            path: 'public/logo01ServicioC.png',
            type: 'picture',

            position: {
                type: 'absoluteAnchor',
                x: '14.43in',
                y: '0in',
            }
        });

        ws.cell(2, 1, 2, 14, true)
            .string('UNIDAD EJE PROYECTO Y SERVICIO COMUNITARIO - FORMATO SC-04')
            .style({
                font:
                {
                    size: 14,
                    color: '#1F497D',
                    name: 'Arial',
                    bold: true,
                    // underline: true,
                    // italics: true,
                },
                alignment: {
                    // vertical: 'center',
                    horizontal: 'center'
                },
                // fill: {
                //     type: 'pattern',
                //     patternType: 'solid',
                //     fgColor: '#DAEEF3',
                // },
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

        // -------------------------------------PNF------------------------------------------------------------------------------

        ws.cell(4, 1, 4, 2, true)
            .string('PNF:')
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

            });

        ws.cell(4, 3, 4, 4, true)
            .string(thePeriod.pnf)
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

            });

        ws.cell(4, 7)
            .string('RESPONSABLE DE S.C:')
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

            });

        ws.cell(4, 8, 4, 9, true)
            .string(`${req.usuario.apellido.toUpperCase()} ${req.usuario.nombre.toUpperCase().split(' ')[0]}`)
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

            });

        ws.cell(4, 10)
            .string('PERIODO:')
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

            });

        ws.cell(4, 11)
            .string(thePeriod.nombre)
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

            });


        // ---------------------------------------INICIO DE LA PRIMERA PARTE----------------------------------------------------
        // ---------------------------------------Nº--------------------------------------------------

        ws.cell(7, 1, 8, 2, true)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'Nº',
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------ESTUDIANTES--------------------------------------------------

        ws.cell(6, 3, 6, 6, true)
            .string([{
                color: '#000000',
                size: 12,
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
                    fgColor: '#B8CCE4',
                },
            });

        // --------------------------------Nº C.I----------------------------------------------------------

        ws.cell(7, 3, 7, 3, true)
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
                    fgColor: '#B8CCE4',
                },
            });

        // -------------------------------------------------------------------------------------------

        ws.cell(8, 3)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                '',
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
                    fgColor: '#B8CCE4',
                },
            });

        // --------------------------------APELLIDOS Y NOMBRES-----------------------------------------------------------

        ws.cell(7, 4)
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
                    fgColor: '#B8CCE4',
                },
            });

        // -------------------------------------------------------------------------------------------

        ws.cell(8, 4)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                '',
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------SEXO----------------------------------------------------

        ws.cell(7, 5, 7, 6, true)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'SEXO',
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------M----------------------------------------------------

        ws.cell(8, 5)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'M',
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------F----------------------------------------------------

        ws.cell(8, 6)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'F',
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------PROYECTO ----------------------------------------------------

        ws.cell(6, 7, 6, 15, true)
            .string([{
                color: '#000000',
                size: 12,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'PROYECTO ',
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------TÍTULO----------------------------------------------------

        ws.cell(7, 7, 8, 7, true)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'TÍTULO',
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------NÚM. EXPEDIENTE---------------------------------------------------

        ws.cell(7, 8, 8, 8, true)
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
                'EXPEDIENTE',
            ])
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------TUTOR  ACADEMICO---------------------------------------------------

        ws.cell(7, 9, 8, 9, true)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'TUTOR',
                ' ',
                'ACADEMICO',
            ])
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------TUTOR COMUNITARIO---------------------------------------------------

        ws.cell(7, 10, 7, 12, true)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'TUTOR COMUNITARIO',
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------Nombre y Apellido---------------------------------------------------

        ws.cell(8, 10)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'Nombre y',
                ' ',
                'Apellido',
            ])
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------Teléfono---------------------------------------------------

        ws.cell(8, 11)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'Teléfono',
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------Consejo Comunal---------------------------------------------------

        ws.cell(8, 12)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'Consejo Comunal',
            ])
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------Tipo de Proyecto---------------------------------------------------

        ws.cell(7, 13, 8, 13, true)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'Tipo de',
                ' ',
                'Proyecto',
            ])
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------Producto o Servicio del Proyecto---------------------------------------------------

        ws.cell(7, 14, 8, 14, true)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'Producto o',
                ' ',
                'Servicio del',
                ' ',
                'Proyecto',
            ])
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------Línea de Investigación---------------------------------------------------

        ws.cell(7, 15, 8, 15, true)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'Línea de',
                ' ',
                'Investigación',
            ])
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------COMUNIDAD ATENDIDA---------------------------------------------------

        ws.cell(6, 16, 6, 18, true)
            .string([{
                color: '#000000',
                size: 12,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'COMUNIDAD ATENDIDA',
            ])
            .style({
                alignment: {
                    vertical: 'center',
                    horizontal: 'center',
                    // wrapText: true,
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------Nombre---------------------------------------------------

        ws.cell(7, 16, 8, 16, true)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'Nombre',
            ])
            .style({
                alignment: {
                    vertical: 'center',
                    horizontal: 'center',
                    // wrapText: true,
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------Parroquia---------------------------------------------------

        ws.cell(7, 17, 8, 17, true)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'Parroquia',
            ])
            .style({
                alignment: {
                    vertical: 'center',
                    horizontal: 'center',
                    // wrapText: true,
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------Municipio---------------------------------------------------

        ws.cell(7, 18, 8, 18, true)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'Municipio',
            ])
            .style({
                alignment: {
                    vertical: 'center',
                    horizontal: 'center',
                    // wrapText: true,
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
                    fgColor: '#B8CCE4',
                },
            });

        // ---------------------------------------STATUS---------------------------------------------------

        ws.cell(6, 19)
            .string([{
                color: '#000000',
                size: 12,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'STATUS',
            ])
            .style({
                alignment: {
                    vertical: 'center',
                    horizontal: 'center',
                    // wrapText: true,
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

                },
                fill: {
                    type: 'pattern',
                    patternType: 'solid',
                    fgColor: '#B8CCE4',
                },
            });

        // -----1. Ejecución. 2. Revisión 3. Aprobado. 4. Proceso de Convalidación. 5. Convalidación Aprobada. 6. Convalidación NA.---------------------------------------------------

        ws.cell(7, 19, 8, 19, true)
            .string([{
                color: '#000000',
                size: 8,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                '1. Ejecución.',
                ' ',
                '2. Revisión.',
                ' ',
                '3. Aprobado.',
                ' ',
                '4. Proceso de Convalidación.',
                ' ',
                '5. Convalidación Aprobada.',
                ' ',
                '6. Convalidación NA.',
            ])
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
                    fgColor: '#B8CCE4',
                },
            });


        // -----OBSERVACIÓN: Tomar en cuenta el comentario de esta celda. Punto Rojo en la esquina. ---------------------------------------------------

        ws.cell(6, 20, 8, 20, true)
            .string([{
                color: '#000000',
                size: 10,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'OBSERVACIÓN:',
                ' ',
                ' ',
                ' ',
            {
                color: '#000000',
                size: 8,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'Tomar en cuenta el comentario de esta celda.',
                ' ',
                'Punto Rojo en la esquina.',
            ])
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
                    fgColor: '#B8CCE4',
                },
            });


        // -----Número de Beneficiarios------------------------------------------------------------------------------

        ws.cell(6, 21, 8, 21, true)
            .string([{
                color: '#000000',
                size: 8,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'Número de',
                ' ',
                'Beneficiarios',
            ])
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
                    fgColor: '#B8CCE4',
                },
            });


        // -----Fecha de Inicio----------------------------------------------------------------------------------------

        ws.cell(6, 22, 8, 22, true)
            .string([{
                color: '#000000',
                size: 8,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'Fecha de',
                ' ',
                'Inicio',
            ])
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
                    fgColor: '#B8CCE4',
                },
            });


        // -----Fecha de Finalización---------------------------------------------------------------------------------------

        ws.cell(6, 23, 8, 23, true)
            .string([{
                color: '#000000',
                size: 8,
                name: 'Arial',
                bold: true,
                // underline: true,
                // italics: true,
            },
                'Fecha de',
                ' ',
                'Finalización',
            ])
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
                    fgColor: '#B8CCE4',
                },
            });



        // ----------------------------------------TUTOR------------Fin de la segunda parte ----TUTOR---------------------------

        // -------------------INICIO--------ROW GRUPO-------------thePeriod, theGroups------------------------------------------------------------------------


        let theRow0011 = 9;
        let theRow0012 = 10;
        let theRow0013 = 11;
        let theRow0014 = 12;
        let theRow0015 = 13;

        let theRow0Num01 = 0;

        // const users01 = [{}, {}, {}, {}, {}, {}, {}, {}, {}, {}];

        await theGroups.forEach(async (user, index) => {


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
                        size: 10,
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
                            style: 'thin',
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
                            style: 'thin',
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
                            style: 'thin',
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }
                    }
                });

            // ----------------------------------------theGroups----user, index-------------------------------------------------

            // -------------------------inicio columna cedula de los estudiantes ----------------------------------
            ws.cell(theRow0011, 3)
                .string(user.estudiantes[0] ? ` ${user.estudiantes[0].cedula}` : '')
                .style({
                    font:
                    {
                        size: 10,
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

            ws.cell(theRow0012, 3)
                .string(user.estudiantes[1] ? ` ${user.estudiantes[1].cedula}` : '')
                .style({
                    font:
                    {
                        size: 10,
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
                .string(user.estudiantes[2] ? ` ${user.estudiantes[2].cedula}` : '')
                .style({
                    font:
                    {
                        size: 10,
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
                .string(user.estudiantes[3] ? ` ${user.estudiantes[3].cedula}` : '')
                .style({
                    font:
                    {
                        size: 10,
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
                .string(user.estudiantes[4] ? `  ${user.estudiantes[4].cedula}` : '')
                .style({
                    font:
                    {
                        size: 10,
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

            // -------------------------fin columna cedula de los estudiantes ----------------------------------

            // --------------------------inicio columna nombre - apellido de los estudiantes------------------------------------------------------------


            ws.cell(theRow0011, 4)
                .string(user.estudiantes[0] ? `${user.estudiantes[0].apellido.toUpperCase()} ${user.estudiantes[0].nombre.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(theRow0012, 4)
                .string(user.estudiantes[1] ? `${user.estudiantes[1].apellido.toUpperCase()} ${user.estudiantes[1].nombre.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(theRow0013, 4)
                .string(user.estudiantes[2] ? `${user.estudiantes[2].apellido.toUpperCase()} ${user.estudiantes[2].nombre.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(theRow0014, 4)
                .string(user.estudiantes[3] ? `${user.estudiantes[3].apellido.toUpperCase()} ${user.estudiantes[3].nombre.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(theRow0015, 4)
                .string(user.estudiantes[4] ? `${user.estudiantes[4].apellido.toUpperCase()} ${user.estudiantes[4].nombre.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }
                    }
                });

            // --------------------------fin columna nombre - apellido de los estudiantes------------------------------------------------------------
            // --------------------------inicio columna sexo de los estudiantes---------------------------------------------------------------------

            // ---------------------------MMMMMMMM-------------------------

            ws.cell(theRow0011, 5)
                .string(user.estudiantes[0] && user.estudiantes[0].sexo.toUpperCase() == "M" ? `${user.estudiantes[0].sexo.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(theRow0012, 5)
                .string(user.estudiantes[1] && user.estudiantes[1].sexo.toUpperCase() == "M" ? `${user.estudiantes[1].sexo.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(theRow0013, 5)
                .string(user.estudiantes[2] && user.estudiantes[2].sexo.toUpperCase() == "M" ? `${user.estudiantes[2].sexo.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(theRow0014, 5)
                .string(user.estudiantes[3] && user.estudiantes[3].sexo.toUpperCase() == "M" ? `${user.estudiantes[3].sexo.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(theRow0015, 5)
                .string(user.estudiantes[4] && user.estudiantes[4].sexo.toUpperCase() == "M" ? `${user.estudiantes[4].sexo.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }
                    }
                });

            // ---------------------------------------FFFFFFFFF---------------------------------

            ws.cell(theRow0011, 6)
                .string(user.estudiantes[0] && user.estudiantes[0].sexo.toUpperCase() == "F" ? `${user.estudiantes[0].sexo.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(theRow0012, 6)
                .string(user.estudiantes[1] && user.estudiantes[1].sexo.toUpperCase() == "F" ? `${user.estudiantes[1].sexo.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(theRow0013, 6)
                .string(user.estudiantes[2] && user.estudiantes[2].sexo.toUpperCase() == "F" ? `${user.estudiantes[2].sexo.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(theRow0014, 6)
                .string(user.estudiantes[3] && user.estudiantes[3].sexo.toUpperCase() == "F" ? `${user.estudiantes[3].sexo.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'thin',
                            color: '#000000'
                        }
                    }
                });

            ws.cell(theRow0015, 6)
                .string(user.estudiantes[4] && user.estudiantes[4].sexo.toUpperCase() == "F" ? `${user.estudiantes[4].sexo.toUpperCase()}` : '')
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
                            style: 'thin',
                            color: '#000000'
                        },
                        bottom: {
                            style: 'medium',
                            color: '#000000'
                        }
                    }
                });


            // --------------------------fin columna sexo de los estudiantes---------------------------------------------------------------------

            // ---------------------------inicio datos del proyecto----------------------------------------------------------------------
            // ---------------------------inicio columna titulo de proyecto----------------------------------------------------------------------

            ws.cell(theRow0011, 7, theRow0015, 7, true)
                .string(user.proyecto ? `${user.proyecto.titulo.toUpperCase()}` : '')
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

            // ---------------------------fin columna titulo de proyecto----------------------------------------------------------------------

            // ---------------------------inicio columna numero de expediente--------------------------------------------------------------------

            ws.cell(theRow0011, 8, theRow0015, 8, true)
                .string('')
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
            // ---------------------------fin columna numero de expediente--------------------------------------------------------------------

            // ---------------------------inicio tutor academinco-----------------------------------------------------------------------

            ws.cell(theRow0011, 9, theRow0015, 9, true)
                .string(user.docente ? `${user.docente.apellido.toUpperCase()} ${user.docente.nombre.toUpperCase()}` : '')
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

            // ---------------------------fin tutor academinco-----------------------------------------------------------------------

            // ---------------------------inicio tutor comunitario nombre apellido--------------------------------------------------------

            ws.cell(theRow0011, 10, theRow0015, 10, true)
                .string(user.tutor ? `${user.tutor.apellido.toUpperCase()} ${user.tutor.nombre.toUpperCase()}` : '')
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

            // ---------------------------fin tutor comunitario nombre apellido--------------------------------------------------------

            // ----------------------------inicio tutor comunitario telefono-------------------------------------------------------------------

            ws.cell(theRow0011, 11, theRow0015, 11, true)
                .string(user.tutor ? `${user.tutor.telefono}` : '')
                .style({
                    font:
                    {
                        size: 8,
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

            // ----------------------------fin tutor comunitario telefono-------------------------------------------------------------------

            // -----------------------------inicio consejo comunal------------------------------------------------------------------

            ws.cell(theRow0011, 12, theRow0015, 12, true)
                .string(user.consejoComunal ? `${user.consejoComunal.nombre}` : '')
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

            // -----------------------------fin consejo comunal------------------------------------------------------------------

            // ------------------------------inicio tipo de proyecto-----------------------------------------------------------------

            ws.cell(theRow0011, 13, theRow0015, 13, true)
                .string(user.tipoProyecto ? `${user.tipoProyecto.nombre}` : '')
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

            // ------------------------------fin tipo de proyecto-----------------------------------------------------------------

            // ------------------------------inicio Producto o Servicio del Proyecto-----------------------------------------------------------------

            ws.cell(theRow0011, 14, theRow0015, 14, true)
                .string(user.proyecto ? `${user.proyecto.producto}` : '')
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

            // ------------------------------fin Producto o Servicio del Proyecto-----------------------------------------------------------------

            // -------------------------------inicio Línea de Investigación----------------------------------------------------------------

            ws.cell(theRow0011, 15, theRow0015, 15, true)
                .string(user.lineaInvestigacion ? `${user.lineaInvestigacion.nombre}` : '')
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

            // -------------------------------fin Línea de Investigación----------------------------------------------------------------
            // ---------------------------fin datos del proyecto----------------------------------------------------------------------

            // -------------------------------inicio COMUNIDAD ATENDIDA----------------------------------------------------------------
            // -------------------------------inicio nombre COMUNIDAD ATENDIDA----------------------------------------------------------------

            ws.cell(theRow0011, 16, theRow0015, 16, true)
                .string(user.comunidad ? `${user.comunidad.nombre}` : '')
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

            // -------------------------------fin nombre COMUNIDAD ATENDIDA----------------------------------------------------------------

            // -------------------------------inicio Parroquia----------------------------------------------------------------

            ws.cell(theRow0011, 17, theRow0015, 17, true)
                .string(user.parroquia ? `${user.parroquia.nombre}` : '')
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

            // -------------------------------fin Parroquia----------------------------------------------------------------

            // ------------------------------inicio Municipio-----------------------------------------------------------------

            ws.cell(theRow0011, 18, theRow0015, 18, true)
                .string(user.municipio ? `${user.municipio.nombre}` : '')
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

            // ------------------------------fin Municipio-----------------------------------------------------------------

            // ------------------------------inicio Status-----------------------------------------------------------------

            ws.cell(theRow0011, 19, theRow0015, 19, true)
                .string(user.proyecto ? `${user.proyecto.estatus}` : '')
                .style({
                    font:
                    {
                        size: 10,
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


            // ------------------------------fin Status-----------------------------------------------------------------

            // ------------------------------inicio observaciones-----------------------------------------------------------------

            ws.cell(theRow0011, 20, theRow0015, 20, true)
                .string(user.proyecto && user.proyecto.observaciones != null ? `${user.proyecto.observaciones}` : '')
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

            // ------------------------------fin observaciones-----------------------------------------------------------------

            // ------------------------------inicio Número de Beneficiarios-----------------------------------------------------------------

            ws.cell(theRow0011, 21, theRow0015, 21, true)
                .string(user.proyecto && user.proyecto.n_beneficiarios != null ? `${user.proyecto.n_beneficiarios}` : '')
                .style({
                    font:
                    {
                        size: 11,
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

            // ------------------------------fin Número de Beneficiarios-----------------------------------------------------------------

            // ------------------------------inicio Fecha de Inicio-----------------------------------------------------------------

            ws.cell(theRow0011, 22, theRow0015, 22, true)
                .string(user.proyecto ? `${moment(user.proyecto.fecha_inicio).format("YYYY-MM-DD")}` : '')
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

            // ------------------------------fin Fecha de Inicio-----------------------------------------------------------------

            // ------------------------------inicio Fecha de Finalización-----------------------------------------------------------------

            ws.cell(theRow0011, 23, theRow0015, 23, true)
                .string(user.proyecto && user.proyecto.fecha_fin != null ? `${moment(user.proyecto.fecha_fin).format("YYYY-MM-DD")}` : '')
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

            // ------------------------------fin Fecha de Finalización-----------------------------------------------------------------


        });


        // -------------------FIN--------ROW GRUPO-------------------------------------------------------------------------------------

        wb.write('excel.xlsx', res);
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

