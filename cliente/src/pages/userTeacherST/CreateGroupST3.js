import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import dataApiUptosContext from "../../contexts/dataApiUptos/dataApiUptosContext";
import groupContext from "../../contexts/groupST/groupContext";

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import { ComponentSelect } from '../../components/atoms/ComponentSelect';
import { ComponentInput } from '../../components/atoms/ComponentInput';
import { DataTable } from '../../components/organisms/DataTable';
import { StudentModal } from '../../components/organisms/StudentModal';

const CreateGroupST3 = () => {

    const navigate = useNavigate();
    const MySwal = withReactContent(Swal);

    const DataApiUptosContext = useContext(dataApiUptosContext);
    const {
        getPeriod, getMentionPlans, getPlanSubjects, getPlanModules,
        getPlannedSections, getSections, getSectionStudents,
        periodo, plan, materia, modulo, docente, seccion, sectionStudents, dataSectionStudents
    } = DataApiUptosContext;

    const GroupContext = useContext(groupContext);
    const { createGroup, editGroup, clearGroupVariableDataWithoutProject, aGroupWithoutAProject } = GroupContext;

    const [editData, changeEditData] = useState({ campo: aGroupWithoutAProject, valido: true });
    const [withTrySectionStudents, changeWithTrySectionStudents] = useState(false);

    const [selectedPlan, changeSelectedPlan] = useState({ campo: null, valido: null });
    const [selectedPeriodo, changeSelectedPeriodo] = useState({ campo: null, valido: null });
    const [selectedMateria, changeSelectedMateria] = useState({ campo: null, valido: null });
    const [selectedDocente, changeSelectedDocente] = useState({ campo: null, valido: null });
    const [selectedSeccion, changeSelectedSeccion] = useState({ campo: null, valido: null });

    const [groupMembers, changeGroupMembers] = useState({ members: [], dataBody: null });
    const [datoModal, changeDatoModal] = useState(false);
    const [theDataModal, changeTheDataModal] = useState(false);

    const [activeSelection, changeActiveSelection] = useState({ plan: false, periodo: true, materia: true, docente: true, seccion: true });

    const [deleteData, changeDeleteData] = useState(false);
    const [iputEmail1, changeIputEmail1] = useState({ campo: null, valido: null });
    const [inputPhone1, changeInputPhone1] = useState({ campo: null, valido: null });
    const [iputEmail2, changeIputEmail2] = useState({ campo: null, valido: null });
    const [inputPhone2, changeInputPhone2] = useState({ campo: null, valido: null });
    const [iputEmail3, changeIputEmail3] = useState({ campo: null, valido: null });
    const [inputPhone3, changeInputPhone3] = useState({ campo: null, valido: null });


    useEffect(() => {

        if (!!editData.campo) {

            if (editData.valido === true) {

                changeEditData({ ...editData, valido: false });

                // hago que el valor de aGroupWithoutAProject sea igual a null...
                clearGroupVariableDataWithoutProject();

                changeActiveSelection({ plan: true, periodo: true, materia: true, docente: true, seccion: true });

                MySwal.fire({
                    title: 'Cargando Datos',
                    confirmButtonColor: '#0138D0',
                    cancelButtonColor: '#A5060A',
                    allowOutsideClick: false,
                    showDenyButton: true,
                    denyButtonText: `Regresar`,
                    showConfirmButton: false,
                    didOpen: () => {
                        MySwal.showLoading();
                    }

                }).then((result) => {

                    if (result.isDenied) {
                        navigate("/teacher_st/groups");
                    }

                })

                filterSectionEstudiantes(editData.campo);

                functionLoadDataToEdit(editData.campo);
            }

            if (!!sectionStudents) {

                buildingTheData();

            }

        } else {

            if (activeSelection.periodo === true) {

                loadingPeriodosPlanes(true, 0);
            }

        }

        functionDataRecharge();
    }, [deleteData, withTrySectionStudents]);

    const loadingPeriodosPlanes = async (e, f) => {

        if (e === true) {

            MySwal.fire({
                title: 'Cargando planes',
                confirmButtonColor: '#0138D0',
                cancelButtonColor: '#A5060A',
                confirmButtonColor: '#0138D0',
                cancelButtonColor: '#A5060A',
                allowOutsideClick: false,
                showDenyButton: true,
                denyButtonText: `Regresar`,
                showConfirmButton: false,
                didOpen: () => {
                    MySwal.showLoading();
                }

            }).then((result) => {

                if (result.isDenied) {
                    navigate("/teacher_st/groups");
                }

            })

        }

        const theRes1 = await getPeriod();
        const theRes2 = await getMentionPlans();

        if (theRes1 !== true || theRes2 !== true) {

            if (f >= 5) {

                return false;

            } else {

                f++;

                loadingPeriodosPlanes(false, f);

            }

        } else {

            // fin del evento de carga esta se puede mejorar---- debo hacer lo una funcion aparte porque lo usu mucho
            let timerInterval
            MySwal.fire({
                title: 'Datos cargados con exito',
                showDenyButton: false,
                showConfirmButton: false,
                timer: 500,
                didOpen: () => {
                    MySwal.showLoading()
                },
                willClose: () => {
                    clearInterval(timerInterval)
                }
            })

            return true;

        }

    }

    const filterSelectionMateria = async (e) => {

        MySwal.fire({
            title: 'Cargando periodos',
            confirmButtonColor: '#0138D0',
            cancelButtonColor: '#A5060A',
            allowOutsideClick: false,
            showDenyButton: true,
            denyButtonText: `Regresar`,
            showConfirmButton: false,
            didOpen: () => {
                MySwal.showLoading();
            }

        }).then((result) => {

            if (result.isDenied) {
                navigate("/teacher_st/groups");
            }

        })

        const loading = async (f) => {

            const theR = await getPlanSubjects(e);
            // getPeriod();

            if (theR === true) {

                // fin del evento de carga esta se puede mejorar---- debo hacer lo una funcion aparte porque lo usu mucho
                let timerInterval
                MySwal.fire({
                    title: 'Datos cargados con exito',
                    showDenyButton: false,
                    showConfirmButton: false,
                    timer: 500,
                    didOpen: () => {
                        MySwal.showLoading()
                    },
                    willClose: () => {
                        clearInterval(timerInterval)
                    }
                })

                changeActiveSelection({ plan: false, periodo: false, materia: true, docente: true, seccion: true });
                changeGroupMembers({ members: [], dataBody: null });
                changeTheDataModal(false);

                changeSelectedPeriodo({ campo: 0, valido: null });
                changeSelectedMateria({ campo: 0, valido: null });
                changeSelectedDocente({ campo: 0, valido: null });
                changeSelectedSeccion({ campo: 0, valido: null });

                functionDataRecharge();

            } else {

                if (f >= 5) {

                    return false;

                } else {

                    f++;

                    loading(f);
                }

            }



        }

        loading(0);

    }

    const activeSelecOption = () => {

        changeActiveSelection({ plan: false, periodo: false, materia: false, docente: true, seccion: true });
        changeGroupMembers({ members: [], dataBody: null });
        changeTheDataModal(false);

        changeSelectedMateria({ campo: 0, valido: null });
        changeSelectedDocente({ campo: 0, valido: null });
        changeSelectedSeccion({ campo: 0, valido: null });

        functionDataRecharge();
    }

    const filterSelectionPlannedSections = async (e) => {

        // console.log(e)
        const theArray = { "modulo": "", "periodo": "" };

        const construtorArray = (e) => {

            for (const iterator of materia) {
                // console.log(iterator)

                if (iterator.id === e) {

                    // console.log("materia")
                    // console.log(iterator)
                    theArray.modulo = iterator.modulos[0].cod_uni_cirricularpnf;
                }
            }

            for (const iterator of periodo) {
                // console.log(iterator)

                if (iterator.id === selectedPeriodo.campo) {

                    // console.log("periodo")
                    // console.log(iterator.cod_per_academico)
                    theArray.periodo = iterator.cod_per_academico;
                }
            }

            return theArray;

        }


        const theResult = await construtorArray(e);

        MySwal.fire({
            title: 'Cargando Docente',
            confirmButtonColor: '#0138D0',
            cancelButtonColor: '#A5060A',
            allowOutsideClick: false,
            showDenyButton: true,
            denyButtonText: `Regresar`,
            showConfirmButton: false,
            didOpen: () => {
                MySwal.showLoading();
            }

        }).then((result) => {

            if (result.isDenied) {
                navigate("/teacher_st/groups");
            }

        })

        const loading = async (f) => {

            // console.log(theResult)
            const theR = await getPlannedSections(theResult);

            if (theR === true) {

                // fin del evento de carga esta se puede mejorar---- debo hacer lo una funcion aparte porque lo usu mucho
                let timerInterval
                MySwal.fire({
                    title: 'Datos cargados con exito',
                    showDenyButton: false,
                    showConfirmButton: false,
                    timer: 500,
                    didOpen: () => {
                        MySwal.showLoading()
                    },
                    willClose: () => {
                        clearInterval(timerInterval)
                    }
                })

                changeActiveSelection({ plan: false, periodo: false, materia: false, docente: false, seccion: true });
                changeGroupMembers({ members: [], dataBody: null });
                changeTheDataModal(false);

                changeSelectedDocente({ campo: 0, valido: null });
                changeSelectedSeccion({ campo: 0, valido: null });

                functionDataRecharge();

            } else {

                if (f >= 5) {

                    return false;

                } else {

                    f++;

                    loading(f);
                }

            }



        }

        loading(0);

    }

    const filterSelectionSection = async (e) => {

        const token = JSON.parse(localStorage.getItem('token'));

        const theArray = { "pin": "", "trayecto": "", "periodo": "", "plan": "" };

        const construtorArray = (e) => {

            for (const iterator of docente) {

                if (iterator.id === e) {

                    // console.log(iterator)

                    theArray.pin = iterator.cedula_empleado;
                }
            }

            for (const iterator of materia) {

                if (iterator.id === selectedMateria.campo) {

                    theArray.trayecto = iterator.cod_trayectopnf;
                }
            }

            for (const iterator of periodo) {

                if (iterator.id === selectedPeriodo.campo) {

                    theArray.periodo = iterator.cod_per_academico;
                }
            }

            for (const iterator of plan) {

                if (iterator.id === selectedPlan.campo) {

                    theArray.plan = selectedPlan.campo;
                }
            }

            return theArray;

        }

        const theResult = await construtorArray(e);
        // console.log(theResult)

        // aqui confirmo que el docente seleciono su seccion
        let pin1 = parseInt(token.cedula) + parseInt(token.cedula);
        let pin2 = parseInt(theResult.pin) + parseInt(theResult.pin);


        if (token.cedula == theResult.pin || pin1 === pin2) {

            MySwal.fire({
                title: 'Cargando secciones',
                confirmButtonColor: '#0138D0',
                cancelButtonColor: '#A5060A',
                allowOutsideClick: false,
                showDenyButton: true,
                denyButtonText: `Regresar`,
                showConfirmButton: false,
                didOpen: () => {
                    MySwal.showLoading();
                }

            }).then((result) => {

                if (result.isDenied) {
                    navigate("/teacher_st/groups");
                }

            })

            const loading = async (f) => {

                const theR = await getSections(theResult);

                if (theR === true) {

                    // fin del evento de carga esta se puede mejorar---- debo hacer lo una funcion aparte porque lo usu mucho
                    let timerInterval
                    MySwal.fire({
                        title: 'Datos cargados con exito',
                        showDenyButton: false,
                        showConfirmButton: false,
                        timer: 500,
                        didOpen: () => {
                            MySwal.showLoading()
                        },
                        willClose: () => {
                            clearInterval(timerInterval)
                        }
                    })

                    changeActiveSelection({ plan: false, periodo: false, materia: false, docente: false, seccion: false });
                    changeGroupMembers({ members: [], dataBody: null });
                    changeTheDataModal(false);

                    changeSelectedSeccion({ campo: 0, valido: null });

                    functionDataRecharge();

                } else {

                    if (f >= 5) {

                        return false;

                    } else {

                        f++;

                        loading(f);
                    }

                }



            }

            loading(0);

        } else {

            MySwal.fire({
                title: "Acceso denegado. ",
                text: "Solo puede selecionar la opcion donde aparece usted",
                confirmButtonColor: '#0138D0',
                cancelButtonColor: '#A5060A',
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "info",
                position: "bottom-end",
            });

            changeSelectedPlan({ ...selectedPlan, campo: 0, valido: null });
            changeSelectedPeriodo({ ...selectedPeriodo, campo: 0, valido: null });
            changeSelectedMateria({ ...selectedMateria, campo: 0, valido: null });
            changeSelectedDocente({ ...selectedDocente, campo: 0, valido: null });
            changeSelectedSeccion({ ...selectedSeccion, campo: 0, valido: null });

            changeActiveSelection({ ...activeSelection, plan: false, periodo: true, materia: true, docente: true, seccion: true });


        }

    }

    const filterSectionEstudiantes = async (e) => {

        const theArray = { "pin": "", "trayecto": "", "periodo": "", "plan": "", "seccion": "" };

        if (!!editData.campo) {

            theArray.pin = e.profesor.cedula;
            theArray.trayecto = e.trayecto;
            theArray.periodo = e.cod_per_academico;
            theArray.plan = e.plan.split(' ')[0];
            theArray.seccion = e.seccion;

            const loadingEdit0 = async (f) => {

                const r = await getSectionStudents(theArray);

                if (r == true) {

                    changeTheDataModal(true);

                    // fin del evento de carga
                    let timerInterval
                    MySwal.fire({
                        title: 'Datos cargados con exito',
                        showDenyButton: false,
                        showConfirmButton: false,
                        timer: 500,
                        didOpen: () => {
                            MySwal.showLoading()
                        },
                        willClose: () => {
                            clearInterval(timerInterval)
                        }
                    })

                    changeWithTrySectionStudents(!withTrySectionStudents);

                } else {

                    if (f >= 5) {

                        return false;

                    } else {

                        f++;

                        loadingEdit0(f);
                    }

                }

            }

            loadingEdit0(0);

        } else {

            const construtorArray = (e) => {

                for (const iterator of seccion) {

                    if (iterator.id === e) {

                        console.log(iterator)

                        theArray.seccion = iterator.id;
                    }
                }

                for (const iterator of docente) {

                    if (iterator.id === selectedDocente.campo) {

                        console.log(iterator)

                        theArray.pin = iterator.cedula_empleado;
                    }
                }

                for (const iterator of materia) {

                    if (iterator.id === selectedMateria.campo) {

                        theArray.trayecto = iterator.cod_trayectopnf;
                    }
                }

                for (const iterator of periodo) {

                    if (iterator.id === selectedPeriodo.campo) {

                        theArray.periodo = iterator.cod_per_academico;
                    }
                }

                for (const iterator of plan) {

                    if (iterator.id === selectedPlan.campo) {

                        theArray.plan = selectedPlan.campo;
                    }
                }

                return theArray;

            }

            const theResult = await construtorArray(e);
            // console.log(theResult)

            MySwal.fire({
                title: 'Cargando los estudiantes de la seccion',
                confirmButtonColor: '#0138D0',
                cancelButtonColor: '#A5060A',
                allowOutsideClick: false,
                showDenyButton: true,
                denyButtonText: `Regresar`,
                showConfirmButton: false,
                didOpen: () => {
                    MySwal.showLoading();
                }

            }).then((result) => {

                if (result.isDenied) {
                    navigate("/teacher_st/groups");
                }

            })

            const loading = async (f) => {

                const theR = await getSectionStudents(theResult);

                if (theR === true) {

                    // fin del evento de carga esta se puede mejorar---- debo hacer lo una funcion aparte porque lo usu mucho
                    let timerInterval
                    MySwal.fire({
                        title: 'Datos cargados con exito',
                        showDenyButton: false,
                        showConfirmButton: false,
                        timer: 500,
                        didOpen: () => {
                            MySwal.showLoading()
                        },
                        willClose: () => {
                            clearInterval(timerInterval)
                        }
                    })

                    changeTheDataModal(true);
                    functionDataRecharge();

                } else {

                    if (f >= 5) {

                        return false;

                    } else {

                        f++;

                        loading(f);
                    }

                }



            }

            loading(0);

        }

    }

    const dataTitle = [{ "title": "Cedula" }, { "title": "Nombre" }, { "title": "Apellido" }];
    const dataTitle2 = [{ "title": "Cedula" }, { "title": "Nombre" }, { "title": "Apellido" }];

    const dataBody = [
        {
            "state": "add",
            "id": 1,
            "data": [

                {

                    "data": ""
                },
                {

                    "data": ""
                },
                {

                    "data": ""
                },

            ]
        },

        {
            "state": "add",
            "id": 2,
            "data": [

                {

                    "data": ""
                },
                {

                    "data": ""
                },
                {

                    "data": ""
                },

            ]
        },

        {
            "state": "add",
            "id": 3,
            "data": [
                {

                    "data": ""
                },
                {

                    "data": ""
                },
                {

                    "data": ""
                },

            ]
        }

    ];

    // abre la modal para selecionar los estudiantes
    const functionAdd = () => {
        changeDatoModal(!datoModal)
    };

    //elimino un estudiante
    const functionDelete = async (e) => {

        const f1 = () => {

            let filteredLibraries = [];

            for (const element of groupMembers.dataBody) {

                if (element.state == "delete" && element.id == e.target.id) {

                    // console.log("en le lugar delete")
                    filteredLibraries = groupMembers.dataBody.filter((item) => item !== element);
                    // console.log(filteredLibraries)
                }

            }

            return filteredLibraries;

        }

        const f2 = () => {

            let filteredLibraries2 = [];

            for (const iterator of groupMembers.members) {

                if (iterator.id == e.target.id) {

                    // console.log("en le lugar delete222333")
                    filteredLibraries2 = groupMembers.members.filter((item) => item !== iterator)
                    // console.log(filteredLibraries2)

                }

            }

            return filteredLibraries2;
        }

        const filteredLibraries = await f1();
        const filteredLibraries2 = await f2();

        await changeGroupMembers({ ...groupMembers, members: filteredLibraries2, dataBody: validateRows(filteredLibraries) });

        await listingTheData();
        await functionDataRecharge();
        await changeDeleteData(!deleteData)
    };

    const alert2 = async (e) => {

        let content = groupMembers.members;

        if (!!e & e !== "modal") {

            const j = () => {

                for (const iterator of content) {

                    if (iterator.cedula === e) {
                        return true;
                    }
                }

            }

            let valido = await j();

            if (valido === true) {

                return MySwal.fire({
                    title: <p>El estudiante ya esta agregado. cédula <b>{e}</b></p>,
                    confirmButtonText: "Aceptar",
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true,
                    toast: true,
                    icon: "error",
                    position: "bottom-end",
                });


            } else {


                return MySwal.fire({
                    title: <p>El estudiante de cédula <b>{e}</b> ha sido agregado</p>,
                    confirmButtonText: "Aceptar",
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true,
                    toast: true,
                    icon: "info",
                    position: "bottom-end",
                });

            }


        }
    };

    const activeModal = (e) => {

        if (e === "cerrar") {
            changeDatoModal(false)
        } else {
            changeDatoModal(true)
        }
    }

    // agrego un estudiante
    const functionToAddStudent = async (e) => {

        alert2(e.target.id)

        let content = await groupMembers.members;

        for (const iterator of content) {
            if (iterator.cedula === e.target.id) {
                return false;
            }
        }

        const f = () => {

            for (const iterator of dataSectionStudents) {

                if (iterator.cedestudiante === e.target.id) {

                    content.push({ "id": "", "cedula": iterator.cedestudiante, "nombre": iterator.nomestudiante, "apellido": iterator.apeestudiante, "correo": "", "telefono": "" })
                }

            }

            return true;
        }

        // console.log(content.length)
        if (content.length >= 3) {

            // if(content.length === 3) {

            //     MySwal.fire({
            //         title: '¿Desea agregar un estudiante mas?',
            //         text: "El grupo ya tiene tres estudiantes, usted esta seguro de agregar el cuarto",
            //         icon: 'warning',
            //         showCancelButton: true,
            //         confirmButtonColor: '#0138D0',
            // cancelButtonColor: '#A5060A',
            //         confirmButtonText: 'Si, agregar'
            //       }).then((result) => {
            //         if (result.isConfirmed) {

            //             listingTheData(f());
            //         }
            //         else {
            //             return false;
            //         }
            //       })

            // } else {

            MySwal.fire({
                title: '!El grupo esta lleno!',
                text: "El grupo que esta creando alcanso el limite de integrantes",
                icon: 'info',
            })

            return false;
            // }

        } else {

            const res = await f();

            listingTheData(res);
        }

    };

    // cargo los datos para editar
    const functionLoadDataToEdit = async (e) => {

        let content = await groupMembers.members;
        let numberIterator = 0;

        const f = () => {

            for (const iterator of e.estudiantes) {

                let brand = true;

                for (const iterator2 of content) {

                    if (iterator2.cedula == iterator.cedula) {
                        brand = false;
                    }

                }

                if (brand === true) {

                    numberIterator++;

                    content.push({
                        "id": numberIterator,
                        "cedula": iterator.cedula,
                        "nombre": iterator.nombre,
                        "apellido": iterator.apellido,
                        "correo": iterator.correo,
                        "telefono": iterator.telefono
                    })

                }

            }

            return true;
        }

        const res = await f();

        await buildingTheData();

    };

    // Enumero y le dio un id a los objectos con los datos de los integrantes
    const listingTheData = async (e) => {

        let numberIterator = 0;

        const f = () => {

            for (const iterator of groupMembers.members) {

                numberIterator++;

                iterator.id = numberIterator;

            }

            return true;

        }

        const res = await f();

        if (e === true) {

            buildingTheData(res);
        } else {
            return true;
        }

    };

    // pinto los datos que pondre en la data table donde van los estudiante selecionados
    const buildingTheData = async () => {

        let array = [];
        let content = await groupMembers.members;
        let content2 = await sectionStudents;

        for (const iterator of content) {

            // console.log(groupMembers.members)

            for (let item of content2) {

                if (iterator.cedula == item.id) {

                    let element = {
                        "state": "delete",
                        "id": iterator.id,
                        "data": []
                    };

                    for (const j of item.data) {

                        element.data.push(j)
                    }

                    array.push(element)

                }

            }

        }

        changeGroupMembers({ ...groupMembers, dataBody: validateRows(array) });

    }

    // relleno los espacios y los preparo para añadir un estudiante
    const validateRows = (e) => {

        let rows = 3 - e.length;
        // console.log("rows")
        // console.log(rows)
        // console.log(e.length)

        let theId = 0;
        // 1 = 2
        if (rows === 1) {
            theId = 3;
        }
        // 2 = 1
        if (rows === 2) {
            theId = 2;
        }
        // 3 = 0
        if (rows === 3) {
            theId = 1;
        }
        // 0 = 3
        // if(rows === 0) {
        //     theId = 4;
        // }


        if (rows == 0) {
            console.log("if01")
            console.log("01")
            return e;
        } else {
            for (let index = 0; index < rows; index++) {

                e.push(
                    {
                        "state": "add",
                        "id": theId,
                        "data": [

                            {

                                "data": ""
                            },
                            {

                                "data": ""
                            },
                            {

                                "data": ""
                            },

                        ]
                    }
                )

                theId++;

            }


            return e;
        }
    }

    // cargo los datos el correo y el telefono
    const functionDataLoad = (e) => {
        // console.log(e.target)

        if (e.target.id === "email1" || e.target.id === "phone1") {

            if (e.target.id === "email1") {

                groupMembers.members[0].correo = e.target.value;

            } else {

                groupMembers.members[0].telefono = e.target.value;

            }

        }

        if (e.target.id === "email2" || e.target.id === "phone2") {

            if (e.target.id === "email2") {

                groupMembers.members[1].correo = e.target.value;

            } else {

                groupMembers.members[1].telefono = e.target.value;

            }

        }

        if (e.target.id === "email3" || e.target.id === "phone3") {

            if (e.target.id === "email3") {

                groupMembers.members[2].correo = e.target.value;

            } else {

                groupMembers.members[2].telefono = e.target.value;

            }

        }

    }

    // cuando se borra un estudiante recargo los datos del correo y el telefono
    const functionDataRecharge = async () => {

        await changeIputEmail1({ campo: "", valido: null });
        await changeInputPhone1({ campo: "", valido: null });
        await changeIputEmail2({ campo: "", valido: null });
        await changeInputPhone2({ campo: "", valido: null });
        await changeIputEmail3({ campo: "", valido: null });
        await changeInputPhone3({ campo: "", valido: null });

        let n = 1;

        if (groupMembers.members.length >= 1) {

            for (const iterator of groupMembers.members) {

                if (n === 1) {
                    await changeIputEmail1({ campo: iterator.correo, valido: null });
                    await changeInputPhone1({ campo: iterator.telefono, valido: null });
                }

                if (n === 2) {
                    await changeIputEmail2({ campo: iterator.correo, valido: null });
                    await changeInputPhone2({ campo: iterator.telefono, valido: null });
                }

                if (n === 3) {
                    await changeIputEmail3({ campo: iterator.correo, valido: null });
                    await changeInputPhone3({ campo: iterator.telefono, valido: null });
                }

                n++;

            }

        }

        return true;

    }

    //Envio los datos para guardar el grupo o editarlo
    const onSubmit = async () => {

        let content = await groupMembers.members;

        if (content.length > 0) {

            const data = { "professor": { "name": "", "surname": "", "id": "" }, "students": content, "trayecto": "", "seccion": "", "periodo": "", "cod_per_academico": "", "plan": "" }


            if (!!groupMembers.members[0]) {

                if (iputEmail1.campo === null || iputEmail1.campo === "") {

                    changeIputEmail1({ ...iputEmail1, valido: false });

                    MySwal.fire({
                        title: <p>El correo es un campo obligatorio #1 </p>,
                        confirmButtonText: "Aceptar",
                        showConfirmButton: false,
                        timer: 3000,
                        timerProgressBar: true,
                        toast: true,
                        icon: "info",
                        position: "bottom-end",
                    });

                    return false;

                }

                if (iputEmail1.valido === false) {

                    MySwal.fire({
                        title: <p>Introduzca un correo valido #1 </p>,
                        confirmButtonText: "Aceptar",
                        showConfirmButton: false,
                        timer: 3000,
                        timerProgressBar: true,
                        toast: true,
                        icon: "info",
                        position: "bottom-end",
                    });

                    return false;

                }

                if (inputPhone1.campo === "" || inputPhone1.campo === null) {

                    changeInputPhone1({ ...inputPhone1, valido: true });
                }

                if (inputPhone1.valido === false) {

                    MySwal.fire({
                        title: <p>Instrodusca un telefono valido #1. Telefono no obligatorio </p>,
                        confirmButtonText: "Aceptar",
                        showConfirmButton: false,
                        timer: 3000,
                        timerProgressBar: true,
                        toast: true,
                        icon: "info",
                        position: "bottom-end",
                    });

                    return false;
                }

            }

            if (!!groupMembers.members[1]) {

                if (iputEmail2.campo === null || iputEmail2.campo === "") {

                    changeIputEmail2({ ...iputEmail2, valido: false });

                    MySwal.fire({
                        title: <p>El correo es un campo obligatorio #2 </p>,
                        confirmButtonText: "Aceptar",
                        showConfirmButton: false,
                        timer: 3000,
                        timerProgressBar: true,
                        toast: true,
                        icon: "info",
                        position: "bottom-end",
                    });

                    return false;

                }

                if (iputEmail2.valido === false) {

                    MySwal.fire({
                        title: <p>Introduzca un correo valido #2 </p>,
                        confirmButtonText: "Aceptar",
                        showConfirmButton: false,
                        timer: 3000,
                        timerProgressBar: true,
                        toast: true,
                        icon: "info",
                        position: "bottom-end",
                    });

                    return false;
                }

                if (inputPhone2.campo === "" || inputPhone2.campo === null) {

                    changeInputPhone2({ ...inputPhone2, valido: true });
                }

                if (inputPhone2.valido === false) {

                    MySwal.fire({
                        title: <p>Instrodusca un telefono valido #2. Telefono no obligatorio </p>,
                        confirmButtonText: "Aceptar",
                        showConfirmButton: false,
                        timer: 3000,
                        timerProgressBar: true,
                        toast: true,
                        icon: "info",
                        position: "bottom-end",
                    });

                    return false;
                }

            }

            if (!!groupMembers.members[2]) {

                if (iputEmail3.campo === null || iputEmail3.campo === "") {

                    changeIputEmail3({ ...iputEmail3, valido: false });

                    MySwal.fire({
                        title: <p>El correo es un campo obligatorio #3 </p>,
                        confirmButtonText: "Aceptar",
                        showConfirmButton: false,
                        timer: 3000,
                        timerProgressBar: true,
                        toast: true,
                        icon: "info",
                        position: "bottom-end",
                    });

                    return false;

                }

                if (iputEmail3.valido === false) {

                    MySwal.fire({
                        title: <p>Introduzca un correo valido #3 </p>,
                        confirmButtonText: "Aceptar",
                        showConfirmButton: false,
                        timer: 3000,
                        timerProgressBar: true,
                        toast: true,
                        icon: "info",
                        position: "bottom-end",
                    });

                    return false;

                }

                if (inputPhone3.campo === "" || inputPhone3.campo === null) {

                    changeInputPhone3({ ...inputPhone3, valido: true });
                }

                if (inputPhone3.valido === false) {

                    MySwal.fire({
                        title: <p>Instrodusca un telefono valido #3. Telefono no obligatorio </p>,
                        confirmButtonText: "Aceptar",
                        showConfirmButton: false,
                        timer: 3000,
                        timerProgressBar: true,
                        toast: true,
                        icon: "info",
                        position: "bottom-end",
                    });

                    return false;
                }

            }

            // Parte final antes de guardar
            if (!!editData.campo) {

                const dataEdit = {
                    "id": editData.campo.id,
                    "addStudents": [],
                    "deleteStudents": [],
                    "editStudents": []
                }

                const ed = () => {


                    // selecionar los estudiantes a editar
                    for (const iterator of editData.campo.estudiantes) {

                        // let brand = true;

                        for (const iterator2 of content) {

                            if (iterator.cedula === iterator2.cedula) {

                                dataEdit.editStudents.push(iterator2)
                            }

                        }

                    }

                    // agregar estudiante
                    for (const iterator of content) {

                        let brand = true;

                        for (const iterator2 of editData.campo.estudiantes) {

                            if (iterator.cedula === iterator2.cedula) {

                                brand = false;
                            }

                        }

                        if (brand === true) {
                            dataEdit.addStudents.push(iterator)
                        }

                    }

                    // eliminar estudiante
                    for (const iterator of editData.campo.estudiantes) {

                        let brand = true;
                        // let theEstudiante = { length: 0, brand: true};

                        for (const iterator2 of content) {

                            if (iterator.cedula === iterator2.cedula) {

                                brand = false;
                            }

                        }

                        if (brand === true) {
                            dataEdit.deleteStudents.push(iterator)
                        }

                    }


                    return true;
                }

                if (ed() === true) {
                    // console.log(dataEdit);

                    const r = await editGroup(dataEdit);

                    if (r === true) {

                        navigate("/teacher_st/groups");
                    }

                }


            } else {

                const f = () => {

                    for (const iterator of materia) {

                        if (iterator.cod_materia === selectedMateria.campo) {
                            data.trayecto = iterator.cod_trayectopnf;
                        }

                    }

                    for (const iterator of docente) {

                        if (iterator.cedula_empleado === selectedDocente.campo) {
                            data.professor.name = iterator.nombre_empleado;
                            data.professor.surname = iterator.apellido_empleado;
                            data.professor.id = iterator.cedula_empleado;
                            data.seccion = iterator.seccion;
                        }

                    }

                    for (const iterator of periodo) {

                        if (iterator.id === selectedPeriodo.campo) {

                            data.periodo = iterator.per_academicopnf;
                            data.cod_per_academico = iterator.cod_per_academico;

                        }

                    }

                    for (const iterator of plan) {

                        if (iterator.id === selectedPlan.campo) {

                            data.plan = iterator.option;

                        }

                    }

                    return true;
                }

                if (f() === true) {

                    const r = await createGroup(data);

                    if (r === true) {

                        navigate("/teacher_st/groups");
                    }

                }

            }

        } else {

            MySwal.fire({
                title: '!El grupo esta vacío!',
                text: "El grupo que esta creando debe de tener al menos un integrante",
                icon: 'info',
            })

            return false;

        }

    }

    const expresiones = {
        email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
        phone: /^[0-9]{11,11}$/, // numeros
    }

    return (

        <Col className="">
            <Row>
                <Col className='shadow py-4 px-5 secondary_b'>
                    {/* titulo */}
                    <Row>
                        <h2>{!!editData.campo && editData.campo !== null ? "Editar un grupo" : "Crear un grupo"}</h2>
                    </Row>
                    {/* primera parte del formulario */}
                    <Row className='ps-3 pt-3 pb-2'>
                        <Col>
                            <ComponentSelect
                                textLabel="Plan"
                                name="plan"
                                title="plan"
                                style="inputSelect"
                                option={plan}
                                estado={selectedPlan}
                                cambiarEstado={changeSelectedPlan}
                                changeFunction={filterSelectionMateria}
                                disabled={activeSelection.plan}
                            />
                        </Col>
                        <Col>
                            <ComponentSelect
                                textLabel="Periodos"
                                name="periodo"
                                title="periodo"
                                style="inputSelect"
                                option={periodo}
                                estado={selectedPeriodo}
                                cambiarEstado={changeSelectedPeriodo}
                                changeFunction={activeSelecOption}
                                disabled={activeSelection.periodo}
                            />
                        </Col>
                        <Col>
                            <ComponentSelect
                                textLabel="Materia"
                                name="materia"
                                title="materia"
                                style="inputSelect"
                                option={materia}
                                estado={selectedMateria}
                                cambiarEstado={changeSelectedMateria}
                                changeFunction={filterSelectionPlannedSections}
                                disabled={activeSelection.materia}
                            />
                        </Col>
                    </Row>

                    <Row className='ps-3 pb-3'>
                        <Col>
                            <ComponentSelect
                                textLabel="Docente"
                                name="docente"
                                title="docente"
                                style="inputSelect"
                                option={docente}
                                estado={selectedDocente}
                                cambiarEstado={changeSelectedDocente}
                                changeFunction={filterSelectionSection}
                                disabled={activeSelection.docente}
                            />
                        </Col>
                        <Col>
                            <ComponentSelect
                                textLabel="Secciones"
                                name="seccion"
                                title="seccion"
                                style="inputSelect"
                                option={seccion}
                                estado={selectedSeccion}
                                cambiarEstado={changeSelectedSeccion}
                                changeFunction={filterSectionEstudiantes}
                                disabled={activeSelection.seccion}
                            />
                        </Col>
                        <Col>

                        </Col>
                    </Row>

                    {/* tercera parte del formulario */}

                    <Row className='ps-3 py-3'>

                        <Col className=''>
                            <Row>
                                <Col><h5>Integrantes del grupo socio tecnológico</h5></Col>
                            </Row>
                            <Row className='p-3'>
                                <DataTable
                                    dataTitle={dataTitle}
                                    dataBody={groupMembers.dataBody ? groupMembers.dataBody : dataBody}
                                    functionAdd={functionAdd}
                                    functionDelete={functionDelete}
                                />
                            </Row>
                            <Row className='p-3'>

                                <Col>
                                    <h6>De: {!!groupMembers.members[0] ? `${groupMembers.members[0].nombre.split(' ')[0]} ${groupMembers.members[0].apellido.split(' ')[0]}` : null}</h6>

                                    <ComponentInput
                                        textLabel="Correo 1"
                                        name="email1"
                                        style="input"
                                        bootStrap="form-control"
                                        estado={iputEmail1}
                                        cambiarEstado={changeIputEmail1}
                                        changeFunction={functionDataLoad}
                                        disabled={!!groupMembers.members[0] ? false : true}
                                        expresionRegular={expresiones.email}
                                    />

                                    <ComponentInput
                                        textLabel="Teléfono 1"
                                        name="phone1"
                                        style="input"
                                        bootStrap="form-control"
                                        estado={inputPhone1}
                                        cambiarEstado={changeInputPhone1}
                                        changeFunction={functionDataLoad}
                                        disabled={!!groupMembers.members[0] ? false : true}
                                        expresionRegular={expresiones.phone}
                                    />
                                </Col>

                                <Col>
                                    <h6>De: {!!groupMembers.members[1] ? `${groupMembers.members[1].nombre.split(' ')[0]} ${groupMembers.members[1].apellido.split(' ')[0]}` : null}</h6>

                                    <ComponentInput
                                        textLabel="Correo 2"
                                        name="email2"
                                        style="input"
                                        bootStrap="form-control"
                                        estado={iputEmail2}
                                        cambiarEstado={changeIputEmail2}
                                        changeFunction={functionDataLoad}
                                        disabled={!!groupMembers.members[1] ? false : true}
                                        expresionRegular={expresiones.email}
                                    />

                                    <ComponentInput
                                        textLabel="Teléfono 2"
                                        name="phone2"
                                        style="input"
                                        bootStrap="form-control"
                                        estado={inputPhone2}
                                        cambiarEstado={changeInputPhone2}
                                        changeFunction={functionDataLoad}
                                        disabled={!!groupMembers.members[1] ? false : true}
                                        expresionRegular={expresiones.phone}
                                    />
                                </Col>

                                <Col>
                                    <h6>De: {!!groupMembers.members[2] ? `${groupMembers.members[2].nombre.split(' ')[0]} ${groupMembers.members[2].apellido.split(' ')[0]}` : null}</h6>

                                    <ComponentInput
                                        textLabel="Correo 3"
                                        name="email3"
                                        style="input"
                                        bootStrap="form-control"
                                        estado={iputEmail3}
                                        cambiarEstado={changeIputEmail3}
                                        changeFunction={functionDataLoad}
                                        disabled={!!groupMembers.members[2] ? false : true}
                                        expresionRegular={expresiones.email}
                                    />

                                    <ComponentInput
                                        textLabel="Teléfono 3"
                                        name="phone3"
                                        style="input"
                                        bootStrap="form-control"
                                        estado={inputPhone3}
                                        cambiarEstado={changeInputPhone3}
                                        changeFunction={functionDataLoad}
                                        disabled={!!groupMembers.members[2] ? false : true}
                                        expresionRegular={expresiones.phone}
                                    />
                                </Col>

                            </Row>


                            <Row className='p-3'>
                                <Col></Col>
                                <Col></Col>
                                <Col className='d-grid'>
                                    <Button variant="none" onClick={onSubmit} className="tertiary_b button_1" >
                                        {!!editData.campo && editData.campo !== null ? "Editar grupo" : "Crear grupo"}
                                    </Button>
                                </Col>
                            </Row>

                        </Col>

                    </Row>
                </Col>
            </Row>

            {/* Esta es la modal que carga los datos de los estudiantes */}
            {datoModal === false ? null : <StudentModal
                activeModal={activeModal}
                functionToAdd={functionToAddStudent}
                dataBody={theDataModal === true ? sectionStudents : []}
                dataTitle={dataTitle2}

            />}

        </Col>

    );

}

export { CreateGroupST3 };
