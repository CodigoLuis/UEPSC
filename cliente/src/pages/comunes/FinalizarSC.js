import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
// import moment from 'moment';

import projectSCContext from "../../contexts/projectSC/projectSCContext";

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

// import { ComponentSelect } from '../../components/atoms/ComponentSelect';
import { ComponentInput } from '../../components/atoms/ComponentInput';
import { ComponentTextarea } from '../../components/atoms/ComponentTextarea';
import { ComponentFile2 } from '../../components/atoms/ComponentFile2';

import '../../styles/group.css';

import { baseDeRol } from "./roles";

const FinalizarSC = ({ rol = "admin" }) => {

    const base = baseDeRol(rol, "sc"); 

    const MySwal = withReactContent(Swal);
    const navigate = useNavigate();

    const ProjectSCContext = useContext(projectSCContext);
    const { dataToFinishTheProject, saveAProjectFile, lastSavedProjectDataSC } = ProjectSCContext;

    const [textareaProjectName, changeTextareaProjectName] = useState({ campo: !!dataToFinishTheProject ? dataToFinishTheProject.titulo : null, valido: null });
    const [inputFechaFinProyecto, changeInputFechaFinProyecto] = useState({ campo: null, valido: null });

    const [textareaProducto, changeTextareaProducto] = useState({ campo: null, valido: null });
    const [inputObservacion, changeInputObservacion] = useState({ campo: null, valido: null });
    const [textareaBeneficiarios, changeTextareaBeneficiarios] = useState({ campo: null, valido: null });

    const [formato03, changeFormato03] = useState({ campo: [], valido: null });
    const [formato04, changeFormato04] = useState({ campo: [], valido: null });

    const onSubmit = async (e) => {

        if (textareaProjectName.campo === null || textareaProjectName.campo === "") {
            changeTextareaProjectName({ ...textareaProjectName, valido: false });
            return false;
        }

        if (inputFechaFinProyecto.campo === null || inputFechaFinProyecto.campo === "") {
            changeInputFechaFinProyecto({ ...inputFechaFinProyecto, valido: false });

            return false;
        } else {
            changeInputFechaFinProyecto({ ...inputFechaFinProyecto, valido: true });
        }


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



        if (textareaProjectName.valido === false || inputFechaFinProyecto.valido === false) {
            return false;
        }

        // -------------------------------------------------------------------------------------------------------------------------------
        if (formato03.campo === null || formato03.campo === "" || formato03.campo.length <= 0) {
            changeFormato03({ ...formato03, valido: false });
            return false;
        }
        if (formato04.campo === null || formato04.campo === "" || formato04.campo.length <= 0) {
            changeFormato04({ ...formato04, valido: false });
            return false;
        }

        if (formato03.valido === false || formato04.valido === false) {
            return false;
        }

        // ---------------------------------------------------------------------------------------------------------------------------------------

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

        const savedFiles = [];
        let data1 = new FormData();
        let data2 = new FormData();

        data1.append("file", formato03.campo[0].file);
        const r1 = await saveAProjectFile({ "data": data1, "id": dataToFinishTheProject.id_grupos_sc }); // id del grupo
        r1.descripcion = "REGISTRO DE ACTIVIDADES";
        savedFiles.push(r1);

        data2.append("file", formato04.campo[0].file);
        const r2 = await saveAProjectFile({ "data": data2, "id": dataToFinishTheProject.id_grupos_sc }); // id del grupo
        r2.descripcion = "INFORME DEL PROYECTO";
        savedFiles.push(r2);

        const data = {
            "id": dataToFinishTheProject.id,
            "fechaFinProyecto": inputFechaFinProyecto.campo,
            "tituloProyecto": textareaProjectName.campo,
            "producto": textareaProducto.campo,
            "observacion": inputObservacion.campo,
            "beneficiarios": textareaBeneficiarios.campo,
            "datoArchivos": savedFiles,
        }

        const resp = await lastSavedProjectDataSC(data);

        if (resp === true) {

            navigate(`${base}/groups`)

        }

    }

    const expresiones = {
        title: /^[a-zA-ZÀ-ÿ0-9 ,.()“”"']{50,500}$/, // numeros
        producto: /^[a-zA-ZÀ-ÿ0-9 ,.()“”"']{5,350}$/, // numeros
        observacion: /^[a-zA-ZÀ-ÿ0-9 ,.()“”"']{5,350}$/, // numeros
        beneficiarios: /^[0-9]{1,500}$/, // numeros
    }


    return (

        <Col className="">
            <Row>
                <Col className='shadow secondary_b'>

                    <Row className='pt-3 ps-3 tertiary_b'>
                        <Col className=' d-flex flex-row pt-0 pb-1 justify-content-between secondary_c2'>
                            <h6>
                                Grupo # {!!dataToFinishTheProject ? <span>{dataToFinishTheProject.id_grupos_sc}</span> : null}
                            </h6>
                        </Col>
                    </Row>

                    <Row className='pb-5'>
                        <Col className='py-2 px-5'>
                            <Row className='pb-3'>
                                <h1>Ultimar proyecto de s.c</h1>
                            </Row>

                            <Row className='ps-2 pb-3'>
                                <h5>Proyecto</h5>

                                <Row className='ps-4 pt-2'>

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

                                    <Col className="col-3 pt-1">

                                        <ComponentInput
                                            textLabel="Fecha fin del proyecto"
                                            name="fechaFin"
                                            style="input"
                                            bootStrap="form-control"
                                            type="date"
                                            estado={inputFechaFinProyecto}
                                            cambiarEstado={changeInputFechaFinProyecto}
                                        />

                                    </Col>

                                </Row>

                            </Row>

                            <Row className='ps-4 pb-4'>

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

                            <Row className='pb-3'>
                                <Col>
                                    <h5>FORMATO N° SC-3 REGISTRO DE ACTIVIDADES</h5>
                                    <ComponentFile2
                                        id="formato03"
                                        estado={formato03}
                                        cambiarEstado={changeFormato03}
                                        typesExtensions=".pdf"
                                    />
                                </Col>
                                <Col>
                                    <h5>INFORME DEL PROYECTO</h5>
                                    <ComponentFile2
                                        id="formato04"
                                        estado={formato04}
                                        cambiarEstado={changeFormato04}
                                        typesExtensions=".pdf"
                                    />
                                </Col>
                            </Row>

                            <Row className='pt-3 ps-4'>
                                <Col className='d-grid'> <Button className="tertiary_b2 button_2" onClick={onSubmit} >Asignar</Button> </Col>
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
 
export { FinalizarSC };
