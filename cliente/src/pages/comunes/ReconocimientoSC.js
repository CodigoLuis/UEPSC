import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import groupSCContext from "../../contexts/groupSC/groupSCContext";

import projectSCContext from "../../contexts/projectSC/projectSCContext";

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import { ComponentSelect } from '../../components/atoms/ComponentSelect';
import { ComponentInput } from '../../components/atoms/ComponentInput';
import { ComponentTextarea } from '../../components/atoms/ComponentTextarea';
import { ComponentFile2 } from '../../components/atoms/ComponentFile2';
// import { DataTable } from '../../components/organisms/DataTable';

import '../../styles/group.css';

import { baseDeRol } from "./roles";

const ReconocimientoSC = ({ rol = "admin" }) => {

    const base = baseDeRol(rol, "sc");

    const MySwal = withReactContent(Swal);
    const navigate = useNavigate();

    const GroupSCContext = useContext(groupSCContext);
    const { searchPeriodsSC, allPeriodsSC, editPeriodsSC } = GroupSCContext;

    const ProjectSCContext = useContext(projectSCContext);
    const {
        thereIsAFinishedProjectRelatedToId,
        aFinishedProjectRelatedToId,
        clearProjectSCData,
        thereIsACompletedProjectRelatedToTheStudentsIReceive,
        saveAProjectFile,
        projectValidationSC
    } = ProjectSCContext;

    useEffect(() => {

        searchPeriodsSC();

        clearProjectSCData();

    }, []);

    // id del proyecto socio tecnologico
    const [inputIdProjectST, changeInputIdProjectST] = useState({ campo: null, valido: null });
    // (!!aFinishedProjectRelatedToId ? ( !!aFinishedProjectRelatedToId[0] && !!aFinishedProjectRelatedToId[0].id ? (true) : ( false )) : null )

    // numero de integrantes
    const [selectGroup, changeSelectGroup] = useState({ campo: null, valido: null });
    const [selectPeriodo, changeSelectPeriodo] = useState({ campo: null, valido: null });

    const [textareaProducto, changeTextareaProducto] = useState({ campo: null, valido: null });
    const [inputObservacion, changeInputObservacion] = useState({ campo: null, valido: null });
    const [textareaBeneficiarios, changeTextareaBeneficiarios] = useState({ campo: null, valido: null });

    const theOption = [
        { "id": 1, "option": "1 integrante" },
        { "id": 2, "option": "2 integrantes" },
        { "id": 3, "option": "3 integrantes" },
        { "id": 4, "option": "4 integrantes" },
        { "id": 5, "option": "5 integrantes" }
    ]

    const sexo = [
        { "id": "M", "option": "Masculino" },
        { "id": "F", "option": "Femenino" },
    ]

    // Primer integrante
    const [inputIdentificationCard1, changeInputIdentificationCard1] = useState({ campo: null, valido: null });
    const [inputEmail1, changeInputEmail1] = useState({ campo: null, valido: null });
    const [inputPhone1, changeInputPhone1] = useState({ campo: null, valido: null });
    const [selectSexo1, changeSelectSexo1] = useState({ campo: null, valido: null });

    // Segundo integrante
    const [inputIdentificationCard2, changeInputIdentificationCard2] = useState({ campo: null, valido: null });
    const [inputEmail2, changeInputEmail2] = useState({ campo: null, valido: null });
    const [inputPhone2, changeInputPhone2] = useState({ campo: null, valido: null });
    const [selectSexo2, changeSelectSexo2] = useState({ campo: null, valido: null });

    // Tercer integrante
    const [inputIdentificationCard3, changeInputIdentificationCard3] = useState({ campo: null, valido: null });
    const [inputEmail3, changeInputEmail3] = useState({ campo: null, valido: null });
    const [inputPhone3, changeInputPhone3] = useState({ campo: null, valido: null });
    const [selectSexo3, changeSelectSexo3] = useState({ campo: null, valido: null });

    // Cuarto integrante
    const [inputIdentificationCard4, changeInputIdentificationCard4] = useState({ campo: null, valido: null });
    const [inputEmail4, changeInputEmail4] = useState({ campo: null, valido: null });
    const [inputPhone4, changeInputPhone4] = useState({ campo: null, valido: null });
    const [selectSexo4, changeSelectSexo4] = useState({ campo: null, valido: null });

    // Quinto integrante
    const [inputIdentificationCard5, changeInputIdentificationCard5] = useState({ campo: null, valido: null });
    const [inputEmail5, changeInputEmail5] = useState({ campo: null, valido: null });
    const [inputPhone5, changeInputPhone5] = useState({ campo: null, valido: null });
    const [selectSexo5, changeSelectSexo5] = useState({ campo: null, valido: null });

    const [formato05, changeFormato05] = useState({ campo: [], valido: null });
    const [formato06, changeFormato06] = useState({ campo: [], valido: null });
    const [formato07, changeFormato07] = useState({ campo: [], valido: null });

    const validateId = (e) => {

        thereIsAFinishedProjectRelatedToId(e.target.value)
    }

    const editOption = (e) => {
        // console.log(e.target.id)

        let accion = false;
        let objecto = false;

        if (e.target.id === "101PeriodoAdd" || e.target.id === "101PeriodoEdit") {

            objecto = "Periodo";

            if (e.target.id === "101PeriodoAdd") {

                accion = "Agregar una nueva opcion a";

                MySwal.fire({
                    title: `${accion} ${objecto}`,
                    confirmButtonColor: '#0138D0',
                    cancelButtonColor: '#A5060A',
                    text: 'La opcion se agregara temporalmente hasta que cree el grupo',
                    input: 'text',
                    inputAttributes: {
                        autocapitalize: 'off'
                    },
                    showCancelButton: true,
                    confirmButtonText: 'Agregar',
                    showLoaderOnConfirm: true,
                    preConfirm: async (data) => {

                        allPeriodsSC.push({ "id": data, "option": data })
                    }

                })

            } else {

                accion = "Editar una opcion de";

                for (const iterator of allPeriodsSC) {

                    if (selectPeriodo.campo === iterator.id) {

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

                                if (iterator.id == iterator.option) {

                                    iterator.id = data;
                                    iterator.option = data;

                                } else {

                                    await editPeriodsSC({ "id": selectPeriodo.campo, "nombre": data });
                                    await searchPeriodsSC();

                                }
                            }

                        })

                    }

                }

            }

        }

    }

    const onSubmit = async () => {

        if (!!aFinishedProjectRelatedToId && !!aFinishedProjectRelatedToId[0] && !!aFinishedProjectRelatedToId[0].id) {
            changeInputIdProjectST({ ...inputIdProjectST, valido: true });
        } else {
            changeInputIdProjectST({ ...inputIdProjectST, valido: false });
        }

        if (selectPeriodo.campo == 0 || selectPeriodo.campo === null || selectPeriodo.campo === "") {

            changeSelectPeriodo({ ...selectPeriodo, valido: false });
            return false;
        }

        // id del proyecto a convalidar 
        if (inputIdProjectST.campo === 0 || inputIdProjectST.campo === null || inputIdProjectST.campo === "") {

            changeInputIdProjectST({ ...inputIdProjectST, valido: false });
            return false;
        }

        // Primer integrante
        if (inputIdentificationCard1.campo === 0 || inputIdentificationCard1.campo === null || inputIdentificationCard1.campo === "") {

            changeInputIdentificationCard1({ ...inputIdentificationCard1, valido: false });
            return false;
        }
        if (inputEmail1.campo === 0 || inputEmail1.campo === null || inputEmail1.campo === "") {

            changeInputEmail1({ ...inputEmail1, valido: false });
            return false;
        }
        if (inputPhone1.campo === 0 || inputPhone1.campo === null || inputPhone1.campo === "") {

            changeInputPhone1({ ...inputPhone1, valido: true });
            // return false;
        }
        if (selectSexo1.campo === 0 || selectSexo1.campo === null || selectSexo1.campo === "") {

            changeSelectSexo1({ ...selectSexo1, valido: false });
            return false;
        }

        if (selectGroup.campo >= 2) {
            // Segundo integrante
            if (inputIdentificationCard2.campo === 0 || inputIdentificationCard2.campo === null || inputIdentificationCard2.campo === "") {

                changeInputIdentificationCard2({ ...inputIdentificationCard2, valido: false });
                return false;
            }
            if (inputEmail2.campo === 0 || inputEmail2.campo === null || inputEmail2.campo === "") {

                changeInputEmail2({ ...inputEmail2, valido: false });
                return false;
            }
            if (inputPhone2.campo === 0 || inputPhone2.campo === null || inputPhone2.campo === "") {

                changeInputPhone2({ ...inputPhone2, valido: true });
                // return false;
            }
            if (selectSexo2.campo === 0 || selectSexo2.campo === null || selectSexo2.campo === "") {

                changeSelectSexo2({ ...selectSexo2, valido: false });
                return false;
            }
        }


        if (selectGroup.campo >= 3) {
            // Tercer integrante
            if (inputIdentificationCard3.campo === 0 || inputIdentificationCard3.campo === null || inputIdentificationCard3.campo === "") {

                changeInputIdentificationCard3({ ...inputIdentificationCard3, valido: false });
                return false;
            }
            if (inputEmail3.campo === 0 || inputEmail3.campo === null || inputEmail3.campo === "") {

                changeInputEmail3({ ...inputEmail3, valido: false });
                return false;
            }
            if (inputPhone3.campo === 0 || inputPhone3.campo === null || inputPhone3.campo === "") {

                changeInputPhone3({ ...inputPhone3, valido: true });
                // return false;
            }
            if (selectSexo3.campo === 0 || selectSexo3.campo === null || selectSexo3.campo === "") {

                changeSelectSexo3({ ...selectSexo3, valido: false });
                return false;
            }
        }


        if (selectGroup.campo >= 4) {
            // Cuarto integrante
            if (inputIdentificationCard4.campo === 0 || inputIdentificationCard4.campo === null || inputIdentificationCard4.campo === "") {

                changeInputIdentificationCard4({ ...inputIdentificationCard4, valido: false });
                return false;
            }
            if (inputEmail4.campo === 0 || inputEmail4.campo === null || inputEmail4.campo === "") {

                changeInputEmail4({ ...inputEmail4, valido: false });
                return false;
            }
            if (inputPhone4.campo === 0 || inputPhone4.campo === null || inputPhone4.campo === "") {

                changeInputPhone4({ ...inputPhone4, valido: true });
                // return false;
            }
            if (selectSexo4.campo === 0 || selectSexo4.campo === null || selectSexo4.campo === "") {

                changeSelectSexo4({ ...selectSexo4, valido: false });
                return false;
            }
        }

        if (selectGroup.campo >= 5) {
            // Quinto integrante
            if (inputIdentificationCard5.campo === 0 || inputIdentificationCard5.campo === null || inputIdentificationCard5.campo === "") {

                changeInputIdentificationCard5({ ...inputIdentificationCard5, valido: false });
                return false;
            }
            if (inputEmail5.campo === 0 || inputEmail5.campo === null || inputEmail5.campo === "") {

                changeInputEmail5({ ...inputEmail5, valido: false });
                return false;
            }
            if (inputPhone5.campo === 0 || inputPhone5.campo === null || inputPhone5.campo === "") {

                changeInputPhone5({ ...inputPhone5, valido: true });
                // return false;
            }
            if (selectSexo5.campo === 0 || selectSexo5.campo === null || selectSexo5.campo === "") {

                changeSelectSexo5({ ...selectSexo5, valido: false });
                return false;
            }

        }

        if (inputIdProjectST.valido === false) {
            return false;
        }

        if (selectPeriodo.valido === false || selectSexo1.valido === false || inputIdentificationCard1.valido === false || inputEmail1.valido === false || inputPhone1.valido === false) {
            return false;
        }

        if (selectGroup.campo >= 2) {

            if (selectSexo2.valido === false || inputIdentificationCard2.valido === false || inputEmail2.valido === false || inputPhone2.valido === false) {
                return false;
            }

        }

        if (selectGroup.campo >= 3) {
            if (selectSexo3.valido === false || inputIdentificationCard3.valido === false || inputEmail3.valido === false || inputPhone3.valido === false) {
                return false;
            }
        }

        if (selectGroup.campo >= 4) {
            if (selectSexo4.valido === false || inputIdentificationCard4.valido === false || inputEmail4.valido === false || inputPhone4.valido === false) {
                return false;
            }
        }

        if (selectGroup.campo >= 5) {
            if (selectSexo5.valido === false || inputIdentificationCard5.valido === false || inputEmail5.valido === false || inputPhone5.valido === false) {
                return false;
            }
        }

        if (!aFinishedProjectRelatedToId[0] && !aFinishedProjectRelatedToId[0].id) {
            return false;
        }

        // Los datos a guardar
        const data = {
            "id": aFinishedProjectRelatedToId[0].id,
            "id_grupo": aFinishedProjectRelatedToId[0].id_grupo,
            students: [
                {
                    "cedula": inputIdentificationCard1.campo === "" ? null : inputIdentificationCard1.campo,
                    "correo": inputEmail1.campo,
                    "telefono": inputPhone1.campo === "" ? null : inputPhone1.campo,
                    "sexo": selectSexo1.campo,
                }
            ]
        }

        if (selectGroup.campo >= 2) {

            data.students.push({
                "cedula": inputIdentificationCard2.campo === "" ? null : inputIdentificationCard2.campo,
                "correo": inputEmail2.campo,
                "telefono": inputPhone2.campo === "" ? null : inputPhone2.campo,
                "sexo": selectSexo2.campo,
            })
        }

        if (selectGroup.campo >= 3) {

            data.students.push({
                "cedula": inputIdentificationCard3.campo === "" ? null : inputIdentificationCard3.campo,
                "correo": inputEmail3.campo,
                "telefono": inputPhone3.campo === "" ? null : inputPhone3.campo,
                "sexo": selectSexo3.campo,
            })
        }

        if (selectGroup.campo >= 4) {

            data.students.push({
                "cedula": inputIdentificationCard4.campo === "" ? null : inputIdentificationCard4.campo,
                "correo": inputEmail4.campo,
                "telefono": inputPhone4.campo === "" ? null : inputPhone4.campo,
                "sexo": selectSexo4.campo,
            })
        }

        if (selectGroup.campo >= 5) {

            data.students.push({
                "cedula": inputIdentificationCard5.campo === "" ? null : inputIdentificationCard5.campo,
                "correo": inputEmail5.campo,
                "telefono": inputPhone5.campo === "" ? null : inputPhone5.campo,
                "sexo": selectSexo5.campo,
            })
        }
        // -------------------------------------------------------------------------------------------------------------------------------

        if (textareaProducto.campo === null || textareaProducto.campo === "") {
            changeTextareaProducto({ ...textareaProducto, valido: false });
            return false;
        }

        if (inputObservacion.campo === null || inputObservacion.campo === "" || inputObservacion.campo == 0) {
            changeInputObservacion({ ...inputObservacion, valido: false });
            return false;
        }

        if (textareaBeneficiarios.campo === null || textareaBeneficiarios.campo === "") {
            changeTextareaBeneficiarios({ ...textareaBeneficiarios, valido: false });
            return false;
        }

        if (textareaProducto.valido === false || inputObservacion.valido === false || textareaBeneficiarios.valido === false) {
            return false;
        }

        // -------------------------------------------------------------------------------------------------------------------------------
        if (formato05.campo === null || formato05.campo === "" || formato05.campo.length <= 0) {
            changeFormato05({ ...formato05, valido: false });
            return false;
        }
        if (formato06.campo === null || formato06.campo === "" || formato06.campo.length <= 0) {
            changeFormato06({ ...formato06, valido: false });
            return false;
        }
        if (formato07.campo === null || formato07.campo === "" || formato07.campo.length <= 0) {
            changeFormato07({ ...formato07, valido: false });
            return false;
        }

        if (formato05.valido === false || formato06.valido === false || formato07.valido === false) {
            return false;
        }

        // reviso que la cedula de los estudiantes esten corretas
        const resBQ = await thereIsACompletedProjectRelatedToTheStudentsIReceive(data);

        if (resBQ === false) {

            console.log(false)
            return false;
        } else {
            // console.log(resBQ)

            // ---------------------------------------------------------------------------------------------------------------------------------------

            MySwal.fire({
                title: 'Cargando Datos',
                allowOutsideClick: false,
                // showDenyButton: true,
                // denyButtonText: `Regresar`,
                showConfirmButton: false,
                didOpen: () => {
                    MySwal.showLoading();
                }

            })

            for (const iterator of allPeriodsSC) {

                if (selectPeriodo.campo === iterator.id) {
                    // console.log("en el periodo");

                    if (iterator.id == iterator.option) {

                        resBQ.periodo = { "id": null, "nombre": selectPeriodo.campo }
                    } else {

                        resBQ.periodo = { "id": selectPeriodo.campo, "nombre": iterator.option }
                    }
                }

            }

            const savedFiles = [];
            let data5 = new FormData();
            let data6 = new FormData();
            let data7 = new FormData();

            data5.append("file", formato05.campo[0].file);
            const r5 = await saveAProjectFile({ "data": data5, "id": resBQ.id_grupo }); // id del grupo
            r5.descripcion = "REQUISITOS CONVALIDACION";
            savedFiles.push(r5);

            data6.append("file", formato06.campo[0].file);
            const r6 = await saveAProjectFile({ "data": data6, "id": resBQ.id_grupo });// id del grupo
            r6.descripcion = "SOLICITUD CONVALIDACION";
            savedFiles.push(r6);

            data7.append("file", formato07.campo[0].file);
            const r7 = await saveAProjectFile({ "data": data7, "id": resBQ.id_grupo });// id del grupo
            r7.descripcion = " ACTIVIDADES CONVALIDAR";
            savedFiles.push(r7);

            // datos de los archivos
            resBQ.datoArchivos = savedFiles;
            // datos del poryecto
            resBQ.producto = textareaProducto.campo;
            resBQ.observacion = inputObservacion.campo;
            resBQ.beneficiarios = textareaBeneficiarios.campo;

            // console.log(resBQ)

            const resp = await projectValidationSC(resBQ);

            if (resp === true) {

                navigate(`${base}/groups`)
            }

        }

    }

    const expresiones = {
        id: /^[0-9]{8,8}$/, // Cedula solo numeros
        email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
        phone: /^[0-9]{11,11}$/, // numeros
        producto: /^[a-zA-ZÀ-ÿ0-9 ,.()“”"']{5,350}$/, // numeros
        observacion: /^[a-zA-ZÀ-ÿ0-9 ,.()“”"']{5,350}$/, // numeros
        beneficiarios: /^[0-9]{1,500}$/, // numeros
    }

    return (

        <Col className="">
            <Row>
                <Col className='shadow pt-4 secondary_b'>

                    <Row className='pb-5'>
                        <Col className='py-2 px-5'>

                            <Row className='pb-3'>
                                <h1>Convalidación</h1>
                            </Row>

                            <Row className='pb-3'>

                                <Col className="col-6">
                                    <ComponentInput
                                        textLabel="ID del Proyecto Socio Tecnologico"
                                        name="idProyST"
                                        style="input"
                                        bootStrap="form-control"
                                        type="text"
                                        estado={inputIdProjectST}
                                        cambiarEstado={changeInputIdProjectST}
                                        changeFunction={validateId}
                                    />
                                </Col>

                                <Col className="" style={{ paddingTop: "24px" }}>

                                    {!!aFinishedProjectRelatedToId ? (
                                        !!aFinishedProjectRelatedToId[0] && !!aFinishedProjectRelatedToId[0].id ? (
                                            <textarea rows="2" cols="50" value={aFinishedProjectRelatedToId[0].titulo} />)
                                            : (<p>Id no encontrado</p>)) : null
                                    }

                                </Col>

                            </Row>

                            <Row>
                                <Col><h5>Integrantes del grupo</h5></Col>
                            </Row>
                            <Row className="pb-3 ps-4">

                                <Col className="col-3">

                                    <ComponentSelect
                                        textLabel="Numero de integrantes"
                                        name="lengthNum"
                                        title={"1"}
                                        style="inputSelect"
                                        option={theOption}
                                        estado={selectGroup}
                                        cambiarEstado={changeSelectGroup}
                                    />

                                </Col>

                                <Col className="flex-row position-relative col-3">

                                    <ComponentSelect
                                        textLabel="Periodos"
                                        name="periodo"
                                        title="periodo"
                                        style="inputSelect"
                                        option={allPeriodsSC}
                                        estado={selectPeriodo}
                                        cambiarEstado={changeSelectPeriodo}

                                    />
                                    <div className="position-relative">
                                        <div className="position-absolute p-0" style={{ bottom: "20px", right: "-20px" }}>
                                            <img
                                                id="101PeriodoAdd"
                                                title='Agregar una opcion'
                                                src="/boton-agregarSelect2.png"
                                                alt="icon"
                                                onClick={editOption}
                                            />
                                        </div>
                                        <div className="position-absolute" style={{ bottom: "0px", right: "-20px" }}>
                                            <img
                                                id="101PeriodoEdit"
                                                title='Editar la opcion'
                                                src="/editarSelect2.png"
                                                alt="icon"
                                                onClick={editOption}
                                            />
                                        </div>
                                    </div>

                                </Col>

                            </Row>

                            <Row className='ps-4'>
                                <h5>Primer integrante</h5>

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

                            </Row>

                            <Row className="ps-4 pt-1">
                                <Col className="col-3">
                                    <ComponentSelect
                                        textLabel="Sexo"
                                        name="sexo1"
                                        title={"sexo"}
                                        style="inputSelect"
                                        option={sexo}
                                        estado={selectSexo1}
                                        cambiarEstado={changeSelectSexo1}
                                    />
                                </Col>
                            </Row>

                            {selectGroup.campo >= 2 ? (
                                <Row className=''>
                                    <Col>

                                        <Row className='ps-4 pt-3'>
                                            <h5>Segundo integrante</h5>

                                            <Col>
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

                                        <Row className="ps-4 pt-1">
                                            <Col className="col-3">
                                                <ComponentSelect
                                                    textLabel="Sexo"
                                                    name="sexo2"
                                                    title={"sexo"}
                                                    style="inputSelect"
                                                    option={sexo}
                                                    estado={selectSexo2}
                                                    cambiarEstado={changeSelectSexo2}
                                                />
                                            </Col>
                                        </Row>

                                    </Col>
                                </Row>

                            ) : null}

                            {selectGroup.campo >= 3 ? (
                                <Row className=''>
                                    <Col>

                                        <Row className='ps-4 pt-3'>
                                            <h5>Tercer integrante</h5>

                                            <Col>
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

                                        <Row className="ps-4 pt-1">
                                            <Col className="col-3">
                                                <ComponentSelect
                                                    textLabel="Sexo"
                                                    name="sexo3"
                                                    title={"sexo"}
                                                    style="inputSelect"
                                                    option={sexo}
                                                    estado={selectSexo3}
                                                    cambiarEstado={changeSelectSexo3}
                                                />
                                            </Col>
                                        </Row>

                                    </Col>
                                </Row>
                            ) : null}

                            {selectGroup.campo >= 4 ? (
                                <Row className=''>
                                    <Col>

                                        <Row className='ps-4 pt-3'>
                                            <h5>Cuarto integrante</h5>

                                            <Col>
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

                                            <Col>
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

                                            <Col>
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

                                        </Row>

                                        <Row className="ps-4 pt-1">
                                            <Col className="col-3">
                                                <ComponentSelect
                                                    textLabel="Sexo"
                                                    name="sexo4"
                                                    title={"sexo"}
                                                    style="inputSelect"
                                                    option={sexo}
                                                    estado={selectSexo4}
                                                    cambiarEstado={changeSelectSexo4}
                                                />
                                            </Col>
                                        </Row>

                                    </Col>
                                </Row>
                            ) : null}

                            {selectGroup.campo >= 5 ? (
                                <Row className=''>
                                    <Col>

                                        <Row className='ps-4 pt-3'>
                                            <h5>Quinto integrante</h5>

                                            <Col>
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

                                            <Col>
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

                                            <Col>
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

                                        </Row>

                                        <Row className="ps-4 pt-1">
                                            <Col className="col-3">
                                                <ComponentSelect
                                                    textLabel="Sexo"
                                                    name="sexo5"
                                                    title={"sexo"}
                                                    style="inputSelect"
                                                    option={sexo}
                                                    estado={selectSexo5}
                                                    cambiarEstado={changeSelectSexo5}
                                                />
                                            </Col>
                                        </Row>

                                    </Col>
                                </Row>
                            ) : null}

                            <Row className='ps-4 pt-5'>

                                <Col>

                                    <ComponentTextarea
                                        textLabel="Producto o Servicio del Proyecto"
                                        name="productoOServicioProyecto"
                                        bootStrap="form-control"
                                        estado={textareaProducto}
                                        cambiarEstado={changeTextareaProducto}
                                        expresionRegular={expresiones.producto}
                                    />

                                </Col>

                                <Col>

                                    <ComponentTextarea
                                        textLabel="Observación"
                                        name="observacion"
                                        bootStrap="form-control"
                                        estado={inputObservacion}
                                        cambiarEstado={changeInputObservacion}
                                        expresionRegular={expresiones.observacion}
                                    />

                                </Col>

                                <Col className="col-3">

                                    <ComponentInput
                                        textLabel="Número de beneficiarios"
                                        name="numeroBeneficiarios"
                                        style="input"
                                        bootStrap="form-control"
                                        type="number"
                                        estado={textareaBeneficiarios}
                                        cambiarEstado={changeTextareaBeneficiarios}
                                        expresionRegular={expresiones.beneficiarios}
                                    />

                                </Col>

                            </Row>

                            <Row className='pb-3 pt-5'>
                                <Col>
                                    <h5>FORMATO N° SC-5 REQUISITOS</h5>
                                    <ComponentFile2
                                        id="formato05"
                                        estado={formato05}
                                        cambiarEstado={changeFormato05}
                                        typesExtensions=".pdf"
                                    />
                                </Col>
                                <Col>
                                    <h5>FORMATO N° SC-6 SOLICITUD</h5>
                                    <ComponentFile2
                                        id="formato06"
                                        estado={formato06}
                                        cambiarEstado={changeFormato06}
                                        typesExtensions=".pdf"
                                    />
                                </Col>
                            </Row>

                            <Row className='pb-3'>
                                <Col>
                                    <h5>FORMATO N° SC-7 REGISTRO DE ACTIVIDADES</h5>
                                    <ComponentFile2
                                        id="formato07"
                                        estado={formato07}
                                        cambiarEstado={changeFormato07}
                                        typesExtensions=".pdf"
                                    />
                                </Col>
                            </Row>

                            <Row className='pt-3 ps-4'>

                                <Col className='d-grid'> <Button className="tertiary_b2 button_2" onClick={onSubmit}  >Asignar</Button> </Col>

                                <Col className='d-grid'> <Button className="tertiary_b button_1" onClick={() => navigate(`${base}/groups`)} >Cancelar</Button> </Col>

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

export { ReconocimientoSC };
