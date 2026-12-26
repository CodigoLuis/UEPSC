import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import projectContext from "../../contexts/projectST/projectContext";

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import { ComponentSelect } from '../../components/atoms/ComponentSelect';
import { ComponentTextarea } from '../../components/atoms/ComponentTextarea';

import { baseDeRol } from "./roles";
import { SinDatos } from "./SinDatos";

const AvanzarST = ({ rol = "admin" }) => {

    const base = baseDeRol(rol, "st");

    const navigate = useNavigate();

    const ProjectContext = useContext(projectContext);
    const { dataForProgress, createAdvance } = ProjectContext;

    const status = [
        { "option": "EJECUCIÓN", "id": "EJECUCION" },
        { "option": "REVISIÓN", "id": "REVISIÓN" },
        { "option": "APROBADO", "id": "APROBADO" },
        { "option": "DETENIDO", "id": "DETENIDO" },
    ];

    const trimestre = [
        { "option": 1, "id": 1 },
        { "option": 2, "id": 2 },
        { "option": 3, "id": 3 },
    ];

    const percentage = [
        { "option": "10%", "id": "10" },
        { "option": "20%", "id": "20" },
        { "option": "30%", "id": "30" },
        { "option": "40%", "id": "40" },
        { "option": "50%", "id": "50" },
        { "option": "60%", "id": "60" },
        { "option": "70%", "id": "70" },
        { "option": "80%", "id": "80" },
        { "option": "90%", "id": "90" },
        { "option": "100%", "id": "100" }
    ];

    // Si se recarga la página no hay grupo seleccionado: se evita leer datos nulos.
    const [selectEstatus, changeSelectEstatus] = useState({ campo: dataForProgress?.estatus, valido: true });
    const [selectPorcentaje, changeSelectPorcentaje] = useState({ campo: dataForProgress?.porcentaje, valido: true });
    const [selectTrimestre, changeSelectTrimestre] = useState({ campo: dataForProgress?.trimestre, valido: true });
    const [inputTitulo, changeInputTitulo] = useState({ campo: dataForProgress?.titulo, valido: null });
    const [inputObservacion, changeInputObservacion] = useState({ campo: null, valido: null });

    const onSubmit = async (e) => {

        if (selectEstatus.campo === 0 || selectEstatus.campo === null || selectEstatus.campo === "") {

            changeSelectEstatus({ ...selectEstatus, valido: false });
            return false;
        }

        if (selectPorcentaje.campo === 0 || selectPorcentaje.campo === null || selectPorcentaje.campo === "") {

            changeSelectPorcentaje({ ...selectPorcentaje, valido: false });
            return false;
        }

        if (selectTrimestre.campo === 0 || selectTrimestre.campo === null || selectTrimestre.campo === "") {

            changeSelectTrimestre({ ...selectTrimestre, valido: false });
            return false;
        }

        // if (inputObservacion.campo === null || inputObservacion.campo === "") {
        //     changeInputObservacion({ ...inputObservacion, valido: false });
        //     return false;
        // }

        if (selectEstatus.valido === false || selectTrimestre.valido === false || selectPorcentaje.valido === false || inputObservacion.valido === false) {
            return false;
        }

        const r = await createAdvance({ "id": e.target.id, "porcentaje": selectPorcentaje.campo, "trimestre": selectTrimestre.campo, "observacion": inputObservacion.campo, "estatus": selectEstatus.campo });

        if (r === true) {
            navigate(`${base}/groups`);
        }
    }

    const expresiones = {
        text: /^[a-zA-ZÀ-ÿ0-9 ,.()“”"']{0,1000}$/, // numeros
    }

    if (!dataForProgress) {
        return <SinDatos mensaje="Para registrar un avance primero selecciona un grupo con proyecto en la lista de grupos." destino={`${base}/groups`} textoBoton="Ir a grupos" />;
    }

    return (

        <Col className="">
            <Row>
                <Col className='shadow secondary_b'>
                    <Row className='pt-3 ps-3 tertiary_b'>
                        <Col className='col-6 d-flex flex-row pt-0 pb-1 justify-content-between secondary_c2'>

                            <h6>
                                Plan #{dataForProgress.plan}
                            </h6>
                            <h6>
                                Periodo #{dataForProgress.periodo}
                            </h6>
                            <h6>
                                Trayecto #{dataForProgress.trayecto}
                            </h6>
                            <h6>
                                Sección #{dataForProgress.seccion}
                            </h6>

                        </Col>
                        <Col className=' d-flex flex-row pt-0 pb-1 justify-content-between secondary_c2'>
                            <h6>
                                Grupo #{dataForProgress.id_grupos_st}
                            </h6>
                        </Col>

                    </Row>

                    <Row className='pb-5'>
                        <Col className='py-2 px-5'>

                            <Row className='pb-3'>
                                <h1>Avance del proyecto</h1>
                            </Row>

                            <Row className='pb-3'>
                                <Col>
                                    <ComponentSelect
                                        textLabel="Estatus"
                                        name="Estatus"
                                        title="Estatus"
                                        style="inputSelect"
                                        option={status}
                                        estado={selectEstatus}
                                        cambiarEstado={changeSelectEstatus}
                                    />
                                </Col>
                                <Col>
                                    <ComponentSelect
                                        textLabel="Porcentaje"
                                        name="Porcentaje"
                                        title="Porcentaje %"
                                        style="inputSelect"
                                        option={percentage}
                                        estado={selectPorcentaje}
                                        cambiarEstado={changeSelectPorcentaje}
                                    />
                                </Col>
                                <Col>
                                    <ComponentSelect
                                        textLabel="trimestre"
                                        name="trimestre"
                                        title="trimestre"
                                        style="inputSelect"
                                        option={trimestre}
                                        estado={selectTrimestre}
                                        cambiarEstado={changeSelectTrimestre}
                                    />
                                </Col>
                            </Row>
                            <Row className='pb-3'>

                                <Col>
                                    <ComponentTextarea
                                        textLabel="Titulo del proyecto"
                                        name="titulo"
                                        style="input"
                                        bootStrap="form-control"
                                        estado={inputTitulo}
                                        cambiarEstado={changeInputTitulo}
                                        disabled={true}
                                    />
                                </Col>

                                <Col>
                                    <ComponentTextarea
                                        textLabel="Observación"
                                        name="observación"
                                        style="input"
                                        bootStrap="form-control"
                                        estado={inputObservacion}
                                        cambiarEstado={changeInputObservacion}
                                        expresionRegular={expresiones.text}
                                    />
                                </Col>

                            </Row>

                            <Row className='pt-3 ps-4'>
                                <Col className='d-grid'> <Button id={dataForProgress.id} onClick={onSubmit} className="tertiary_b2 button_2" >Asignar</Button> </Col>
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

export { AvanzarST };
