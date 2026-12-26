import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import theOptionsContext from "../../contexts/theOptions/theOptionsContext";
import projectDefendingContext from "../../contexts/projectDefendingST/projectDefendingContext";

import { ComponentSelect } from '../../components/atoms/ComponentSelect';
import { ComponentInput } from '../../components/atoms/ComponentInput';
import { ComponentFile2 } from '../../components/atoms/ComponentFile2';
import { ComponentTextarea } from '../../components/atoms/ComponentTextarea';

import { baseDeRol } from "./roles";


const RegistrarProyectoCompletoST = ({ rol = "admin" }) => {

    const base = baseDeRol(rol, "st");

    const MySwal = withReactContent(Swal);
    const navigate = useNavigate();

    const ProjectDefendingContext = useContext(projectDefendingContext);
    const { saveADefenseFile, newIdForProjectST, registerCompleteProjectST } = ProjectDefendingContext;

    const TheOptionsContext = useContext(theOptionsContext);
    const {
        getMunicipalities, getParishes, getCommunity, getTypeProjects,
        getLineResearch, createCommunity, editCommunity, getCommunalCouncil,
        createCommunalCouncil, editCommunalCouncil, getMethodology, createMethodology,
        editMethodology, allMunicipalities, allParishes, allTypeProjects,
        allLineResearch, dataCommunity, dataCommunalCouncil, dataMethodology
    } = TheOptionsContext;


    // ----------------Inicio Grupo----------------------------------------

    const [inputPlan, changeInputPlan] = useState({ campo: null, valido: null });
    const [inputPeriodo, changeInputPeriodo] = useState({ campo: null, valido: null });
    const [inputTrayecto, changeInputTrayecto] = useState({ campo: null, valido: null });
    const [inputSeccion, changeInputSeccion] = useState({ campo: null, valido: null });

    const [inputDocenteName, changeInputDocenteName] = useState({ campo: null, valido: null });
    const [inputDocenteSurname, changeInputDocenteSurname] = useState({ campo: null, valido: null });
    const [inputDocenteIdentificationCard, changeInputDocenteIdentificationCard] = useState({ campo: null, valido: null });
    const [inputDocenteEmail, changeInputDocenteEmail] = useState({ campo: null, valido: null });
    const [inputDocentePhone, changeInputDocentePhone] = useState({ campo: null, valido: null });

    // numero de integrantes
    const [selectGroup, changeSelectGroup] = useState({ campo: null, valido: null });

    const theOption = [
        { "id": 1, "option": "1 integrante" },
        { "id": 2, "option": "2 integrantes" },
        { "id": 3, "option": "3 integrantes" },
        { "id": 4, "option": "4 integrantes" },
        { "id": 5, "option": "5 integrantes" }
    ]

    const optionVeredicto = [
        { "id": "APROBADO", "option": "APROBADO" },
        { "id": "REPROBADO", "option": "REPROBADO" }
    ];

    // Primer integrante
    const [inputName1, changeInputName1] = useState({ campo: null, valido: null });
    const [inputSurname1, changeInputSurname1] = useState({ campo: null, valido: null });
    const [inputIdentificationCard1, changeInputIdentificationCard1] = useState({ campo: null, valido: null });
    const [inputEmail1, changeInputEmail1] = useState({ campo: null, valido: null });
    const [inputPhone1, changeInputPhone1] = useState({ campo: null, valido: null });
    const [selectVeredicto1, changeSelectVeredicto1] = useState({ campo: null, valido: null });

    // Segundo integrante
    const [inputName2, changeInputName2] = useState({ campo: null, valido: null });
    const [inputSurname2, changeInputSurname2] = useState({ campo: null, valido: null });
    const [inputIdentificationCard2, changeInputIdentificationCard2] = useState({ campo: null, valido: null });
    const [inputEmail2, changeInputEmail2] = useState({ campo: null, valido: null });
    const [inputPhone2, changeInputPhone2] = useState({ campo: null, valido: null });
    const [selectVeredicto2, changeSelectVeredicto2] = useState({ campo: null, valido: null });


    // Tercer integrante
    const [inputName3, changeInputName3] = useState({ campo: null, valido: null });
    const [inputSurname3, changeInputSurname3] = useState({ campo: null, valido: null });
    const [inputIdentificationCard3, changeInputIdentificationCard3] = useState({ campo: null, valido: null });
    const [inputEmail3, changeInputEmail3] = useState({ campo: null, valido: null });
    const [inputPhone3, changeInputPhone3] = useState({ campo: null, valido: null });
    const [selectVeredicto3, changeSelectVeredicto3] = useState({ campo: null, valido: null });


    // Cuarto integrante
    const [inputName4, changeInputName4] = useState({ campo: null, valido: null });
    const [inputSurname4, changeInputSurname4] = useState({ campo: null, valido: null });
    const [inputIdentificationCard4, changeInputIdentificationCard4] = useState({ campo: null, valido: null });
    const [inputEmail4, changeInputEmail4] = useState({ campo: null, valido: null });
    const [inputPhone4, changeInputPhone4] = useState({ campo: null, valido: null });
    const [selectVeredicto4, changeSelectVeredicto4] = useState({ campo: null, valido: null });

    // Quinto integrante
    const [inputName5, changeInputName5] = useState({ campo: null, valido: null });
    const [inputSurname5, changeInputSurname5] = useState({ campo: null, valido: null });
    const [inputIdentificationCard5, changeInputIdentificationCard5] = useState({ campo: null, valido: null });
    const [inputEmail5, changeInputEmail5] = useState({ campo: null, valido: null });
    const [inputPhone5, changeInputPhone5] = useState({ campo: null, valido: null });
    const [selectVeredicto5, changeSelectVeredicto5] = useState({ campo: null, valido: null });


    // ----------------Fin Grupo----------------------------------------


    // ----------------Inicio Ubicacion----------------------------------------

    // Ubicacion del proyecto
    const [selectMunicipio, changeSelectMunicipio] = useState({ campo: null, valido: null });

    const [selectParroquia, changeSelectParroquia] = useState({ campo: null, valido: null });
    const [optionParroquia, changeOptionParroquia] = useState([]);

    const [selectComunidad, changeSelectComunidad] = useState({ campo: null, valido: null });
    const [selectConsejoComunal, changeSelectConsejoComunal] = useState({ campo: null, valido: null });

    const [activeSelection, changeActiveSelection] = useState({ municipio: false, parroquia: true, comunidad: true, consejoComunal: true });

    // ----------------Fin Ubicacion----------------------------------------


    // ----------------Inicio tutor comunidad----------------------------------------

    // Tutor comunitario
    const [inputTutorComunidadName, changeInputTutorComunidadName] = useState({ campo: null, valido: null });
    const [inputTutorComunidadSurname, changeInputTutorComunidadSurname] = useState({ campo: null, valido: null });
    const [inputTutorComunidadIdentificationCard, changeInputTutorComunidadIdentificationCard] = useState({ campo: null, valido: null });
    const [inputTutorComunidadEmail, changeInputTutorComunidadEmail] = useState({ campo: null, valido: null });
    const [inputTutorComunidadPhone, changeInputTutorComunidadPhone] = useState({ campo: null, valido: null });

    // ----------------Fin tutor comunidad----------------------------------------


    // ----------------Inicio tutor Universitario----------------------------------------

    // Tutor universitario
    // Académico
    const [inputTutorName1, changeInputTutorName1] = useState({ campo: null, valido: null });
    const [inputTutorSurname1, changeInputTutorSurname1] = useState({ campo: null, valido: null });
    const [inputTutorIdentificationCard1, changeInputTutorIdentificationCard1] = useState({ campo: null, valido: null });
    const [inputTutorEmail1, changeInputTutorEmail1] = useState({ campo: null, valido: null });
    const [inputTutorPhone1, changeInputTutorPhone1] = useState({ campo: null, valido: null });
    // técnico
    const [inputTutorName2, changeInputTutorName2] = useState({ campo: null, valido: null });
    const [inputTutorSurname2, changeInputTutorSurname2] = useState({ campo: null, valido: null });
    const [inputTutorIdentificationCard2, changeInputTutorIdentificationCard2] = useState({ campo: null, valido: null });
    const [inputTutorEmail2, changeInputTutorEmail2] = useState({ campo: null, valido: null });
    const [inputTutorPhone2, changeInputTutorPhone2] = useState({ campo: null, valido: null });

    // ----------------Fin tutor Universitario----------------------------------------


    // ----------------Inicio Data 1 proyecto----------------------------------------

    const [selectTypeProjects, changeSelectTypeProjects] = useState({ campo: null, valido: null });
    const [selectLineResearch, changeSelectLineResearch] = useState({ campo: null, valido: null });
    const [selectMetodologia, changeSelectMetodologia] = useState({ campo: null, valido: null });
    const [inputProducto, changeInputProducto] = useState({ campo: null, valido: null });
    const [textareaProjectName, changeTextareaProjectName] = useState({ campo: null, valido: null });

    // ----------------Fin Data 1 proyecto----------------------------------------


    // ----------------Inicio Data 2 proyecto defensa----------------------------------------

    const optiontModalidadDefensa = [
        { "id": "PRESENCIAL", "option": "PRESENCIAL" },
        { "id": "DISTANCIA", "option": "DISTANCIA" }
    ];

    const [selectModalidadDefensa, changeSelectModalidadDefensa] = useState({ campo: null, valido: null });
    const [inputFechaDefensa, changeInputFechaDefensa] = useState({ campo: null, valido: null });
    const [inputLugarDefensa, changeInputLugarDefensa] = useState({ campo: null, valido: null });
    const [inputVeredictoNumero, changeInputVeredictoNumero] = useState({ campo: null, valido: null });
    const [inputBeneficiarios, changeInputBeneficiarios] = useState({ campo: null, valido: null });

    // ----------------Fin Data 2 proyecto defensa----------------------------------------


    // ----------------Inicio jurado----------------------------------------

    const [selectJurado, changeSelectJurado] = useState({ campo: null, valido: null });
    const theOptionJurado = [
        { "id": 1, "option": "1 jurado" },
        { "id": 2, "option": "2 jurado" },
        { "id": 3, "option": "3 jurado" },
        { "id": 4, "option": "4 jurado" },
        { "id": 5, "option": "5 jurado" },
        { "id": 6, "option": "6 jurado" },
    ]

    // jurado
    const [inputJuradoName1, changeInputJuradoName1] = useState({ campo: null, valido: null });
    const [inputJuradoSurname1, changeInputJuradoSurname1] = useState({ campo: null, valido: null });
    const [inputJuradoIdentificationCard1, changeInputJuradoIdentificationCard1] = useState({ campo: null, valido: null });
    const [inputJuradoEmail1, changeInputJuradoEmail1] = useState({ campo: null, valido: null });
    const [inputJuradoPhone1, changeInputJuradoPhone1] = useState({ campo: null, valido: null });

    const [inputJuradoName2, changeInputJuradoName2] = useState({ campo: null, valido: null });
    const [inputJuradoSurname2, changeInputJuradoSurname2] = useState({ campo: null, valido: null });
    const [inputJuradoIdentificationCard2, changeInputJuradoIdentificationCard2] = useState({ campo: null, valido: null });
    const [inputJuradoEmail2, changeInputJuradoEmail2] = useState({ campo: null, valido: null });
    const [inputJuradoPhone2, changeInputJuradoPhone2] = useState({ campo: null, valido: null });

    const [inputJuradoName3, changeInputJuradoName3] = useState({ campo: null, valido: null });
    const [inputJuradoSurname3, changeInputJuradoSurname3] = useState({ campo: null, valido: null });
    const [inputJuradoIdentificationCard3, changeInputJuradoIdentificationCard3] = useState({ campo: null, valido: null });
    const [inputJuradoEmail3, changeInputJuradoEmail3] = useState({ campo: null, valido: null });
    const [inputJuradoPhone3, changeInputJuradoPhone3] = useState({ campo: null, valido: null });

    const [inputJuradoName4, changeInputJuradoName4] = useState({ campo: null, valido: null });
    const [inputJuradoSurname4, changeInputJuradoSurname4] = useState({ campo: null, valido: null });
    const [inputJuradoIdentificationCard4, changeInputJuradoIdentificationCard4] = useState({ campo: null, valido: null });
    const [inputJuradoEmail4, changeInputJuradoEmail4] = useState({ campo: null, valido: null });
    const [inputJuradoPhone4, changeInputJuradoPhone4] = useState({ campo: null, valido: null });

    const [inputJuradoName5, changeInputJuradoName5] = useState({ campo: null, valido: null });
    const [inputJuradoSurname5, changeInputJuradoSurname5] = useState({ campo: null, valido: null });
    const [inputJuradoIdentificationCard5, changeInputJuradoIdentificationCard5] = useState({ campo: null, valido: null });
    const [inputJuradoEmail5, changeInputJuradoEmail5] = useState({ campo: null, valido: null });
    const [inputJuradoPhone5, changeInputJuradoPhone5] = useState({ campo: null, valido: null });

    const [inputJuradoName6, changeInputJuradoName6] = useState({ campo: null, valido: null });
    const [inputJuradoSurname6, changeInputJuradoSurname6] = useState({ campo: null, valido: null });
    const [inputJuradoIdentificationCard6, changeInputJuradoIdentificationCard6] = useState({ campo: null, valido: null });
    const [inputJuradoEmail6, changeInputJuradoEmail6] = useState({ campo: null, valido: null });
    const [inputJuradoPhone6, changeInputJuradoPhone6] = useState({ campo: null, valido: null });

    // ----------------Fin jurado----------------------------------------


    // ----------------Inicio Data 3 proyecto archivos----------------------------------------

    const [textareaObservaciones, changeTextareaObservaciones] = useState({ campo: null, valido: null });
    // input type file 
    const [observations, changeObservations] = useState({ campo: [], valido: null });
    const [projectDocumentation, changeProjectDocumentation] = useState({ campo: [], valido: null });
    const [projectResult, changeProjectResult] = useState({ campo: [], valido: null });
    const [openingAct, changeOpeningAct] = useState({ campo: [], valido: null });
    const [verdict, changeVerdict] = useState({ campo: [], valido: null });

    // ----------------Fin Data 3 proyecto archivos----------------------------------------


    // --------------------------------------------------------------------------------------------
    // --------------------------------------------------------------------------------------------
    // --
    // --------------------------------------------------------------------------------------------
    // --------------------------------------------------------------------------------------------
    // --
    // --------------------------------------------------------------------------------------------
    // --------------------------------------------------------------------------------------------
    // --
    // --------------------------------------------------------------------------------------------
    // --------------------------------------------------------------------------------------------
    // --------------------------------------------------------------------------------------------


    const functionFilterParishes = async (e) => {

        let array = [];

        for (const iterator of allParishes) {

            if (e === iterator.id_municipio) {

                array.push(iterator)
            }

        }

        await changeOptionParroquia(array);
        changeActiveSelection({ municipio: false, parroquia: false, comunidad: true, consejoComunal: true });
        changeSelectParroquia({ ...selectParroquia, campo: 0, valido: null })
        changeSelectComunidad({ ...selectParroquia, campo: 0, valido: null })
        changeSelectConsejoComunal({ ...selectParroquia, campo: 0, valido: null })
    }

    const functionFilterCommunity = async (e) => {

        await getCommunity(e);
        changeActiveSelection({ ...activeSelection, comunidad: false, consejoComunal: true });
        changeSelectComunidad({ ...selectComunidad, campo: 0, valido: null })
        changeSelectConsejoComunal({ ...selectConsejoComunal, campo: 0, valido: null })
    }

    const functionFilterCommunityCouncil = async (e) => {

        await getCommunalCouncil(e);

        changeActiveSelection({ ...activeSelection, consejoComunal: false });
        changeSelectConsejoComunal({ ...selectConsejoComunal, campo: 0, valido: null })
    }

    const editOption = (e) => {
        // console.log(e.target.id)

        let accion = false;
        let objecto = false;

        if (e.target.id === "101ComunidadAdd" || e.target.id === "101ComunidadEdit") {

            objecto = "Comunidad";

            if (e.target.id === "101ComunidadAdd") {

                accion = "Agregar una nueva opcion a";

                MySwal.fire({
                    title: `${accion} ${objecto}`,
                    confirmButtonColor: '#0138D0',
                    cancelButtonColor: '#A5060A',
                    input: 'text',
                    inputAttributes: {
                        autocapitalize: 'off'
                    },
                    showCancelButton: true,
                    confirmButtonText: 'Agregar',
                    showLoaderOnConfirm: true,
                    preConfirm: async (data) => {

                        await createCommunity({ "id_parroquia": selectParroquia.campo, "nombre": data });
                        await getCommunity(selectParroquia.campo);
                    }
                })


            } else {

                accion = "Editar una opcion de";

                for (const iterator of dataCommunity) {

                    if (selectComunidad.campo === iterator.id) {


                        MySwal.fire({
                            title: `${accion} ${objecto}`,
                            confirmButtonColor: '#0138D0',
                            cancelButtonColor: '#A5060A',
                            input: 'text',
                            inputAttributes: {
                                autocapitalize: 'off'
                            },
                            inputValue: iterator.option,
                            showCancelButton: true,
                            confirmButtonText: 'Agregar',
                            showLoaderOnConfirm: true,
                            preConfirm: async (data) => {

                                await editCommunity({ "id": selectComunidad.campo, "nombre": data });
                                await getCommunity(selectParroquia.campo);
                            }
                        })


                    }

                }

            }

        }

        if (e.target.id === "102ConsejoComunalAdd" || e.target.id === "102ConsejoComunalEdit") {

            objecto = "Consejo comunal";

            if (e.target.id === "102ConsejoComunalAdd") {
                accion = "Agregar una nueva opcion a";

                MySwal.fire({
                    title: `${accion} ${objecto}`,
                    confirmButtonColor: '#0138D0',
                    cancelButtonColor: '#A5060A',
                    input: 'text',
                    inputAttributes: {
                        autocapitalize: 'off'
                    },
                    showCancelButton: true,
                    confirmButtonText: 'Agregar',
                    showLoaderOnConfirm: true,
                    preConfirm: async (data) => {

                        await createCommunalCouncil({ "id_comunidad": selectComunidad.campo, "nombre": data });
                        await getCommunalCouncil(selectComunidad.campo);
                    }
                })


            } else {
                accion = "Editar una opcion de";

                for (const iterator of dataCommunalCouncil) {

                    if (selectConsejoComunal.campo === iterator.id) {


                        MySwal.fire({
                            title: `${accion} ${objecto}`,
                            input: 'text',
                            confirmButtonColor: '#0138D0',
                            cancelButtonColor: '#A5060A',
                            inputAttributes: {
                                autocapitalize: 'off'
                            },
                            inputValue: iterator.option,
                            showCancelButton: true,
                            confirmButtonText: 'Agregar',
                            showLoaderOnConfirm: true,
                            preConfirm: async (data) => {

                                await editCommunalCouncil({ "id": selectConsejoComunal.campo, "nombre": data });
                                await getCommunalCouncil(selectComunidad.campo);
                            }
                        })


                    }

                }

            }

        }

        if (e.target.id === "103MetodologiaAdd" || e.target.id === "103MetodologiaEdit") {

            objecto = "Metodología";

            if (e.target.id === "103MetodologiaAdd") {
                accion = "Agregar una nueva opcion a";

                MySwal.fire({
                    title: `${accion} ${objecto}`,
                    input: 'text',
                    confirmButtonColor: '#0138D0',
                    cancelButtonColor: '#A5060A',
                    inputAttributes: {
                        autocapitalize: 'off'
                    },
                    showCancelButton: true,
                    confirmButtonText: 'Agregar',
                    showLoaderOnConfirm: true,
                    preConfirm: async (data) => {

                        await createMethodology(data);
                        await getMethodology();
                    }
                })


            } else {
                accion = "Editar una opcion de";

                for (const iterator of dataMethodology) {

                    if (selectMetodologia.campo === iterator.id) {


                        MySwal.fire({
                            title: `${accion} ${objecto}`,
                            input: 'text',
                            confirmButtonColor: '#0138D0',
                            cancelButtonColor: '#A5060A',
                            inputAttributes: {
                                autocapitalize: 'off'
                            },
                            inputValue: iterator.option,
                            showCancelButton: true,
                            confirmButtonText: 'Agregar',
                            showLoaderOnConfirm: true,
                            preConfirm: async (data) => {

                                await editMethodology({ "id": selectMetodologia.campo, "nombre": data });
                                await getMethodology();
                            }
                        })


                    }

                }

            }

        }

    }


    useEffect(() => {

        getMunicipalities();
        getParishes();
        getTypeProjects();
        getLineResearch();
        getMethodology();

    }, []);

    const expresiones = {
        email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
        name: /^[a-zA-ZÀ-ÿ\s]{3,25}$/, // Letras y espacios, pueden llevar acentos.
        surname: /^[a-zA-ZÀ-ÿ\s]{3,30}$/, // Letras y espacios, pueden llevar acentos.
        id: /^[0-9]{8,8}$/, // Cedula solo numeros
        phone: /^[0-9]{11,11}$/, // numeros
        title: /^[a-zA-ZÀ-ÿ0-9 ,.()“”"']{50,500}$/, // numeros
        producto: /^[a-zA-ZÀ-ÿ0-9 ,.()“”"']{5,50}$/, // producto
        beneficiarios: /^[0-9]{1,500}$/, // numeros
        observacion: /^[a-zA-ZÀ-ÿ0-9 ,.()“”"']{3,350}$/, // numeros
        plan: /^[a-zA-ZÀ-ÿ0-9 ,.()“”"'+-]{1,20}$/, // numeros
    }

    // --------------------------------------------------------------------------------------------
    // --------------------------------------------------------------------------------------------
    // --
    // --------------------------------------------------------------------------------------------
    // --------------------------------------------------------------------------------------------
    // --
    // --------------------------------------------------------------------------------------------
    // --------------------------------------------------------------------------------------------
    // --
    // --------------------------------------------------------------------------------------------
    // --------------------------------------------------------------------------------------------
    // --
    // --------------------------------------------------------------------------------------------
    // --------------------------------------------------------------------------------------------

    const onSubmit = async (e) => {

        // ----------------Inicio Grupo----------------------------------------

        if (inputPlan.campo === null || inputPlan.campo === "") {
            changeInputPlan({ ...inputPlan, valido: false });
            return false;
        }

        if (inputPlan.valido === false) {
            return false;
        }

        if (inputPeriodo.campo === null || inputPeriodo.campo === "") {
            changeInputPeriodo({ ...inputPeriodo, valido: false });
            return false;
        }

        if (inputPeriodo.valido === false) {
            return false;
        }

        if (inputTrayecto.campo === null || inputTrayecto.campo === "") {
            changeInputTrayecto({ ...inputTrayecto, valido: false });
            return false;
        }

        if (inputTrayecto.valido === false) {
            return false;
        }

        if (inputSeccion.campo === null || inputSeccion.campo === "") {
            changeInputSeccion({ ...inputSeccion, valido: false });
            return false;
        }

        if (inputSeccion.valido === false) {
            return false;
        }

        // --------------------------------------------------------------------------------------------------

        if (inputDocenteName.campo === null || inputDocenteName.campo === "") {
            changeInputDocenteName({ ...inputDocenteName, valido: false });
            return false;
        }

        if (inputDocenteName.valido === false) {
            return false;
        }

        if (inputDocenteSurname.campo === null || inputDocenteSurname.campo === "") {
            changeInputDocenteSurname({ ...inputDocenteSurname, valido: false });
            return false;
        }

        if (inputDocenteSurname.valido === false) {
            return false;
        }

        if (inputDocenteIdentificationCard.campo === null || inputDocenteIdentificationCard.campo === "") {
            changeInputDocenteIdentificationCard({ ...inputDocenteIdentificationCard, valido: false });
            return false;
        }

        if (inputDocenteIdentificationCard.valido === false) {
            return false;
        }

        if (inputDocenteEmail.campo === null || inputDocenteEmail.campo === "") {
            changeInputDocenteEmail({ ...inputDocenteEmail, valido: false });
            return false;
        }

        if (inputDocenteEmail.valido === false) {
            return false;
        }

        if (inputDocentePhone.campo === null || inputDocentePhone.campo === "") {
            changeInputDocentePhone({ ...inputDocentePhone, valido: true });
            // return false;
        }

        if (inputDocentePhone.valido === false) {
            return false;
        }


        // integrante 1 ------------------------------------------------------------------------------------------------------------------------------------------------------
        if (inputName1.campo === null || inputName1.campo === "") {
            changeInputName1({ ...inputName1, valido: false });
            return false;
        }

        if (inputSurname1.campo === null || inputSurname1.campo === "") {
            changeInputSurname1({ ...inputSurname1, valido: false });
            return false;
        }

        if (inputIdentificationCard1.campo === null || inputIdentificationCard1.campo === "") {
            changeInputIdentificationCard1({ ...inputIdentificationCard1, valido: false });
            return false;
        }

        if (inputEmail1.campo === null || inputEmail1.campo === "") {
            changeInputEmail1({ ...inputEmail1, valido: false });
            return false;
        }

        if (inputPhone1.campo === null || inputPhone1.campo === "") {
            changeInputPhone1({ ...inputPhone1, valido: true });
            // return false;
        }

        if (selectVeredicto1.campo === null || selectVeredicto1.campo === "" || selectVeredicto1.campo.length <= 0) {
            changeSelectVeredicto1({ ...selectVeredicto1, valido: false });
            return false;
        }


        if (selectVeredicto1.valido === false || inputName1.valido === false || inputSurname1.valido === false || inputIdentificationCard1.valido === false || inputEmail1.valido === false || inputPhone1.valido === false) {
            return false;
        }


        // integrante 2 -------------------------------------------------------------------------------
        if (selectGroup.campo >= 2) {

            if (inputName2.campo === null || inputName2.campo === "") {
                changeInputName2({ ...inputName2, valido: false });
                return false;
            }

            if (inputSurname2.campo === null || inputSurname2.campo === "") {
                changeInputSurname2({ ...inputSurname2, valido: false });
                return false;
            }

            if (inputIdentificationCard2.campo === null || inputIdentificationCard2.campo === "") {
                changeInputIdentificationCard2({ ...inputIdentificationCard2, valido: false });
                return false;
            }

            if (inputEmail2.campo === null || inputEmail2.campo === "") {
                changeInputEmail2({ ...inputEmail2, valido: false });
                return false;
            }

            if (inputPhone2.campo === null || inputPhone2.campo === "") {
                changeInputPhone2({ ...inputPhone2, valido: true });
                // return false;
            }

            if (selectVeredicto2.campo === null || selectVeredicto2.campo === "" || selectVeredicto2.campo.length <= 0) {
                changeSelectVeredicto2({ ...selectVeredicto2, valido: false });
                return false;
            }

            if (selectVeredicto2.valido === false || inputName2.valido === false || inputSurname2.valido === false || inputIdentificationCard2.valido === false || inputEmail2.valido === false || inputPhone2.valido === false) {
                return false;
            }

        }


        // integrante 3 -------------------------------------------------------------------------------
        if (selectGroup.campo >= 3) {

            if (inputName3.campo === null || inputName3.campo === "") {
                changeInputName3({ ...inputName3, valido: false });
                return false;
            }

            if (inputSurname3.campo === null || inputSurname3.campo === "") {
                changeInputSurname3({ ...inputSurname3, valido: false });
                return false;
            }

            if (inputIdentificationCard3.campo === null || inputIdentificationCard3.campo === "") {
                changeInputIdentificationCard3({ ...inputIdentificationCard3, valido: false });
                return false;
            }

            if (inputEmail3.campo === null || inputEmail3.campo === "") {
                changeInputEmail3({ ...inputEmail3, valido: false });
                return false;
            }

            if (inputPhone3.campo === null || inputPhone3.campo === "") {
                changeInputPhone3({ ...inputPhone3, valido: true });
                // return false;
            }

            if (selectVeredicto3.campo === null || selectVeredicto3.campo === "" || selectVeredicto3.campo.length <= 0) {
                changeSelectVeredicto3({ ...selectVeredicto3, valido: false });
                return false;
            }

            if (selectVeredicto3.valido === false || inputName3.valido === false || inputSurname3.valido === false || inputIdentificationCard3.valido === false || inputEmail3.valido === false || inputPhone3.valido === false) {
                return false;
            }

        }


        // integrante 4 -------------------------------------------------------------------------------
        if (selectGroup.campo >= 4) {

            if (inputName4.campo === null || inputName4.campo === "") {
                changeInputName4({ ...inputName4, valido: true });
                // return false;
            }

            if (inputSurname4.campo === null || inputSurname4.campo === "") {
                changeInputSurname4({ ...inputSurname4, valido: true });
                // return false;
            }

            if (inputIdentificationCard4.campo === null || inputIdentificationCard4.campo === "") {
                changeInputIdentificationCard4({ ...inputIdentificationCard4, valido: true });
                // return false;
            }

            if (inputEmail4.campo === null || inputEmail4.campo === "") {
                changeInputEmail4({ ...inputEmail4, valido: true });
                // return false;
            }

            if (inputPhone4.campo === null || inputPhone4.campo === "") {
                changeInputPhone4({ ...inputPhone4, valido: true });
                // return false;
            }

            if (selectVeredicto4.campo === null || selectVeredicto4.campo === "" || selectVeredicto4.campo.length <= 0) {
                changeSelectVeredicto4({ ...selectVeredicto4, valido: false });
                return false;
            }

            if (selectVeredicto4.valido === false || inputName4.valido === false || inputSurname4.valido === false || inputIdentificationCard4.valido === false || inputEmail4.valido === false || inputPhone4.valido === false) {
                return false;
            }

        }


        // integrante 5 -------------------------------------------------------------------------------
        if (selectGroup.campo >= 5) {


            if (inputName5.campo === null || inputName5.campo === "") {
                changeInputName5({ ...inputName5, valido: true });
                // return false;
            }

            if (inputSurname5.campo === null || inputSurname5.campo === "") {
                changeInputSurname5({ ...inputSurname5, valido: true });
                // return false;
            }

            if (inputIdentificationCard5.campo === null || inputIdentificationCard5.campo === "") {
                changeInputIdentificationCard5({ ...inputIdentificationCard5, valido: true });
                // return false;
            }

            if (inputEmail5.campo === null || inputEmail5.campo === "") {
                changeInputEmail5({ ...inputEmail5, valido: true });
                // return false;
            }

            if (inputPhone5.campo === null || inputPhone5.campo === "") {
                changeInputPhone5({ ...inputPhone5, valido: true });
                // return false;
            }

            if (selectVeredicto5.campo === null || selectVeredicto5.campo === "" || selectVeredicto5.campo.length <= 0) {
                changeSelectVeredicto5({ ...selectVeredicto5, valido: false });
                return false;
            }

            if (selectVeredicto5.valido === false || inputName5.valido === false || inputSurname5.valido === false || inputIdentificationCard5.valido === false || inputEmail5.valido === false || inputPhone5.valido === false) {
                return false;
            }

        }


        // ----------------Fin Grupo----------------------------------------


        // ----------------Inicio Ubicacion----------------------------------------

        if (selectMunicipio.campo === 0 || selectMunicipio.campo === null || selectMunicipio.campo === "") {

            changeSelectMunicipio({ ...selectMunicipio, valido: false });
            return false;
        }

        if (selectParroquia.campo === 0 || selectParroquia.campo === null || selectParroquia.campo === "") {

            changeSelectParroquia({ ...selectParroquia, valido: false });
            return false;
        }

        if (selectComunidad.campo === 0 || selectComunidad.campo === null || selectComunidad.campo === "") {
            changeSelectComunidad({ ...selectComunidad, valido: false });
            return false;
        }

        if (selectConsejoComunal.campo === 0 || selectConsejoComunal.campo === null || selectConsejoComunal.campo === "") {
            changeSelectConsejoComunal({ ...selectConsejoComunal, valido: false });
            return false;
        }

        if (selectConsejoComunal.valido === false || selectMunicipio.valido === false || selectParroquia.valido === false || selectComunidad.valido === false) {
            return false;
        }

        // ----------------Fin Ubicacion----------------------------------------



        // ----------------Inicio tutor comunidad----------------------------------------

        if (inputTutorComunidadName.campo === null || inputTutorComunidadName.campo === "") {
            changeInputTutorComunidadName({ ...inputTutorComunidadName, valido: false });
            return false;
        }

        if (inputTutorComunidadName.valido === false) {
            return false;
        }

        if (inputTutorComunidadSurname.campo === null || inputTutorComunidadSurname.campo === "") {
            changeInputTutorComunidadSurname({ ...inputTutorComunidadSurname, valido: false });
            return false;
        }

        if (inputTutorComunidadSurname.valido === false) {
            return false;
        }

        if (inputTutorComunidadIdentificationCard.campo === null || inputTutorComunidadIdentificationCard.campo === "") {
            changeInputTutorComunidadIdentificationCard({ ...inputTutorComunidadIdentificationCard, valido: false });
            return false;
        }

        if (inputTutorComunidadIdentificationCard.valido === false) {
            return false;
        }

        if (inputTutorComunidadEmail.campo === null || inputTutorComunidadEmail.campo === "") {
            changeInputTutorComunidadEmail({ ...inputTutorComunidadEmail, valido: false });
            return false;
        }

        if (inputTutorComunidadEmail.valido === false) {
            return false;
        }

        if (inputTutorComunidadPhone.campo === null || inputTutorComunidadPhone.campo === "") {
            changeInputTutorComunidadPhone({ ...inputTutorComunidadPhone, valido: true });
            // return false;
        }

        if (inputTutorComunidadPhone.valido === false) {
            return false;
        }

        // ----------------Fin tutor comunidad----------------------------------------


        // ----------------Inicio tutor Universitario----------------------------------------

        // academico
        if (inputTutorName1.campo === null || inputTutorName1.campo === "") {
            changeInputTutorName1({ ...inputTutorName1, valido: false });
            return false;
        }

        if (inputTutorName1.valido === false) {
            return false;
        }

        if (inputTutorSurname1.campo === null || inputTutorSurname1.campo === "") {
            changeInputTutorSurname1({ ...inputTutorSurname1, valido: false });
            return false;
        }

        if (inputTutorSurname1.valido === false) {
            return false;
        }

        if (inputTutorIdentificationCard1.campo === null || inputTutorIdentificationCard1.campo === "") {
            changeInputTutorIdentificationCard1({ ...inputTutorIdentificationCard1, valido: false });
            return false;
        }

        if (inputTutorIdentificationCard1.valido === false) {
            return false;
        }

        if (inputTutorEmail1.campo === null || inputTutorEmail1.campo === "") {
            changeInputTutorEmail1({ ...inputTutorEmail1, valido: false });
            return false;
        }

        if (inputTutorEmail1.valido === false) {
            return false;
        }

        if (inputTutorPhone1.campo === null || inputTutorPhone1.campo === "") {
            changeInputTutorPhone1({ ...inputTutorPhone1, valido: true });
            // return false;
        }

        if (inputTutorPhone1.valido === false) {
            return false;
        }

        // -------------------------------------------------------------------------------------------------------------------
        // -------------------------------------------------------------------------------------------------------------------

        // técnico

        if (inputTutorName2.campo === null || inputTutorName2.campo === "") {
            changeInputTutorName2({ ...inputTutorName2, valido: true });
            // return false;
        }

        if (inputTutorName2.valido === false) {
            return false;
        }

        if (inputTutorSurname2.campo === null || inputTutorSurname2.campo === "") {
            changeInputTutorSurname2({ ...inputTutorSurname2, valido: true });
            // return false;
        }

        if (inputTutorSurname2.valido === false) {
            return false;
        }

        if (inputTutorIdentificationCard2.campo === null || inputTutorIdentificationCard2.campo === "") {
            changeInputTutorIdentificationCard2({ ...inputTutorIdentificationCard2, valido: true });
            // return false;
        }

        if (inputTutorIdentificationCard2.valido === false) {
            return false;
        }

        if (inputTutorEmail2.campo === null || inputTutorEmail2.campo === "") {
            changeInputTutorEmail2({ ...inputTutorEmail2, valido: true });
            // return false;
        }

        if (inputTutorEmail2.valido === false) {
            return false;
        }

        if (inputTutorPhone2.campo === null || inputTutorPhone2.campo === "") {
            changeInputTutorPhone2({ ...inputTutorPhone2, valido: true });
            // return false;
        }

        if (inputTutorPhone2.valido === false) {
            return false;
        }

        // ----------------Fin tutor Universitario----------------------------------------


        // ----------------Inicio Data 1 proyecto----------------------------------------


        if (selectTypeProjects.campo === 0 || selectTypeProjects.campo === null || selectTypeProjects.campo === "") {

            changeSelectTypeProjects({ ...selectTypeProjects, valido: false });
            return false;
        }

        if (selectLineResearch.campo === 0 || selectLineResearch.campo === null || selectLineResearch.campo === "") {
            changeSelectLineResearch({ ...selectLineResearch, valido: false });
            return false;
        }

        if (selectMetodologia.campo === 0 || selectMetodologia.campo === null || selectMetodologia.campo === "") {
            changeSelectMetodologia({ ...selectMetodologia, valido: false });
            return false;
        }

        if (inputProducto.campo === null || inputProducto.campo === "") {
            changeInputProducto({ ...inputProducto, valido: false });
            return false;
        }

        if (textareaProjectName.campo === null || textareaProjectName.campo === "") {
            changeTextareaProjectName({ ...textareaProjectName, valido: false });
            return false;
        }

        if (selectTypeProjects.valido === false || selectLineResearch.valido === false || selectMetodologia.valido === false) {
            return false;
        }

        if (inputProducto.valido === false || textareaProjectName.valido === false) {
            return false;
        }

        // ----------------Fin Data 1 proyecto----------------------------------------


        // ----------------Inicio Data 2 proyecto defensa----------------------------------------

        if (selectModalidadDefensa.campo === null || selectModalidadDefensa.campo === "" || selectModalidadDefensa.campo.length <= 0) {
            changeSelectModalidadDefensa({ ...selectModalidadDefensa, valido: false });
            return false;
        }

        if (inputFechaDefensa.campo === null || inputFechaDefensa.campo === "") {
            changeInputFechaDefensa({ ...inputFechaDefensa, valido: false });
            return false;
        } else {
            changeInputFechaDefensa({ ...inputFechaDefensa, valido: true });
        }

        if (inputLugarDefensa.campo === null || inputLugarDefensa.campo === "") {
            changeInputLugarDefensa({ ...inputLugarDefensa, valido: false });
            return false;
        }

        if (inputVeredictoNumero.campo === null || inputVeredictoNumero.campo === "") {
            changeInputVeredictoNumero({ ...inputVeredictoNumero, valido: false });
            return false;
        }

        if (inputBeneficiarios.campo === null || inputBeneficiarios.campo === "" || inputBeneficiarios.campo == 0) {
            changeInputBeneficiarios({ ...inputBeneficiarios, valido: false });
            return false;
        }

        if (inputBeneficiarios.valido === false || selectModalidadDefensa.valido === false || inputFechaDefensa.valido === false || inputLugarDefensa.valido === false || inputVeredictoNumero.valido === false) {
            return false;
        }

        // ----------------Fin Data 2 proyecto defensa----------------------------------------



        // ----------------Inicio jurado----------------------------------------

        // Jurado 1 ------------------------------------------------------------------------------------------------------------------------------------------------------
        if (inputJuradoName1.campo === null || inputJuradoName1.campo === "") {
            changeInputJuradoName1({ ...inputJuradoName1, valido: false });
            return false;
        }

        if (inputJuradoSurname1.campo === null || inputJuradoSurname1.campo === "") {
            changeInputJuradoSurname1({ ...inputJuradoSurname1, valido: false });
            return false;
        }

        if (inputJuradoIdentificationCard1.campo === null || inputJuradoIdentificationCard1.campo === "") {
            changeInputJuradoIdentificationCard1({ ...inputJuradoIdentificationCard1, valido: false });
            return false;
        }

        if (inputJuradoEmail1.campo === null || inputJuradoEmail1.campo === "") {
            changeInputJuradoEmail1({ ...inputJuradoEmail1, valido: false });
            return false;
        }

        if (inputJuradoPhone1.campo === null || inputJuradoPhone1.campo === "") {
            changeInputJuradoPhone1({ ...inputJuradoPhone1, valido: true });
            // return false;
        }


        if (inputJuradoName1.valido === false || inputJuradoSurname1.valido === false || inputJuradoIdentificationCard1.valido === false || inputJuradoEmail1.valido === false || inputJuradoPhone1.valido === false) {
            return false;
        }


        // Jurado 2 -------------------------------------------------------------------------------
        if (selectJurado.campo >= 2) {

            if (inputJuradoName2.campo === null || inputJuradoName2.campo === "") {
                changeInputJuradoName2({ ...inputJuradoName2, valido: false });
                return false;
            }

            if (inputJuradoSurname2.campo === null || inputJuradoSurname2.campo === "") {
                changeInputJuradoSurname2({ ...inputJuradoSurname2, valido: false });
                return false;
            }

            if (inputJuradoIdentificationCard2.campo === null || inputJuradoIdentificationCard2.campo === "") {
                changeInputJuradoIdentificationCard2({ ...inputJuradoIdentificationCard2, valido: false });
                return false;
            }

            if (inputJuradoEmail2.campo === null || inputJuradoEmail2.campo === "") {
                changeInputJuradoEmail2({ ...inputJuradoEmail2, valido: false });
                return false;
            }

            if (inputJuradoPhone2.campo === null || inputJuradoPhone2.campo === "") {
                changeInputJuradoPhone2({ ...inputJuradoPhone2, valido: true });
                // return false;
            }


            if (inputJuradoName2.valido === false || inputJuradoSurname2.valido === false || inputJuradoIdentificationCard2.valido === false || inputJuradoEmail2.valido === false || inputJuradoPhone2.valido === false) {
                return false;
            }

        }


        // Jurado 3 -------------------------------------------------------------------------------
        if (selectJurado.campo >= 3) {

            if (inputJuradoName3.campo === null || inputJuradoName3.campo === "") {
                changeInputJuradoName3({ ...inputJuradoName3, valido: false });
                return false;
            }

            if (inputJuradoSurname3.campo === null || inputJuradoSurname3.campo === "") {
                changeInputJuradoSurname3({ ...inputJuradoSurname3, valido: false });
                return false;
            }

            if (inputJuradoIdentificationCard3.campo === null || inputJuradoIdentificationCard3.campo === "") {
                changeInputJuradoIdentificationCard3({ ...inputJuradoIdentificationCard3, valido: false });
                return false;
            }

            if (inputJuradoEmail3.campo === null || inputJuradoEmail3.campo === "") {
                changeInputJuradoEmail3({ ...inputJuradoEmail3, valido: false });
                return false;
            }

            if (inputJuradoPhone3.campo === null || inputJuradoPhone3.campo === "") {
                changeInputJuradoPhone3({ ...inputJuradoPhone3, valido: true });
                // return false;
            }


            if (inputJuradoName3.valido === false || inputJuradoSurname3.valido === false || inputJuradoIdentificationCard3.valido === false || inputJuradoEmail3.valido === false || inputJuradoPhone3.valido === false) {
                return false;
            }

        }


        // Jurado 4 -------------------------------------------------------------------------------
        if (selectJurado.campo >= 4) {

            if (inputJuradoName4.campo === null || inputJuradoName4.campo === "") {
                changeInputJuradoName4({ ...inputJuradoName4, valido: false });
                return false;
            }

            if (inputJuradoSurname4.campo === null || inputJuradoSurname4.campo === "") {
                changeInputJuradoSurname4({ ...inputJuradoSurname4, valido: false });
                return false;
            }

            if (inputJuradoIdentificationCard4.campo === null || inputJuradoIdentificationCard4.campo === "") {
                changeInputJuradoIdentificationCard4({ ...inputJuradoIdentificationCard4, valido: false });
                return false;
            }

            if (inputJuradoEmail4.campo === null || inputJuradoEmail4.campo === "") {
                changeInputJuradoEmail4({ ...inputJuradoEmail4, valido: false });
                return false;
            }

            if (inputJuradoPhone4.campo === null || inputJuradoPhone4.campo === "") {
                changeInputJuradoPhone4({ ...inputJuradoPhone4, valido: true });
                // return false;
            }


            if (inputJuradoName4.valido === false || inputJuradoSurname4.valido === false || inputJuradoIdentificationCard4.valido === false || inputJuradoEmail4.valido === false || inputJuradoPhone4.valido === false) {
                return false;
            }

        }


        // Jurado 5 -------------------------------------------------------------------------------
        if (selectJurado.campo >= 5) {


            if (inputJuradoName5.campo === null || inputJuradoName5.campo === "") {
                changeInputJuradoName5({ ...inputJuradoName5, valido: false });
                return false;
            }

            if (inputJuradoSurname5.campo === null || inputJuradoSurname5.campo === "") {
                changeInputJuradoSurname5({ ...inputJuradoSurname5, valido: false });
                return false;
            }

            if (inputJuradoIdentificationCard5.campo === null || inputJuradoIdentificationCard5.campo === "") {
                changeInputJuradoIdentificationCard5({ ...inputJuradoIdentificationCard5, valido: false });
                return false;
            }

            if (inputJuradoEmail5.campo === null || inputJuradoEmail5.campo === "") {
                changeInputJuradoEmail5({ ...inputJuradoEmail5, valido: false });
                return false;
            }

            if (inputJuradoPhone5.campo === null || inputJuradoPhone5.campo === "") {
                changeInputJuradoPhone5({ ...inputJuradoPhone5, valido: true });
                // return false;
            }


            if (inputJuradoName5.valido === false || inputJuradoSurname5.valido === false || inputJuradoIdentificationCard5.valido === false || inputJuradoEmail5.valido === false || inputJuradoPhone5.valido === false) {
                return false;
            }

        }


        // Jurado 6 -------------------------------------------------------------------------------
        if (selectJurado.campo >= 6) {

            if (inputJuradoName6.campo === null || inputJuradoName6.campo === "") {
                changeInputJuradoName6({ ...inputJuradoName6, valido: false });
                return false;
            }

            if (inputJuradoSurname6.campo === null || inputJuradoSurname6.campo === "") {
                changeInputJuradoSurname6({ ...inputJuradoSurname6, valido: false });
                return false;
            }

            if (inputJuradoIdentificationCard6.campo === null || inputJuradoIdentificationCard6.campo === "") {
                changeInputJuradoIdentificationCard6({ ...inputJuradoIdentificationCard6, valido: false });
                return false;
            }

            if (inputJuradoEmail6.campo === null || inputJuradoEmail6.campo === "") {
                changeInputJuradoEmail6({ ...inputJuradoEmail6, valido: false });
                return false;
            }

            if (inputJuradoPhone6.campo === null || inputJuradoPhone6.campo === "") {
                changeInputJuradoPhone6({ ...inputJuradoPhone6, valido: true });
                // return false;
            }


            if (inputJuradoName6.valido === false || inputJuradoSurname6.valido === false || inputJuradoIdentificationCard6.valido === false || inputJuradoEmail6.valido === false || inputJuradoPhone6.valido === false) {
                return false;
            }

        }

        // ----------------Fin jurado----------------------------------------


        // ----------------Inicio Data 3 proyecto archivos----------------------------------------

        // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
        if (textareaObservaciones.campo === null || textareaObservaciones.campo === "") {
            changeTextareaObservaciones({ ...textareaObservaciones, valido: false });
            return false;
        }

        if (textareaObservaciones.valido === false) {
            return false;
        }

        // -------------------------------------------ARCHIVOS--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


        if (observations.campo === null || observations.campo === "" || observations.campo.length <= 0) {
            changeObservations({ ...observations, valido: true });
            // return false;
        }
        if (projectDocumentation.campo === null || projectDocumentation.campo === "" || projectDocumentation.campo.length <= 0) {
            changeProjectDocumentation({ ...projectDocumentation, valido: false });
            return false;
        }
        if (projectResult.campo === null || projectResult.campo === "" || projectResult.campo.length <= 0) {
            changeProjectResult({ ...projectResult, valido: true });
            // return false;
        }
        if (openingAct.campo === null || openingAct.campo === "" || openingAct.campo.length <= 0) {
            changeOpeningAct({ ...openingAct, valido: true });
            // return false;
        }
        if (verdict.campo === null || verdict.campo === "" || verdict.campo.length <= 0) {
            changeVerdict({ ...verdict, valido: false });
            return false;
        }


        if (observations.valido === false || projectDocumentation.valido === false || projectResult.valido === false || openingAct.valido === false || verdict.valido === false) {
            return false;
        }

        // ----------------Fin Data 3 proyecto archivos----------------------------------------.

        // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

        const funcionCargaFinal = async (el, fe) => {

            if (el === true) {

                MySwal.fire({
                    title: 'Cargando Datos',
                    confirmButtonColor: '#0138D0',
                    cancelButtonColor: '#A5060A',
                    allowOutsideClick: false,
                    // showDenyButton: true,
                    // denyButtonText: `Regresar`,
                    showConfirmButton: false,
                    didOpen: () => {
                        MySwal.showLoading();
                    }

                })

            }

            const theIdProject = await newIdForProjectST();

            if (theIdProject !== null) {

                const data = {
                    "id": theIdProject,
                    "plan": inputPlan.campo,
                    "periodo": inputPeriodo.campo,
                    "trayecto": inputTrayecto.campo,
                    "seccion": inputSeccion.campo,
                    "docenteAula": {
                        "nombre": inputDocenteName.campo, "apellido": inputDocenteSurname.campo,
                        "cedula": inputDocenteIdentificationCard.campo, "correo": inputDocenteEmail.campo,
                        "telefono": inputDocentePhone.campo
                    },
                    "integrantesGrupo": [
                        {
                            "nombre": inputName1.campo, "apellido": inputSurname1.campo,
                            "cedula": inputIdentificationCard1.campo, "correo": inputEmail1.campo,
                            "telefono": inputPhone1.campo, "veredicto": selectVeredicto1.campo
                        },
                    ],
                    "ubicacion": {
                        "municipio": selectMunicipio.campo, "parroquia": selectParroquia.campo,
                        "comunidad": selectComunidad.campo, "consejoComunal": selectConsejoComunal.campo,
                    },
                    "tutorComunitario": {
                        "nombre": inputTutorComunidadName.campo, "apellido": inputTutorComunidadSurname.campo,
                        "cedula": inputTutorComunidadIdentificationCard.campo, "correo": inputTutorComunidadEmail.campo,
                        "telefono": inputTutorComunidadPhone.campo
                    },
                    "tutorAcademico": {
                        "nombre": inputTutorName1.campo, "apellido": inputTutorSurname1.campo,
                        "cedula": inputTutorIdentificationCard1.campo, "correo": inputTutorEmail1.campo,
                        "telefono": inputTutorPhone1.campo
                    },
                    "tutorTecnico": {
                        "nombre": inputTutorName2.campo, "apellido": inputTutorSurname2.campo,
                        "cedula": inputTutorIdentificationCard2.campo, "correo": inputTutorEmail2.campo,
                        "telefono": inputTutorPhone2.campo
                    },
                    "tipoProyecto": selectTypeProjects.campo,
                    "lineaInvestigacion": selectLineResearch.campo,
                    "metodologia": selectMetodologia.campo,
                    "tituloProyecto": textareaProjectName.campo,
                    "productoProyecto": inputProducto.campo,
                    "modalidadDefensa": selectModalidadDefensa.campo,
                    "veredictoNumero": inputVeredictoNumero.campo,
                    "numeroBeneficiarios": inputBeneficiarios.campo,
                    "fechaDefensa": inputFechaDefensa.campo,
                    "lugarDefensa": inputLugarDefensa.campo,
                    "jurados": [
                        {
                            "nombre": inputJuradoName1.campo, "apellido": inputJuradoSurname1.campo,
                            "cedula": inputJuradoIdentificationCard1.campo, "correo": inputJuradoEmail1.campo,
                            "telefono": inputJuradoPhone1.campo
                        },
                    ],
                    "observaciones": textareaObservaciones.campo,
                    "datoArchivos": []

                }

                if (selectGroup.campo >= 2) {

                    data.integrantesGrupo.push({
                        "nombre": inputName2.campo, "apellido": inputSurname2.campo,
                        "cedula": inputIdentificationCard2.campo, "correo": inputEmail2.campo,
                        "telefono": inputPhone2.campo, "veredicto": selectVeredicto2.campo
                    })

                }

                if (selectGroup.campo >= 3) {

                    data.integrantesGrupo.push({
                        "nombre": inputName3.campo, "apellido": inputSurname3.campo,
                        "cedula": inputIdentificationCard3.campo, "correo": inputEmail3.campo,
                        "telefono": inputPhone3.campo, "veredicto": selectVeredicto3.campo
                    })

                }

                if (selectGroup.campo >= 4) {

                    data.integrantesGrupo.push({
                        "nombre": inputName4.campo, "apellido": inputSurname4.campo,
                        "cedula": inputIdentificationCard4.campo, "correo": inputEmail4.campo,
                        "telefono": inputPhone4.campo, "veredicto": selectVeredicto4.campo
                    })

                }


                if (selectGroup.campo >= 5) {

                    data.integrantesGrupo.push({
                        "nombre": inputName5.campo, "apellido": inputSurname5.campo,
                        "cedula": inputIdentificationCard5.campo, "correo": inputEmail5.campo,
                        "telefono": inputPhone5.campo, "veredicto": selectVeredicto5.campo
                    })

                }


                // ------------------------------------------------------------------

                if (selectJurado.campo >= 2) {

                    data.jurados.push({
                        "nombre": inputJuradoName2.campo, "apellido": inputJuradoSurname2.campo,
                        "cedula": inputJuradoIdentificationCard2.campo, "correo": inputJuradoEmail2.campo,
                        "telefono": inputJuradoPhone2.campo
                    })

                }

                if (selectJurado.campo >= 3) {

                    data.jurados.push({
                        "nombre": inputJuradoName3.campo, "apellido": inputJuradoSurname3.campo,
                        "cedula": inputJuradoIdentificationCard3.campo, "correo": inputJuradoEmail3.campo,
                        "telefono": inputJuradoPhone3.campo
                    })

                }

                if (selectJurado.campo >= 4) {

                    data.jurados.push({
                        "nombre": inputJuradoName4.campo, "apellido": inputJuradoSurname4.campo,
                        "cedula": inputJuradoIdentificationCard4.campo, "correo": inputJuradoEmail4.campo,
                        "telefono": inputJuradoPhone4.campo
                    })

                }

                if (selectJurado.campo >= 5) {

                    data.jurados.push({
                        "nombre": inputJuradoName5.campo, "apellido": inputJuradoSurname5.campo,
                        "cedula": inputJuradoIdentificationCard5.campo, "correo": inputJuradoEmail5.campo,
                        "telefono": inputJuradoPhone5.campo
                    })

                }

                if (selectJurado.campo >= 6) {

                    data.jurados.push({
                        "nombre": inputJuradoName6.campo, "apellido": inputJuradoSurname6.campo,
                        "cedula": inputJuradoIdentificationCard6.campo, "correo": inputJuradoEmail6.campo,
                        "telefono": inputJuradoPhone6.campo
                    })

                }


                let data1 = new FormData();
                let data2 = new FormData();
                let data3 = new FormData();
                let data4 = new FormData();
                let data5 = new FormData();

                if (observations.campo.length >= 1) {

                    data1.append("file", observations.campo[0].file);
                    const r1 = await saveADefenseFile({ "data": data1, "id": theIdProject });
                    r1.descripcion = "OBSERVACIONES";
                    data.datoArchivos.push(r1);

                }

                if (projectDocumentation.campo.length >= 1) {

                    data2.append("file", projectDocumentation.campo[0].file);
                    const r2 = await saveADefenseFile({ "data": data2, "id": theIdProject });
                    r2.descripcion = "DOCUMENTACION DEL PROYECTO";
                    data.datoArchivos.push(r2);

                }

                if (projectResult.campo.length >= 1) {

                    data3.append("file", projectResult.campo[0].file);
                    const r3 = await saveADefenseFile({ "data": data3, "id": theIdProject });
                    r3.descripcion = "RESULTADO DEL PROYECTO";
                    data.datoArchivos.push(r3);

                }

                if (openingAct.campo.length >= 1) {

                    data4.append("file", openingAct.campo[0].file);
                    const r4 = await saveADefenseFile({ "data": data4, "id": theIdProject });
                    r4.descripcion = "ACTA DE APERTURA"
                    data.datoArchivos.push(r4);

                }

                if (verdict.campo.length >= 1) {

                    data5.append("file", verdict.campo[0].file);
                    const r5 = await saveADefenseFile({ "data": data5, "id": theIdProject });
                    r5.descripcion = "VEREDICTO"
                    data.datoArchivos.push(r5);

                }

                const rs = await registerCompleteProjectST(data);

                if (rs === true) {
                    navigate(`${base}/groups`);
                }


            } else {

                if (fe === 3) {

                    MySwal.fire({
                        title: 'Error en conexión, cargando Datos',
                        confirmButtonColor: '#0138D0',
                        cancelButtonColor: '#A5060A',
                        allowOutsideClick: false,
                        showDenyButton: true,
                        denyButtonText: `Regresar`,
                        showConfirmButton: false,
                        didOpen: () => {
                            MySwal.showLoading();
                        }

                    }).then(async (result) => {

                        if (result.isDenied) {
                            navigate(`${base}/groups`);
                        }

                    })

                } else {

                    fe++;

                    funcionCargaFinal(false, fe);
                }

            }


        }


        await funcionCargaFinal(true, 0);



    }

    return (

        <Col className="">
            <Row>
                <Col className='shadow secondary_b'>

                    <Row className="pt-5 ps-4 ms-1 pb-4">
                        <h1>Incluir proyecto</h1>
                    </Row>

                    <Row className='pb-5 ps-5'>
                        <Col className='py-2'>

                            <Row className='pb-3'>
                                <Col className=''>

                                    <Row className="pb-3">
                                        <h4>Datos del grupo</h4>
                                    </Row>

                                    <Row className="ps-2">

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Plan"
                                                name="plan"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputPlan}
                                                cambiarEstado={changeInputPlan}
                                                expresionRegular={expresiones.plan}
                                            />
                                        </Col>

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Periodo"
                                                name="Periodo"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputPeriodo}
                                                cambiarEstado={changeInputPeriodo}
                                                expresionRegular={expresiones.plan}
                                            />
                                        </Col>

                                        <Col className='col-2'>
                                            <ComponentInput
                                                textLabel="Trayecto"
                                                name="Trayecto"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputTrayecto}
                                                cambiarEstado={changeInputTrayecto}
                                                expresionRegular={expresiones.plan}
                                            />
                                        </Col>

                                        <Col className='col-2'>
                                            <ComponentInput
                                                textLabel="Seccion"
                                                name="Seccion"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputSeccion}
                                                cambiarEstado={changeInputSeccion}
                                                expresionRegular={expresiones.plan}
                                            />
                                        </Col>

                                    </Row>

                                </Col>
                            </Row>

                            {/*---------------- Docente en aula -----------------------------------------------*/}

                            <Row className=''>
                                <Col>

                                    <Row className="pb-3">
                                        <h5>Docente en aula</h5>
                                    </Row>

                                    <Row className='ps-2'>

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Nombre"
                                                name="DocenteName"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputDocenteName}
                                                cambiarEstado={changeInputDocenteName}
                                                expresionRegular={expresiones.name}
                                            />
                                        </Col>

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Apellido"
                                                name="DocenteSurname"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputDocenteSurname}
                                                cambiarEstado={changeInputDocenteSurname}
                                                expresionRegular={expresiones.surname}
                                            />
                                        </Col>

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Cedula"
                                                name="DocenteIdentificationCard"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputDocenteIdentificationCard}
                                                cambiarEstado={changeInputDocenteIdentificationCard}
                                                expresionRegular={expresiones.id}
                                            />
                                        </Col>

                                    </Row>

                                    <Row className='ps-2 pt-3'>

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Correo"
                                                name="DocenteEmail"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputDocenteEmail}
                                                cambiarEstado={changeInputDocenteEmail}
                                                expresionRegular={expresiones.email}
                                            />
                                        </Col>

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Telefono"
                                                name="DocentePhone"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputDocentePhone}
                                                cambiarEstado={changeInputDocentePhone}
                                                expresionRegular={expresiones.phone}
                                            />
                                        </Col>

                                        <Col>
                                        </Col>

                                    </Row>

                                </Col>
                            </Row>

                            {/*-------------------- Integrantes del grupo --------------------------------------*/}

                            <Row className='pt-4'>
                                <Col className="">

                                    <Row className="pb-3">
                                        <h5>Integrantes del grupo</h5>
                                    </Row>

                                    <Row className="pb-3 ps-2">
                                        <Col className="col-3">
                                            <ComponentSelect
                                                textLabel="Numero de integrantes"
                                                name="lengthNum"
                                                title={"integrantes"}
                                                style="inputSelect"
                                                option={theOption}
                                                estado={selectGroup}
                                                cambiarEstado={changeSelectGroup}
                                            />
                                        </Col>
                                    </Row>

                                    <Row className='ps-2'>
                                        <Col className="">

                                            <Row className='pt-2'>
                                                <Col>

                                                    <Row className=''>
                                                        <h6>Primer integrante</h6>

                                                        <Col className='col-3'>
                                                            <ComponentInput
                                                                textLabel="Nombre"
                                                                name="name1"
                                                                style="input"
                                                                bootStrap="form-control"
                                                                estado={inputName1}
                                                                cambiarEstado={changeInputName1}
                                                                expresionRegular={expresiones.name}
                                                            />
                                                        </Col>

                                                        <Col className='col-3'>
                                                            <ComponentInput
                                                                textLabel="Apellido"
                                                                name="surname1"
                                                                style="input"
                                                                bootStrap="form-control"
                                                                estado={inputSurname1}
                                                                cambiarEstado={changeInputSurname1}
                                                                expresionRegular={expresiones.surname}
                                                            />
                                                        </Col>

                                                        <Col className='col-3'>
                                                            <ComponentInput
                                                                textLabel="Cedula"
                                                                name="identificationCard1"
                                                                style="input"
                                                                bootStrap="form-control"
                                                                estado={inputIdentificationCard1}
                                                                cambiarEstado={changeInputIdentificationCard1}
                                                                expresionRegular={expresiones.id}
                                                            />
                                                        </Col>

                                                    </Row>

                                                    <Row className='pt-2'>

                                                        <Col className='col-3'>
                                                            <ComponentInput
                                                                textLabel="Correo"
                                                                name="email1"
                                                                style="input"
                                                                bootStrap="form-control"
                                                                estado={inputEmail1}
                                                                cambiarEstado={changeInputEmail1}
                                                                expresionRegular={expresiones.email}
                                                            />
                                                        </Col>

                                                        <Col className='col-3'>
                                                            <ComponentInput
                                                                textLabel="Telefono"
                                                                name="phone1"
                                                                style="input"
                                                                bootStrap="form-control"
                                                                estado={inputPhone1}
                                                                cambiarEstado={changeInputPhone1}
                                                                expresionRegular={expresiones.phone}
                                                            />
                                                        </Col>

                                                        <Col className='col-3'>
                                                            <ComponentSelect
                                                                textLabel={`veredicto`}
                                                                name="veredicto1"
                                                                title={"veredicto"}
                                                                style="inputSelect"
                                                                option={optionVeredicto}
                                                                estado={selectVeredicto1}
                                                                cambiarEstado={changeSelectVeredicto1}
                                                            // searchFunction={pullVeredicto}
                                                            // disabled={!!dataProjectToDefend && !!dataProjectToDefend.data.dataGrupo.estudiantes[0] ? false : true}
                                                            />
                                                        </Col>

                                                    </Row>

                                                </Col>
                                            </Row>

                                            {selectGroup.campo >= 2 ? (
                                                <Row className='pt-3'>
                                                    <Col>

                                                        <Row className=''>
                                                            <h6>Segundo integrante</h6>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Nombre"
                                                                    name="name2"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputName2}
                                                                    cambiarEstado={changeInputName2}
                                                                    expresionRegular={expresiones.name}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Apellido"
                                                                    name="surname2"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputSurname2}
                                                                    cambiarEstado={changeInputSurname2}
                                                                    expresionRegular={expresiones.surname}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Cedula"
                                                                    name="identificationCard2"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputIdentificationCard2}
                                                                    cambiarEstado={changeInputIdentificationCard2}
                                                                    expresionRegular={expresiones.id}
                                                                />
                                                            </Col>

                                                        </Row>

                                                        <Row className='pt-2'>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Correo"
                                                                    name="email2"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputEmail2}
                                                                    cambiarEstado={changeInputEmail2}
                                                                    expresionRegular={expresiones.email}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Telefono"
                                                                    name="phone2"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputPhone2}
                                                                    cambiarEstado={changeInputPhone2}
                                                                    expresionRegular={expresiones.phone}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentSelect
                                                                    textLabel={`veredicto`}
                                                                    name="veredicto2"
                                                                    title={"veredicto"}
                                                                    style="inputSelect"
                                                                    option={optionVeredicto}
                                                                    estado={selectVeredicto2}
                                                                    cambiarEstado={changeSelectVeredicto2}
                                                                // searchFunction={pullVeredicto}
                                                                // disabled={!!dataProjectToDefend && !!dataProjectToDefend.data.dataGrupo.estudiantes[0] ? false : true}
                                                                />
                                                            </Col>

                                                        </Row>

                                                    </Col>
                                                </Row>
                                            ) : null}

                                            {selectGroup.campo >= 3 ? (
                                                <Row className='pt-3'>
                                                    <Col>

                                                        <Row className=''>
                                                            <h6>Tercer integrante</h6>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Nombre"
                                                                    name="name3"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputName3}
                                                                    cambiarEstado={changeInputName3}
                                                                    expresionRegular={expresiones.name}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Apellido"
                                                                    name="surname3"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputSurname3}
                                                                    cambiarEstado={changeInputSurname3}
                                                                    expresionRegular={expresiones.surname}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Cedula"
                                                                    name="identificationCard3"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputIdentificationCard3}
                                                                    cambiarEstado={changeInputIdentificationCard3}
                                                                    expresionRegular={expresiones.id}
                                                                />
                                                            </Col>

                                                        </Row>

                                                        <Row className='pt-2'>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Correo"
                                                                    name="email3"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputEmail3}
                                                                    cambiarEstado={changeInputEmail3}
                                                                    expresionRegular={expresiones.email}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Telefono"
                                                                    name="phone3"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputPhone3}
                                                                    cambiarEstado={changeInputPhone3}
                                                                    expresionRegular={expresiones.phone}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentSelect
                                                                    textLabel={`veredicto`}
                                                                    name="veredicto3"
                                                                    title={"veredicto"}
                                                                    style="inputSelect"
                                                                    option={optionVeredicto}
                                                                    estado={selectVeredicto3}
                                                                    cambiarEstado={changeSelectVeredicto3}
                                                                // searchFunction={pullVeredicto}
                                                                // disabled={!!dataProjectToDefend && !!dataProjectToDefend.data.dataGrupo.estudiantes[0] ? false : true}
                                                                />
                                                            </Col>

                                                        </Row>

                                                    </Col>
                                                </Row>
                                            ) : null}

                                            {selectGroup.campo >= 4 ? (
                                                <Row className='pt-3'>
                                                    <Col>

                                                        <Row className=''>
                                                            <h6>Cuarto integrante</h6>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Nombre"
                                                                    name="name4"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputName4}
                                                                    cambiarEstado={changeInputName4}
                                                                    expresionRegular={expresiones.name}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Apellido"
                                                                    name="surname4"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputSurname4}
                                                                    cambiarEstado={changeInputSurname4}
                                                                    expresionRegular={expresiones.surname}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Cedula"
                                                                    name="identificationCard4"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputIdentificationCard4}
                                                                    cambiarEstado={changeInputIdentificationCard4}
                                                                    expresionRegular={expresiones.id}
                                                                />
                                                            </Col>

                                                        </Row>

                                                        <Row className='pt-2'>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Correo"
                                                                    name="email4"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputEmail4}
                                                                    cambiarEstado={changeInputEmail4}
                                                                    expresionRegular={expresiones.email}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Telefono"
                                                                    name="phone4"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputPhone4}
                                                                    cambiarEstado={changeInputPhone4}
                                                                    expresionRegular={expresiones.phone}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentSelect
                                                                    textLabel={`veredicto`}
                                                                    name="veredicto4"
                                                                    title={"veredicto"}
                                                                    style="inputSelect"
                                                                    option={optionVeredicto}
                                                                    estado={selectVeredicto4}
                                                                    cambiarEstado={changeSelectVeredicto4}
                                                                // searchFunction={pullVeredicto}
                                                                // disabled={!!dataProjectToDefend && !!dataProjectToDefend.data.dataGrupo.estudiantes[0] ? false : true}
                                                                />
                                                            </Col>

                                                        </Row>

                                                    </Col>
                                                </Row>
                                            ) : null}

                                            {selectGroup.campo >= 5 ? (
                                                <Row className='pt-3'>
                                                    <Col>

                                                        <Row className=''>
                                                            <h6>Quinto integrante</h6>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Nombre"
                                                                    name="name5"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputName5}
                                                                    cambiarEstado={changeInputName5}
                                                                    expresionRegular={expresiones.name}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Apellido"
                                                                    name="surname5"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputSurname5}
                                                                    cambiarEstado={changeInputSurname5}
                                                                    expresionRegular={expresiones.surname}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Cedula"
                                                                    name="identificationCard5"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputIdentificationCard5}
                                                                    cambiarEstado={changeInputIdentificationCard5}
                                                                    expresionRegular={expresiones.id}
                                                                />
                                                            </Col>

                                                        </Row>

                                                        <Row className='pt-2'>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Correo"
                                                                    name="email5"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputEmail5}
                                                                    cambiarEstado={changeInputEmail5}
                                                                    expresionRegular={expresiones.email}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentInput
                                                                    textLabel="Telefono"
                                                                    name="phone5"
                                                                    style="input"
                                                                    bootStrap="form-control"
                                                                    estado={inputPhone5}
                                                                    cambiarEstado={changeInputPhone5}
                                                                    expresionRegular={expresiones.phone}
                                                                />
                                                            </Col>

                                                            <Col className='col-3'>
                                                                <ComponentSelect
                                                                    textLabel={`veredicto`}
                                                                    name="veredicto5"
                                                                    title={"veredicto"}
                                                                    style="inputSelect"
                                                                    option={optionVeredicto}
                                                                    estado={selectVeredicto5}
                                                                    cambiarEstado={changeSelectVeredicto5}
                                                                // searchFunction={pullVeredicto}
                                                                // disabled={!!dataProjectToDefend && !!dataProjectToDefend.data.dataGrupo.estudiantes[0] ? false : true}
                                                                />
                                                            </Col>

                                                        </Row>

                                                    </Col>
                                                </Row>
                                            ) : null}

                                        </Col>
                                    </Row>

                                </Col>
                            </Row>

                            {/*---------------------- Ubicacion del proyecto --------------------------------------*/}

                            <Row className='pt-4'>
                                <Col>

                                    <Row className="pb-3">
                                        <h5>Ubicacion del proyecto</h5>
                                    </Row>

                                    <Row className='ps-2 pb-3'>

                                        <Col className="col-3">
                                            <ComponentSelect
                                                textLabel="Municipio"
                                                name="Municipio"
                                                title="Municipio"
                                                style="inputSelect"
                                                option={allMunicipalities}
                                                estado={selectMunicipio}
                                                cambiarEstado={changeSelectMunicipio}
                                                changeFunction={functionFilterParishes}
                                                disabled={activeSelection.municipio}
                                            />
                                        </Col>

                                        <Col className="col-3">

                                            <ComponentSelect
                                                textLabel="Parroquia"
                                                name="Parroquia"
                                                title="Parroquia"
                                                style="inputSelect"
                                                option={optionParroquia}
                                                estado={selectParroquia}
                                                cambiarEstado={changeSelectParroquia}
                                                changeFunction={functionFilterCommunity}
                                                disabled={activeSelection.parroquia}
                                            />

                                        </Col>

                                        <Col className="col-3 flex-row position-relative">

                                            <ComponentSelect
                                                textLabel="Comunidad"
                                                name="comunidad"
                                                title="comunidad"
                                                style="inputSelect"
                                                option={dataCommunity}
                                                estado={selectComunidad}
                                                cambiarEstado={changeSelectComunidad}
                                                changeFunction={functionFilterCommunityCouncil}
                                                disabled={activeSelection.comunidad}
                                            />

                                            {/* {activeSelection.comunidad === false ? */}

                                            <div className="position-relative">
                                                <div className="position-absolute p-0" style={{ bottom: "20px", right: "-20px" }}>
                                                    <img
                                                        id="101ComunidadAdd"
                                                        title='Agregar una opcion'
                                                        src="/boton-agregarSelect2.png"
                                                        alt="icon"
                                                        onClick={editOption}
                                                    />
                                                </div>
                                                <div className="position-absolute" style={{ bottom: "0px", right: "-20px" }}>
                                                    <img
                                                        id="101ComunidadEdit"
                                                        title='Editar la opcion'
                                                        src="/editarSelect2.png"
                                                        alt="icon"
                                                        onClick={editOption}
                                                    />
                                                </div>
                                            </div>

                                        </Col>
                                    </Row>

                                    <Row className='ps-2'>

                                        <Col className="col-3">

                                            <ComponentSelect
                                                textLabel="Consejo comunal"
                                                name="consejoComunal"
                                                title="consejo comunal"
                                                style="inputSelect"
                                                option={dataCommunalCouncil}
                                                estado={selectConsejoComunal}
                                                cambiarEstado={changeSelectConsejoComunal}
                                                disabled={activeSelection.consejoComunal}
                                            />

                                            {/* {activeSelection.consejoComunal === false ? */}

                                            <div className="position-relative">
                                                <div className="position-absolute p-0" style={{ bottom: "20px", right: "-20px" }}>
                                                    <img
                                                        id="102ConsejoComunalAdd"
                                                        title='Agregar una opcion'
                                                        src="/boton-agregarSelect2.png"
                                                        alt="icon"
                                                        onClick={editOption}
                                                    />
                                                </div>
                                                <div className="position-absolute" style={{ bottom: "0px", right: "-20px" }}>
                                                    <img
                                                        id="102ConsejoComunalEdit"
                                                        title='Editar la opcion'
                                                        src="/editarSelect2.png"
                                                        alt="icon"
                                                        onClick={editOption}
                                                    />
                                                </div>
                                            </div>

                                        </Col>

                                        <Col></Col>

                                        <Col></Col>
                                    </Row>

                                </Col>
                            </Row>

                            {/*---------------------- Tutor comunitario --------------------------------------*/}

                            <Row className='pt-4'>
                                <Col>

                                    <Row className="pb-3">
                                        <h5>Tutor comunitario</h5>
                                    </Row>

                                    <Row className='ps-2 pb-3'>

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Nombre"
                                                name="TutorComunidadName"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputTutorComunidadName}
                                                cambiarEstado={changeInputTutorComunidadName}
                                                expresionRegular={expresiones.name}
                                            />
                                        </Col>

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Apellido"
                                                name="TutorComunidadSurname"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputTutorComunidadSurname}
                                                cambiarEstado={changeInputTutorComunidadSurname}
                                                expresionRegular={expresiones.surname}
                                            />
                                        </Col>

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Cedula"
                                                name="TutorComunidadIdentificationCard"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputTutorComunidadIdentificationCard}
                                                cambiarEstado={changeInputTutorComunidadIdentificationCard}
                                                expresionRegular={expresiones.id}
                                            />
                                        </Col>

                                    </Row>

                                    <Row className='ps-2'>

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Correo"
                                                name="TutorComunidadEmail"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputTutorComunidadEmail}
                                                cambiarEstado={changeInputTutorComunidadEmail}
                                                expresionRegular={expresiones.email}
                                            />
                                        </Col>

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Telefono"
                                                name="TutorComunidadPhone"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputTutorComunidadPhone}
                                                cambiarEstado={changeInputTutorComunidadPhone}
                                                expresionRegular={expresiones.phone}
                                            />
                                        </Col>

                                        <Col></Col>

                                    </Row>

                                </Col>
                            </Row>

                            {/*---------------------- Tutor universitario --------------------------------------*/}

                            <Row className='pt-4'>
                                <Col>

                                    <Row className="pb-3">
                                        <h5>Tutor universitario</h5>
                                    </Row>

                                    <Row className='ps-2 pb-2 pb-3'>
                                        <Col>

                                            <Row className="pb-1">
                                                <h6>Tutor académico</h6>
                                            </Row>

                                            <Row className=''>

                                                <Col className='col-3'>
                                                    <ComponentInput
                                                        textLabel="Nombre"
                                                        name="TutorName1"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputTutorName1}
                                                        cambiarEstado={changeInputTutorName1}
                                                        expresionRegular={expresiones.name}
                                                    />
                                                </Col>

                                                <Col className='col-3'>
                                                    <ComponentInput
                                                        textLabel="Apellido"
                                                        name="TutorSurname1"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputTutorSurname1}
                                                        cambiarEstado={changeInputTutorSurname1}
                                                        expresionRegular={expresiones.surname}
                                                    />
                                                </Col>

                                                <Col className='col-3'>
                                                    <ComponentInput
                                                        textLabel="Cedula"
                                                        name="TutorIdentificationCard1"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputTutorIdentificationCard1}
                                                        cambiarEstado={changeInputTutorIdentificationCard1}
                                                        expresionRegular={expresiones.id}
                                                    />
                                                </Col>

                                            </Row>

                                            <Row className='pt-2'>

                                                <Col className='col-3'>
                                                    <ComponentInput
                                                        textLabel="Correo"
                                                        name="TutorEmail1"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputTutorEmail1}
                                                        cambiarEstado={changeInputTutorEmail1}
                                                        expresionRegular={expresiones.email}
                                                    />
                                                </Col>

                                                <Col className='col-3'>
                                                    <ComponentInput
                                                        textLabel="Telefono"
                                                        name="TutorPhone1"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputTutorPhone1}
                                                        cambiarEstado={changeInputTutorPhone1}
                                                        expresionRegular={expresiones.phone}
                                                    />
                                                </Col>

                                                <Col></Col>

                                            </Row>

                                        </Col>
                                    </Row>

                                    <Row className='ps-2 pt-2'>
                                        <Col>

                                            <Row className="pb-1">
                                                <h6>Tutor técnico</h6>
                                            </Row>

                                            <Row className=''>

                                                <Col className='col-3'>
                                                    <ComponentInput
                                                        textLabel="Nombre"
                                                        name="TutorName2"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputTutorName2}
                                                        cambiarEstado={changeInputTutorName2}
                                                        expresionRegular={expresiones.name}
                                                    />
                                                </Col>

                                                <Col className='col-3'>
                                                    <ComponentInput
                                                        textLabel="Apellido"
                                                        name="TutorSurname2"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputTutorSurname2}
                                                        cambiarEstado={changeInputTutorSurname2}
                                                        expresionRegular={expresiones.surname}
                                                    />
                                                </Col>

                                                <Col className='col-3'>
                                                    <ComponentInput
                                                        textLabel="Cedula"
                                                        name="TutorIdentificationCard2"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputTutorIdentificationCard2}
                                                        cambiarEstado={changeInputTutorIdentificationCard2}
                                                        expresionRegular={expresiones.id}
                                                    />
                                                </Col>

                                            </Row>

                                            <Row className='pt-2'>

                                                <Col className='col-3'>
                                                    <ComponentInput
                                                        textLabel="Correo"
                                                        name="TutorEmail2"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputTutorEmail2}
                                                        cambiarEstado={changeInputTutorEmail2}
                                                        expresionRegular={expresiones.email}
                                                    />
                                                </Col>

                                                <Col className='col-3'>
                                                    <ComponentInput
                                                        textLabel="Telefono"
                                                        name="TutorPhone2"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputTutorPhone2}
                                                        cambiarEstado={changeInputTutorPhone2}
                                                        expresionRegular={expresiones.phone}
                                                    />
                                                </Col>

                                                <Col></Col>

                                            </Row>

                                        </Col>
                                    </Row>

                                </Col>
                            </Row>

                            {/*---------------------- Proyecto --------------------------------------*/}

                            <Row className='pt-4'>
                                <Col>

                                    <Row className="pb-3">
                                        <h5>Proyecto</h5>
                                    </Row>

                                    <Row className='ps-2'>
                                        <Col>

                                            <Row className='pb-2 pb-3'>
                                                <Col className='col-3'>
                                                    <ComponentSelect
                                                        textLabel="Tipo de proyecto"
                                                        name="tipoProyecto"
                                                        title="tipo de proyecto"
                                                        style="inputSelect"
                                                        estado={selectTypeProjects}
                                                        cambiarEstado={changeSelectTypeProjects}
                                                        option={allTypeProjects}
                                                    />
                                                </Col>

                                                <Col className='col-3'>

                                                    <ComponentSelect
                                                        textLabel="Linea de investigacion"
                                                        name="lineaDeInvestigacion"
                                                        title="linea de investigacion"
                                                        style="inputSelect"
                                                        option={allLineResearch}
                                                        estado={selectLineResearch}
                                                        cambiarEstado={changeSelectLineResearch}
                                                    />

                                                </Col>

                                                <Col className='col-3'>

                                                    <ComponentSelect
                                                        textLabel="Metodología"
                                                        name="metodologia"
                                                        title="metodologia"
                                                        style="inputSelect"
                                                        option={dataMethodology}
                                                        estado={selectMetodologia}
                                                        cambiarEstado={changeSelectMetodologia}
                                                    />

                                                    <div className="position-relative">
                                                        <div className="position-absolute p-0" style={{ bottom: "20px", right: "-20px" }}>
                                                            <img
                                                                id="103MetodologiaAdd"
                                                                title='Agregar una opcion'
                                                                src="/boton-agregarSelect2.png"
                                                                alt="icon"
                                                                onClick={editOption}
                                                            />
                                                        </div>
                                                        <div className="position-absolute" style={{ bottom: "0px", right: "-20px" }}>
                                                            <img
                                                                id="103MetodologiaEdit"
                                                                title='Editar la opcion'
                                                                src="/editarSelect2.png"
                                                                alt="icon"
                                                                onClick={editOption}
                                                            />
                                                        </div>
                                                    </div>

                                                </Col>

                                            </Row>

                                            <Row className=''>
                                                <Col className='col-5'>
                                                    <ComponentTextarea
                                                        textLabel="Titulo del proyecto"
                                                        name="tituloProyecto"
                                                        bootStrap="form-control"
                                                        estado={textareaProjectName}
                                                        cambiarEstado={changeTextareaProjectName}
                                                        expresionRegular={expresiones.title}
                                                    />
                                                </Col>

                                                <Col className='col-4'>
                                                    <ComponentInput
                                                        textLabel="Producto del proyecto"
                                                        name="producto"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputProducto}
                                                        cambiarEstado={changeInputProducto}
                                                        expresionRegular={expresiones.producto}
                                                    />
                                                </Col>

                                            </Row>

                                        </Col>
                                    </Row>

                                </Col>
                            </Row>

                            {/*---------------------- Defensa --------------------------------------*/}

                            <Row className='pt-4'>
                                <Col>

                                    <Row className="pb-3">
                                        <h5>Defensa del proyecto</h5>
                                    </Row>

                                    <Row className='ps-2 pb-2 pb-3'>

                                        <Col className='col-3'>
                                            <ComponentSelect
                                                textLabel="Modalidad de defensa"
                                                name="modalidadDefensa"
                                                title={"modalidad"}
                                                style="inputSelect"
                                                option={optiontModalidadDefensa}
                                                estado={selectModalidadDefensa}
                                                cambiarEstado={changeSelectModalidadDefensa}
                                            />
                                        </Col>

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Veredicto-Numero"
                                                name="veredictoNumero"
                                                style="input"
                                                bootStrap="form-control"
                                                type="text"
                                                estado={inputVeredictoNumero}
                                                cambiarEstado={changeInputVeredictoNumero}
                                                expresionRegular={expresiones.observacion}
                                            />
                                        </Col>

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Número de beneficiarios"
                                                name="numeroBeneficiarios"
                                                style="input"
                                                bootStrap="form-control"
                                                type="number"
                                                estado={inputBeneficiarios}
                                                cambiarEstado={changeInputBeneficiarios}
                                                expresionRegular={expresiones.beneficiarios}
                                            />
                                        </Col>

                                    </Row>

                                    <Row className='ps-2 pb-2 pb-3'>

                                        <Col className='col-3'>
                                            <ComponentInput
                                                textLabel="Fecha de defensa"
                                                name="fechaDefensa"
                                                style="input"
                                                bootStrap="form-control"
                                                type="date"
                                                estado={inputFechaDefensa}
                                                cambiarEstado={changeInputFechaDefensa}
                                            />
                                        </Col>

                                        <Col className='col-4'>
                                            <ComponentInput
                                                textLabel="Lugar de defensa"
                                                name="lugar"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputLugarDefensa}
                                                cambiarEstado={changeInputLugarDefensa}
                                                expresionRegular={expresiones.observacion}
                                            />
                                        </Col>

                                    </Row>

                                </Col>
                            </Row>

                            {/*---------------------- Inicio Jurado --------------------------------------*/}

                            <Row className='pt-4'>
                                <Col>

                                    <Row className="pb-2">
                                        <h5>Jurados Designados</h5>
                                    </Row>

                                    <Row className="pb-3 ps-2">
                                        <Col className="col-3">
                                            <ComponentSelect
                                                textLabel="Numero de jurado"
                                                name="lengthNum"
                                                title="jurado"
                                                style="inputSelect"
                                                option={theOptionJurado}
                                                estado={selectJurado}
                                                cambiarEstado={changeSelectJurado}
                                            />
                                        </Col>
                                    </Row>

                                    <Row className='ps-2 pb-4'>
                                        <Col>

                                            <Row className=''>
                                                <h6>Primer jurado Designado</h6>
                                            </Row>

                                            <Row className='pt-2'>

                                                <Col className="col-3">
                                                    <ComponentInput
                                                        textLabel="Nombre"
                                                        name="JuradoName1"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputJuradoName1}
                                                        cambiarEstado={changeInputJuradoName1}
                                                        expresionRegular={expresiones.name}
                                                    />
                                                </Col>

                                                <Col className="col-3">
                                                    <ComponentInput
                                                        textLabel="Apellido"
                                                        name="JuradoSurname1"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputJuradoSurname1}
                                                        cambiarEstado={changeInputJuradoSurname1}
                                                        expresionRegular={expresiones.surname}
                                                    />
                                                </Col>

                                                <Col className="col-3">
                                                    <ComponentInput
                                                        textLabel="Cedula"
                                                        name="JuradoIdentificationCard1"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputJuradoIdentificationCard1}
                                                        cambiarEstado={changeInputJuradoIdentificationCard1}
                                                        expresionRegular={expresiones.id}
                                                    />
                                                </Col>

                                            </Row>

                                            <Row className='pt-2'>

                                                <Col className="col-3">
                                                    <ComponentInput
                                                        textLabel="Correo"
                                                        name="JuradoEmail1"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputJuradoEmail1}
                                                        cambiarEstado={changeInputJuradoEmail1}
                                                        expresionRegular={expresiones.email}
                                                    />
                                                </Col>

                                                <Col className="col-3">
                                                    <ComponentInput
                                                        textLabel="Telefono"
                                                        name="phone1"
                                                        style="input"
                                                        bootStrap="form-control"
                                                        estado={inputJuradoPhone1}
                                                        cambiarEstado={changeInputJuradoPhone1}
                                                        expresionRegular={expresiones.phone}
                                                    />
                                                </Col>

                                                <Col></Col>

                                            </Row>

                                        </Col>
                                    </Row>

                                    {selectJurado.campo >= 2 ? (
                                        <Row className='ps-2 pb-4'>
                                            <Col>

                                                <Row className=''>
                                                    <h6>Segundo jurado Designado</h6>
                                                </Row>

                                                <Row className='pt-2'>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Nombre"
                                                            name="JuradoName2"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoName2}
                                                            cambiarEstado={changeInputJuradoName2}
                                                            expresionRegular={expresiones.name}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Apellido"
                                                            name="JuradoSurname2"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoSurname2}
                                                            cambiarEstado={changeInputJuradoSurname2}
                                                            expresionRegular={expresiones.surname}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Cedula"
                                                            name="JuradoIdentificationCard2"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoIdentificationCard2}
                                                            cambiarEstado={changeInputJuradoIdentificationCard2}
                                                            expresionRegular={expresiones.id}
                                                        />
                                                    </Col>

                                                </Row>

                                                <Row className='pt-2'>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Correo"
                                                            name="JuradoEmail2"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoEmail2}
                                                            cambiarEstado={changeInputJuradoEmail2}
                                                            expresionRegular={expresiones.email}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Telefono"
                                                            name="JuradoPhone2"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoPhone2}
                                                            cambiarEstado={changeInputJuradoPhone2}
                                                            expresionRegular={expresiones.phone}
                                                        />
                                                    </Col>

                                                    <Col></Col>

                                                </Row>

                                            </Col>
                                        </Row>
                                    ) : null}

                                    {selectJurado.campo >= 3 ? (
                                        <Row className='ps-2 pb-4'>
                                            <Col>

                                                <Row className=''>
                                                    <h6>Tercer jurado Designado</h6>
                                                </Row>

                                                <Row className='pt-2'>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Nombre"
                                                            name="JuradoName3"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoName3}
                                                            cambiarEstado={changeInputJuradoName3}
                                                            expresionRegular={expresiones.name}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Apellido"
                                                            name="JuradoSurname3"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoSurname3}
                                                            cambiarEstado={changeInputJuradoSurname3}
                                                            expresionRegular={expresiones.surname}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Cedula"
                                                            name="JuradoIdentificationCard3"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoIdentificationCard3}
                                                            cambiarEstado={changeInputJuradoIdentificationCard3}
                                                            expresionRegular={expresiones.id}
                                                        />
                                                    </Col>

                                                </Row>

                                                <Row className='pt-2'>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Correo"
                                                            name="JuradoEmail3"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoEmail3}
                                                            cambiarEstado={changeInputJuradoEmail3}
                                                            expresionRegular={expresiones.email}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Telefono"
                                                            name="JuradoPhone3"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoPhone3}
                                                            cambiarEstado={changeInputJuradoPhone3}
                                                            expresionRegular={expresiones.phone}
                                                        />
                                                    </Col>

                                                    <Col></Col>

                                                </Row>

                                            </Col>
                                        </Row>
                                    ) : null}

                                    {selectJurado.campo >= 4 ? (
                                        <Row className='ps-2 pb-4'>
                                            <Col>

                                                <Row className=''>
                                                    <h6>Cuarto jurado Designado</h6>
                                                </Row>

                                                <Row className='pt-2'>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Nombre"
                                                            name="JuradoName4"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoName4}
                                                            cambiarEstado={changeInputJuradoName4}
                                                            expresionRegular={expresiones.name}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Apellido"
                                                            name="JuradoSurname4"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoSurname4}
                                                            cambiarEstado={changeInputJuradoSurname4}
                                                            expresionRegular={expresiones.surname}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Cedula"
                                                            name="JuradoIdentificationCard4"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoIdentificationCard4}
                                                            cambiarEstado={changeInputJuradoIdentificationCard4}
                                                            expresionRegular={expresiones.id}
                                                        />
                                                    </Col>

                                                </Row>

                                                <Row className='pt-2'>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Correo"
                                                            name="JuradoEmail4"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoEmail4}
                                                            cambiarEstado={changeInputJuradoEmail4}
                                                            expresionRegular={expresiones.email}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Telefono"
                                                            name="JuradoPhone4"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoPhone4}
                                                            cambiarEstado={changeInputJuradoPhone4}
                                                            expresionRegular={expresiones.phone}
                                                        />
                                                    </Col>

                                                    <Col></Col>

                                                </Row>

                                            </Col>
                                        </Row>
                                    ) : null}

                                    {selectJurado.campo >= 5 ? (
                                        <Row className='ps-2 pb-4'>
                                            <Col>

                                                <Row className=''>
                                                    <h6>Quinto jurado Designado</h6>
                                                </Row>

                                                <Row className='pt-2'>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Nombre"
                                                            name="JuradoName5"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoName5}
                                                            cambiarEstado={changeInputJuradoName5}
                                                            expresionRegular={expresiones.name}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Apellido"
                                                            name="JuradoSurname5"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoSurname5}
                                                            cambiarEstado={changeInputJuradoSurname5}
                                                            expresionRegular={expresiones.surname}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Cedula"
                                                            name="JuradoIdentificationCard5"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoIdentificationCard5}
                                                            cambiarEstado={changeInputJuradoIdentificationCard5}
                                                            expresionRegular={expresiones.id}
                                                        />
                                                    </Col>

                                                </Row>

                                                <Row className='pt-2'>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Correo"
                                                            name="JuradoEmail5"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoEmail5}
                                                            cambiarEstado={changeInputJuradoEmail5}
                                                            expresionRegular={expresiones.email}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Telefono"
                                                            name="JuradoPhone5"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoPhone5}
                                                            cambiarEstado={changeInputJuradoPhone5}
                                                            expresionRegular={expresiones.phone}
                                                        />
                                                    </Col>

                                                    <Col></Col>

                                                </Row>

                                            </Col>
                                        </Row>
                                    ) : null}

                                    {selectJurado.campo >= 6 ? (
                                        <Row className='ps-2 pb-4'>
                                            <Col>

                                                <Row className=''>
                                                    <h6>Sexto jurado Designado</h6>
                                                </Row>

                                                <Row className='pt-2'>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Nombre"
                                                            name="JuradoName6"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoName6}
                                                            cambiarEstado={changeInputJuradoName6}
                                                            expresionRegular={expresiones.name}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Apellido"
                                                            name="JuradoSurname6"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoSurname6}
                                                            cambiarEstado={changeInputJuradoSurname6}
                                                            expresionRegular={expresiones.surname}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Cedula"
                                                            name="JuradoIdentificationCard6"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoIdentificationCard6}
                                                            cambiarEstado={changeInputJuradoIdentificationCard6}
                                                            expresionRegular={expresiones.id}
                                                        />
                                                    </Col>

                                                </Row>

                                                <Row className='pt-2'>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Correo"
                                                            name="JuradoEmail6"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoEmail6}
                                                            cambiarEstado={changeInputJuradoEmail6}
                                                            expresionRegular={expresiones.email}
                                                        />
                                                    </Col>

                                                    <Col className="col-3">
                                                        <ComponentInput
                                                            textLabel="Telefono"
                                                            name="JuradoPhone6"
                                                            style="input"
                                                            bootStrap="form-control"
                                                            estado={inputJuradoPhone6}
                                                            cambiarEstado={changeInputJuradoPhone6}
                                                            expresionRegular={expresiones.phone}
                                                        />
                                                    </Col>

                                                    <Col></Col>

                                                </Row>

                                            </Col>
                                        </Row>
                                    ) : null}

                                </Col>
                            </Row>

                            {/*---------------------- Fin Jurado --------------------------------------*/}

                            <Row className='pt-4'>
                                <Col>

                                    <Row className="pb-2">
                                        <h5>Archivos del proyecto</h5>
                                    </Row>

                                    <Row className='pb-3 ps-2'>
                                        <Col className='col-5'>
                                            <ComponentTextarea
                                                textLabel="Observaciones"
                                                name="observaciones"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={textareaObservaciones}
                                                cambiarEstado={changeTextareaObservaciones}
                                                expresionRegular={expresiones.observacion}
                                            />
                                        </Col>
                                        <Col className='col-6'>
                                            <h5>Observaciones</h5>
                                            <ComponentFile2
                                                id="01observations"
                                                estado={observations}
                                                cambiarEstado={changeObservations}
                                                typesExtensions=".pdf"
                                            />
                                        </Col>
                                    </Row>

                                    <Row className='pb-3 ps-2'>
                                        <Col className='col-5'>
                                            <h5>Documentacion del Proyecto</h5>
                                            <ComponentFile2
                                                id="01projectDocumentation"
                                                estado={projectDocumentation}
                                                cambiarEstado={changeProjectDocumentation}
                                                typesExtensions=".pdf"
                                            />
                                        </Col>
                                        <Col className='col-6'>
                                            <h5>Resultado del Proyecto</h5>
                                            <ComponentFile2
                                                id="01projectResults"
                                                estado={projectResult}
                                                cambiarEstado={changeProjectResult}
                                                typesExtensions=" .rar .zip"
                                                type="file"
                                            />
                                        </Col>
                                    </Row>

                                    <Row className='pb-3 ps-2'>
                                        <Col className='col-5'>
                                            <h5>Acta de apertura</h5>
                                            <ComponentFile2
                                                id="01openingAct"
                                                estado={openingAct}
                                                cambiarEstado={changeOpeningAct}
                                                typesExtensions=".pdf"
                                            />
                                        </Col>
                                        <Col className='col-6'>
                                            <h5>Veredicto</h5>
                                            <ComponentFile2
                                                id="01verdict"
                                                estado={verdict}
                                                cambiarEstado={changeVerdict}
                                                typesExtensions=".pdf"
                                            />
                                        </Col>
                                    </Row>

                                </Col>
                            </Row>

                            <Row className='pt-4 ps-4 pb-1'>
                                <Col className='d-grid'> <Button onClick={onSubmit} className="tertiary_b2 button_2" >Registrar</Button> </Col>
                                <Col className='d-grid'> <Button className="tertiary_b button_1" onClick={() => navigate(`${base}/groups`)} >Cancelar</Button> </Col>
                                <Col></Col>
                                <Col></Col>
                            </Row>

                        </Col>
                    </Row >
                </Col >
            </Row >
        </Col >

    );

}

export { RegistrarProyectoCompletoST };
