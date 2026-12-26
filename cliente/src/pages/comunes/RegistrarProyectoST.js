import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import projectContext from "../../contexts/projectST/projectContext";
import theOptionsContext from "../../contexts/theOptions/theOptionsContext";

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import { ComponentSelect } from '../../components/atoms/ComponentSelect';
import { ComponentInput } from '../../components/atoms/ComponentInput';
import { ComponentTextarea } from '../../components/atoms/ComponentTextarea';

import { baseDeRol } from "./roles";

const RegistrarProyectoST = ({ rol = "admin" }) => {

    const base = baseDeRol(rol, "st");

    const MySwal = withReactContent(Swal);
    const navigate = useNavigate();

    const ProjectContext = useContext(projectContext);
    const {
        groupData,
        createProject,
        aProjectGroup,
        editGroupProject
    } = ProjectContext;

    const TheOptionsContext = useContext(theOptionsContext);
    const {
        getMunicipalities, getParishes, getCommunity, getTypeProjects,
        getLineResearch, createCommunity, editCommunity, getCommunalCouncil,
        createCommunalCouncil, editCommunalCouncil, getMethodology, createMethodology,
        editMethodology, allMunicipalities, allParishes, allTypeProjects,
        allLineResearch, dataCommunity, dataCommunalCouncil, dataMethodology
    } = TheOptionsContext;

    const [newProject, changeNewProject] = useState(groupData);
    const [editProject, changeEditProject] = useState(aProjectGroup);

    // Ubicacion del proyecto
    const [selectMunicipio, changeSelectMunicipio] = useState({ campo: null, valido: null });
    const [selectParroquia, changeSelectParroquia] = useState({ campo: null, valido: null });
    const [optionParroquia, changeOptionParroquia] = useState([]);
    const [selectComunidad, changeSelectComunidad] = useState({ campo: null, valido: null });
    const [selectConsejoComunal, changeSelectConsejoComunal] = useState({ campo: null, valido: null });

    const [activeSelection, changeActiveSelection] = useState({ municipio: false, parroquia: true, comunidad: true, consejoComunal: true });

    // Tutor comunitario
    const [inputName1, changeInputName1] = useState({ campo: null, valido: null });
    const [inputSurname1, changeInputSurname1] = useState({ campo: null, valido: null });
    const [inputIdentificationCard1, changeInputIdentificationCard1] = useState({ campo: null, valido: null });
    const [inputEmail1, changeInputEmail1] = useState({ campo: null, valido: null });
    const [inputPhone1, changeInputPhone1] = useState({ campo: null, valido: null });
    // Tutor universitario
    // Académico
    const [inputIdentificationCard2, changeInputIdentificationCard2] = useState({ campo: null, valido: null });
    const [inputEmail2, changeInputEmail2] = useState({ campo: null, valido: null });
    const [inputPhone2, changeInputPhone2] = useState({ campo: null, valido: null });
    // técnico
    const [inputIdentificationCard3, changeInputIdentificationCard3] = useState({ campo: null, valido: null });
    const [inputEmail3, changeInputEmail3] = useState({ campo: null, valido: null });
    const [inputPhone3, changeInputPhone3] = useState({ campo: null, valido: null });
    // Datos del proyecto
    const [selectTypeProjects, changeSelectTypeProjects] = useState({ campo: null, valido: null });
    const [selectLineResearch, changeSelectLineResearch] = useState({ campo: null, valido: null });
    const [selectMetodologia, changeSelectMetodologia] = useState({ campo: null, valido: null });
    const [inputProducto, changeInputProducto] = useState({ campo: null, valido: null });
    const [textareaProjectName, changeTextareaProjectName] = useState({ campo: null, valido: null });


    useEffect(() => {

        getMunicipalities();
        getParishes();
        getTypeProjects();
        getLineResearch();
        getMethodology();

        if (!!editProject) {
            functionLoadProject();
        }

    }, []);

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
        changeSelectComunidad({ ...selectComunidad, campo: 0, valido: null })
        changeSelectConsejoComunal({ ...selectConsejoComunal, campo: 0, valido: null })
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

                                await editMethodology({ "id": selectMetodologia.campo, "nombre": data });
                                await getMethodology();
                            }
                        })


                    }

                }

            }

        }



    }

    const onSubmit = async () => {

        // changeSelectMunicipio
        if (selectMunicipio.campo === 0 || selectMunicipio.campo === null || selectMunicipio.campo === "") {

            changeSelectMunicipio({ ...selectMunicipio, valido: false });
            return false;
        }

        // changeSelectParroquia
        if (selectParroquia.campo === 0 || selectParroquia.campo === null || selectParroquia.campo === "") {

            changeSelectParroquia({ ...selectParroquia, valido: false });
            return false;
        }

        // changeSelectComunidad
        if (selectComunidad.campo === 0 || selectComunidad.campo === null || selectComunidad.campo === "") {
            changeSelectComunidad({ ...selectComunidad, valido: false });
            return false;
        }

        // changeSelectConsejoComunal
        if (selectConsejoComunal.campo === 0 || selectConsejoComunal.campo === null || selectConsejoComunal.campo === "") {
            changeSelectConsejoComunal({ ...selectConsejoComunal, valido: false });
            return false;
        }

        // changeInputName1
        if (inputName1.campo === null || inputName1.campo === "") {
            changeInputName1({ ...inputName1, valido: false });
            return false;
        }

        // changeInputSurname1
        if (inputSurname1.campo === null || inputSurname1.campo === "") {
            changeInputSurname1({ ...inputSurname1, valido: false });
            return false;
        }

        // changeInputIdentificationCard1
        if (inputIdentificationCard1.campo === null || inputIdentificationCard1.campo === "") {
            changeInputIdentificationCard1({ ...inputIdentificationCard1, valido: false });
            return false;
        }

        // changeInputEmail1
        if (inputEmail1.campo === null || inputEmail1.campo === "") {
            changeInputEmail1({ ...inputEmail1, valido: false });
            return false;
        }

        // changeInputPhone1
        if (inputPhone1.campo === null || inputPhone1.campo === "") {
            changeInputPhone1({ ...inputPhone1, valido: false });
            return false;
        }
        // Tutor universitario
        // Académico

        // changeInputIdentificationCard2
        if (inputIdentificationCard2.campo === null || inputIdentificationCard2.campo === "") {
            changeInputIdentificationCard2({ ...inputIdentificationCard2, valido: false });
            return false;
        }

        // changeInputEmail2
        if (inputEmail2.campo === null || inputEmail2.campo === "") {
            changeInputEmail2({ ...inputEmail2, valido: false });
            return false;
        }

        // changeInputPhone2
        if (inputPhone2.campo === null || inputPhone2.campo === "") {
            changeInputPhone2({ ...inputPhone2, valido: false });
            return false;
        }
        // técnico

        // changeInputIdentificationCard3
        // if (inputIdentificationCard3.campo === null || inputIdentificationCard3.campo === "") {
        //     changeInputIdentificationCard3({ ...inputIdentificationCard3, valido: false });
        //     return false;
        // }

        // // changeInputEmail3
        // if (inputEmail3.campo === null || inputEmail3.campo === "") {
        //     changeInputEmail3({ ...inputEmail3, valido: false });
        //     return false;
        // }

        // // changeInputPhone3
        // if (inputPhone3.campo === null || inputPhone3.campo === "") {
        //     changeInputPhone3({ ...inputPhone3, valido: false });
        //     return false;
        // }
        // Datos del proyecto

        // changeSelectTypeProjects
        if (selectTypeProjects.campo === 0 || selectTypeProjects.campo === null || selectTypeProjects.campo === "") {
            changeSelectTypeProjects({ ...selectTypeProjects, valido: false });
            return false;
        }

        // changeSelectLineResearch
        if (selectLineResearch.campo === 0 || selectLineResearch.campo === null || selectLineResearch.campo === "") {
            changeSelectLineResearch({ ...selectLineResearch, valido: false });
            return false;
        }

        // changeSelectMetodologia
        if (selectMetodologia.campo === 0 || selectMetodologia.campo === null || selectMetodologia.campo === "") {
            changeSelectMetodologia({ ...selectMetodologia, valido: false });
            return false;
        }

        // changeTextareaProjectName  
        if (textareaProjectName.campo === null || textareaProjectName.campo === "") {
            changeTextareaProjectName({ ...textareaProjectName, valido: false });
            return false;
        }

        // changeInputProducto  
        if (inputProducto.campo === null || inputProducto.campo === "") {
            changeInputProducto({ ...inputProducto, valido: false });
            return false;
        }


        if (selectMunicipio.valido === false || selectParroquia.valido === false || selectComunidad.valido === false) {
            return false;
        }

        if (selectConsejoComunal.valido === false || inputName1.valido === false || inputSurname1.valido === false) {
            return false;
        }

        if (inputIdentificationCard1.valido === false || inputEmail1.valido === false || inputPhone1.valido === false) {
            return false;
        }

        if (inputIdentificationCard2.valido === false || inputEmail2.valido === false || inputPhone2.valido === false) {
            return false;
        }

        if (inputIdentificationCard3.valido === false || inputEmail3.valido === false || inputPhone3.valido === false) {

            if (inputIdentificationCard3.campo === null || inputIdentificationCard3.campo === "") {
                changeInputIdentificationCard3({ ...inputIdentificationCard3, valido: true });
            } else {
                return false;
            }

            if (inputEmail3.campo === null || inputEmail3.campo === "") {
                changeInputEmail3({ ...inputEmail3, valido: true });
            } else {
                return false;
            }

            if (inputPhone3.campo === null || inputPhone3.campo === "") {
                changeInputPhone3({ ...inputPhone3, valido: true });
            } else {
                return false;
            }
        }

        if (selectTypeProjects.valido === false || inputProducto.valido === false || selectLineResearch.valido === false || selectMetodologia.valido === false || textareaProjectName.valido === false) {
            return false;
        }

        if (!!editProject) {

            const dataEdit = {
                "id": editProject.dataProyecto.id,
                "id_grupo": editProject.dataGrupo.id,
                "id_tutorAcademico": editProject.dataProyecto.id_tutor_academico,
                "id_tutorTecnico": editProject.dataProyecto.id_tutor_tecnico,
                "id_tutor_comunidad": editProject.dataProyecto.id_tutor_comunidad,
                "municipio": selectMunicipio.campo,
                "parroquia": selectParroquia.campo,
                "comunidad": selectComunidad.campo,
                "consejoComunal": selectConsejoComunal.campo,
                "tutorComunitarioNombre": inputName1.campo,
                "tutorComunitarioApellido": inputSurname1.campo,
                "tutorComunitarioCedula": inputIdentificationCard1.campo != "" ? inputIdentificationCard1.campo : null,
                "tutorComunitarioCorreo": inputEmail1.campo,
                "tutorComunitarioTelefono": inputPhone1.campo != "" ? inputPhone1.campo : null,
                "tutorAcademicoCedula": inputIdentificationCard2.campo != "" ? inputIdentificationCard2.campo : null,
                "tutorAcademicoCorreo": inputEmail2.campo,
                "tutorAcademicoTelefono": inputPhone2.campo != "" ? inputPhone2.campo : null,
                "tutorTecnicoCedula": inputIdentificationCard3.campo != "" ? inputIdentificationCard3.campo : null,
                "tutorTecnicoCorreo": inputEmail3.campo,
                "tutorTecnicoTelefono": inputPhone3.campo != "" ? inputPhone3.campo : null,
                "tipoProyecto": selectTypeProjects.campo,
                "lineaInvestigacion": selectLineResearch.campo,
                "metodologia": selectMetodologia.campo,
                "producto": inputProducto.campo,
                "tituloProyecto": textareaProjectName.campo,
                "docentes": [{ "cedula": inputIdentificationCard2.campo, "tipo": "tutorAcademico" }, { "cedula": inputIdentificationCard3.campo, "tipo": "tutorTecnico" }]
            }

            const resp = await editGroupProject(dataEdit);

            if (resp === true) {

                navigate(`${base}/groups`)
            }

        } else {

            const data = {
                "id": newProject.id,
                "municipio": selectMunicipio.campo,
                "parroquia": selectParroquia.campo,
                "comunidad": selectComunidad.campo,
                "consejoComunal": selectConsejoComunal.campo,
                "tutorComunitarioNombre": inputName1.campo,
                "tutorComunitarioApellido": inputSurname1.campo,
                "tutorComunitarioCedula": inputIdentificationCard1.campo != "" ? inputIdentificationCard1.campo : null,
                "tutorComunitarioCorreo": inputEmail1.campo,
                "tutorComunitarioTelefono": inputPhone1.campo != "" ? inputPhone1.campo : null,
                "tutorAcademicoCedula": inputIdentificationCard2.campo != "" ? inputIdentificationCard2.campo : null,
                "tutorAcademicoCorreo": inputEmail2.campo,
                "tutorAcademicoTelefono": inputPhone2.campo != "" ? inputPhone2.campo : null,
                "tutorTecnicoCedula": inputIdentificationCard3.campo != "" ? inputIdentificationCard3.campo : null,
                "tutorTecnicoCorreo": inputEmail3.campo,
                "tutorTecnicoTelefono": inputPhone3.campo != "" ? inputPhone3.campo : null,
                "tipoProyecto": selectTypeProjects.campo,
                "lineaInvestigacion": selectLineResearch.campo,
                "metodologia": selectMetodologia.campo,
                "producto": inputProducto.campo,
                "tituloProyecto": textareaProjectName.campo,
                "docentes": [{ "cedula": inputIdentificationCard2.campo, "tipo": "tutorAcademico" }, { "cedula": inputIdentificationCard3.campo, "tipo": "tutorTecnico" }]
            }


            const resp = await createProject(data);

            if (resp === true) {

                navigate(`${base}/groups`)
            }

        }

    }

    const functionLoadProject = async () => {

        let theArray = [];

        for (const iterator of allParishes) {

            if (editProject.dataUbicacion.id_municipio === iterator.id_municipio) {

                theArray.push(iterator)
            }

        }

        await changeOptionParroquia(theArray);
        await getCommunity(editProject.dataUbicacion.id_parroquia)
        await getCommunalCouncil(editProject.dataUbicacion.id_comunidad);

        changeSelectMunicipio({ campo: editProject.dataUbicacion.id_municipio, valido: true });
        changeSelectParroquia({ campo: editProject.dataUbicacion.id_parroquia, valido: true });
        changeSelectComunidad({ campo: editProject.dataUbicacion.id_comunidad, valido: true });
        changeSelectConsejoComunal({ campo: editProject.dataUbicacion.id_consejocomunal, valido: true });
        changeActiveSelection({ municipio: false, parroquia: false, comunidad: false, consejoComunal: false });

        // Tutor comunitario 
        changeInputName1({ campo: editProject.dataTutorComunidad.nombre, valido: true });
        changeInputSurname1({ campo: editProject.dataTutorComunidad.apellido, valido: true });
        changeInputIdentificationCard1({ campo: editProject.dataTutorComunidad.cedula, valido: true });
        changeInputEmail1({ campo: editProject.dataTutorComunidad.correo, valido: true });
        changeInputPhone1({ campo: editProject.dataTutorComunidad.telefono, valido: true });

        // Académico
        changeInputIdentificationCard2({ campo: editProject.dataTutorAcademico.cedula, valido: true });
        changeInputEmail2({ campo: editProject.dataTutorAcademico.correo, valido: true });
        changeInputPhone2({ campo: editProject.dataTutorAcademico.telefono, valido: true });

        // técnico
        if (!!editProject.dataTutorTecnico) {
            changeInputIdentificationCard3({ campo: editProject.dataTutorTecnico.cedula, valido: true });
            changeInputEmail3({ campo: editProject.dataTutorTecnico.correo, valido: true });
            changeInputPhone3({ campo: editProject.dataTutorTecnico.telefono, valido: true });
        }

        // Datos del proyecto
        changeSelectTypeProjects({ campo: editProject.dataProyecto.id_tipo_proyecto, valido: true });
        changeSelectLineResearch({ campo: editProject.dataProyecto.id_linea_investigacion, valido: true });
        changeSelectMetodologia({ campo: editProject.dataProyecto.id_metodologia, valido: true });
        changeInputProducto({ campo: editProject.dataProyecto.producto, valido: true });
        changeTextareaProjectName({ campo: editProject.dataProyecto.titulo, valido: true });

    }

    const expresiones = {
        email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
        name: /^[a-zA-ZÀ-ÿ\s]{3,25}$/, // Letras y espacios, pueden llevar acentos.
        surname: /^[a-zA-ZÀ-ÿ\s]{3,30}$/, // Letras y espacios, pueden llevar acentos.
        id: /^[0-9]{8,8}$/, // Cedula solo numeros
        phone: /^[0-9]{11,11}$/, // numeros
        title: /^[a-zA-ZÀ-ÿ0-9 ,.()“”"']{50,500}$/, // titulos
        producto: /^[a-zA-ZÀ-ÿ0-9 ,.()“”"']{5,50}$/, // producto
    }

    return (

        <Col className="">
            <Row>
                <Col className='shadow secondary_b'>
                    <Row className='pt-3 ps-3 tertiary_b'>
                        <Col className='col-6 d-flex flex-row pt-0 pb-1 justify-content-between secondary_c2'>
                            <h6>
                                Plan #{!!newProject ? (<span>{newProject.plan}</span>) : !!editProject ? (editProject.dataGrupo.plan) : null}
                            </h6>

                            <h6>
                                Periodo #{!!newProject ? <span>{newProject.periodo}</span> : !!editProject ? (editProject.dataGrupo.periodo) : null}
                            </h6>

                            <h6>
                                Trayecto #{!!newProject ? <span>{newProject.trayecto}</span> : !!editProject ? (editProject.dataGrupo.trayecto) : null}
                            </h6>

                            <h6>
                                Sección #{!!newProject ? <span>{newProject.seccion}</span> : !!editProject ? (editProject.dataGrupo.seccion) : null}
                            </h6>
                        </Col>
                        <Col className=' d-flex flex-row pt-0 pb-1 justify-content-between secondary_c2'>
                            <h6>
                                Grupo #{!!newProject ? <span>{newProject.id}</span> : !!editProject ? (editProject.dataGrupo.id) : null}
                            </h6>
                        </Col>

                    </Row>
                    <Row className='pb-5'>
                        <Col className='py-2 px-5'>
                            <Row className='pb-3'>
                                <h1>{!!newProject ? ("Registrar proyecto") : ("Editar proyecto")}</h1>
                            </Row>

                            <Row className='pb-3 px-2'>
                                <h5>Ubicacion del proyecto</h5>

                                <Row className='ps-4 pb-3'>
                                    <Col>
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
                                    <Col>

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
                                    <Col className="flex-row position-relative">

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

                                        {activeSelection.comunidad === false ?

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
                                            : null
                                        }

                                    </Col>
                                </Row>

                                <Row className='ps-4 pb-3'>
                                    <Col>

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

                                        {activeSelection.consejoComunal === false ?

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

                                            : null
                                        }

                                    </Col>
                                    <Col></Col>
                                    <Col></Col>
                                </Row>

                                <Row className='ps-2 pb-3'>
                                    <h5>Tutor comunitario</h5>

                                    <Row className='ps-4'>

                                        <Col>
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

                                        <Col>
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

                                        <Col>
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

                                    <Row className='ps-4 pt-2'>

                                        <Col>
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

                                        <Col>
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

                                        <Col></Col>

                                    </Row>


                                </Row>


                                <Row className='ps-2 pb-2'>
                                    <h5>Tutor universitario</h5>

                                    <Row className='ps-4'>
                                        <Col>
                                            <ComponentInput
                                                textLabel="Cedula del tutor académico"
                                                name="inputIdentificationCard2"
                                                style="inputSelect"
                                                bootStrap="form-control"
                                                estado={inputIdentificationCard2}
                                                cambiarEstado={changeInputIdentificationCard2}
                                                expresionRegular={expresiones.id}
                                            />
                                        </Col>

                                        <Col>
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

                                        <Col>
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

                                    </Row>

                                    <Row className='ps-4 pt-2'>

                                        <Col>
                                            <ComponentInput
                                                textLabel="Cedula del tutor técnico"
                                                name="identificationCard3"
                                                style="inputSelect"
                                                bootStrap="form-control"
                                                estado={inputIdentificationCard3}
                                                cambiarEstado={changeInputIdentificationCard3}
                                                expresionRegular={expresiones.id}
                                            />
                                        </Col>

                                        <Col>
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

                                        <Col>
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

                                    </Row>

                                </Row>

                            </Row>
                            <Row className='ps-2 pb-3'>
                                <h5>Proyecto</h5>

                                <Row className='ps-4'>
                                    <Col>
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

                                    <Col>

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

                                    <Col>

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
                            </Row>

                            <Row className='ps-4'>
                                <Col>
                                    <ComponentTextarea
                                        textLabel="Titulo del proyecto"
                                        name="tituloProyecto"
                                        bootStrap="form-control"
                                        estado={textareaProjectName}
                                        cambiarEstado={changeTextareaProjectName}
                                        expresionRegular={expresiones.title}
                                    />
                                </Col>

                                <Col className="">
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

                            <Row className='pt-5 ps-4'>
                                <Col className='d-grid'> <Button onClick={onSubmit} className="tertiary_b2 button_2" >{!!newProject ? ("Asignar") : ("Editar")}</Button> </Col>
                                <Col className='d-grid'> <Button onClick={() => navigate(`${base}/groups`)} className="tertiary_b button_1" >Cancelar</Button> </Col>
                                <Col></Col>
                                <Col></Col>
                            </Row>

                        </Col>
                    </Row>
                </Col>
            </Row>
        </Col>

    );

}

export { RegistrarProyectoST };
