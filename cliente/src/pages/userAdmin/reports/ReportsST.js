import React, { useContext, useState, useEffect } from "react";
import reportsContext from "../../../contexts/reports/reportsContext";
import groupContext from "../../../contexts/groupST/groupContext";

// import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';

// import '../../../styles/teacher.css';

import { ComponentSelect } from '../../../components/atoms/ComponentSelect';
// import { ComponentInput } from '../../../components/atoms/ComponentInput';
// import { CardTeacher } from '../../../components/molecules/CardTeacher';


const ReportsST = () => {

    const GroupContext = useContext(groupContext);
    const {
        searchThePeriodsRoutesAndSectionsST,
        optionPlanPeriodoTrayectoSeccion
    } = GroupContext;

    const ReportsContext = useContext(reportsContext);
    const {
        formato1ST,
        formato2ST,
        formato3ST,
    } = ReportsContext;

    const [selectedPlan, changeSelectedPlan] = useState({ campo: null, valido: null });
    const [selectedPeriodo, changeSelectedPeriodo] = useState({ campo: null, valido: null });
    const [optionPeriodo, changeOptionPeriodo] = useState(null);
    const [selectedTrayecto, changeSelectedTrayecto] = useState({ campo: null, valido: null });
    const [optionTrayecto, changeOptionTrayecto] = useState(null);
    const [selectedSeccion, changeSelectedSeccion] = useState({ campo: null, valido: null });
    const [optionSeccion, changeOptionSeccion] = useState(null);

    const [activeSelection, changeActiveSelection] = useState({ plan: false, periodo: true, trayecto: true, seccion: true, grupos: true });

    useEffect(() => {

        // funcion que trae los planes, periodos, trayectos y secciones
        searchThePeriodsRoutesAndSectionsST();

    }, []);


    const filterSelectionPeriodo = (e) => {

        for (const iterator of optionPlanPeriodoTrayectoSeccion) {

            if (e === iterator.id) {

                changeOptionPeriodo(iterator.periodos);
                changeSelectedPeriodo({ ...selectedPeriodo, campo: 0 });
                changeSelectedTrayecto({ ...selectedTrayecto, campo: 0 });
                changeSelectedSeccion({ ...selectedSeccion, campo: 0 });
                changeActiveSelection({ ...activeSelection, periodo: false, trayecto: true, seccion: true, grupos: true });
            }

        }

    }

    const filterSelectionTrayecto = (e) => {

        for (const iterator of optionPeriodo) {

            if (e === iterator.id) {

                changeOptionTrayecto(iterator.trayectos);
                changeSelectedTrayecto({ ...selectedTrayecto, campo: 0 });
                changeSelectedSeccion({ ...selectedSeccion, campo: 0 });
                changeActiveSelection({ ...activeSelection, trayecto: false, seccion: true, grupos: true });
            }

        }

    }

    const filterSelectionSeccion = (e) => {

        for (const iterator of optionTrayecto) {

            if (e === iterator.id) {

                changeOptionSeccion(iterator.secciones);
                changeSelectedSeccion({ ...selectedSeccion, campo: 0 });
                changeActiveSelection({ ...activeSelection, seccion: false, grupos: true });
            }

        }

    }

    const filterSelectionGrupos = (e) => {

        changeActiveSelection({ ...activeSelection, grupos: false });
    }

    const functionPrints = (e) => {

        if (e === 1) {

            formato1ST({
                "plan": selectedPlan.campo,
                "periodo": selectedPeriodo.campo,
                "trayecto": selectedTrayecto.campo,
                "seccion": selectedSeccion.campo != "0" && selectedSeccion.campo != null ? selectedSeccion.campo : null,
            });
        }

        if (e === 2) {

            formato2ST({
                "plan": selectedPlan.campo,
                "periodo": selectedPeriodo.campo,
                "trayecto": selectedTrayecto.campo,
                "seccion": selectedSeccion.campo != "0" && selectedSeccion.campo != null ? selectedSeccion.campo : null,
            });
        }

        if (e === 3) {

            formato3ST({
                "plan": selectedPlan.campo,
                "periodo": selectedPeriodo.campo,
                "trayecto": selectedTrayecto.campo,
                "seccion": selectedSeccion.campo != "0" && selectedSeccion.campo != null ? selectedSeccion.campo : null,
            });
        }

    }


    return (

        <Col className="">

            <Row>
                <Col className='pb-4 ps-4 px-5'>

                    <Row className='shadow ps-3 py-3 secondary_b'>
                        <Row className="pb-3">
                            <Col>
                                <h2>
                                    Genera reportes socio tecnológico
                                </h2>
                            </Col>
                        </Row>

                        <Col className='col-2'>
                            <ComponentSelect
                                textLabel="Plan"
                                name="plan"
                                title="plan"
                                style="inputSelect"
                                option={optionPlanPeriodoTrayectoSeccion}
                                estado={selectedPlan}
                                cambiarEstado={changeSelectedPlan}
                                changeFunction={filterSelectionPeriodo}
                                disabled={activeSelection.plan}
                            />
                        </Col>
                        <Col className='col-2'>
                            <ComponentSelect
                                textLabel="Periodo"
                                name="periodo"
                                title="periodo"
                                style="inputSelect"
                                option={optionPeriodo}
                                estado={selectedPeriodo}
                                cambiarEstado={changeSelectedPeriodo}
                                changeFunction={filterSelectionTrayecto}
                                disabled={activeSelection.periodo}

                            />
                        </Col>
                        <Col className='col-2'>
                            <ComponentSelect
                                textLabel="Trayecto"
                                name="trayecto"
                                title="trayecto"
                                style="inputSelect"
                                option={optionTrayecto}
                                estado={selectedTrayecto}
                                cambiarEstado={changeSelectedTrayecto}
                                changeFunction={filterSelectionSeccion}
                                disabled={activeSelection.trayecto}
                            />
                        </Col>
                        <Col className='col-2'>
                            <ComponentSelect
                                textLabel="Sección"
                                name="seccion"
                                title="seccion"
                                style="inputSelect"
                                option={optionSeccion}
                                estado={selectedSeccion}
                                cambiarEstado={changeSelectedSeccion}
                                changeFunction={filterSelectionGrupos}
                                disabled={activeSelection.seccion}
                            />
                        </Col>
                    </Row>

                    <Row className="ps-4 pt-5 pb-5">

                        <Col className='col-12'>
                            <Row className="">

                                <Col className='col-1'>
                                    <Button onClick={() => functionPrints(1)} disabled={activeSelection.seccion} className="tertiary_b2 button_2" >EXCEL</Button>
                                </Col>

                                <Col className=''>
                                    <h5>Formato EP-01. Registro general ejeproyecto</h5>
                                </Col>

                            </Row>
                        </Col>

                        <Col className='col-12 pt-5 pb-5'>
                            <Row className="">

                                <Col className='col-1'>
                                    <Button onClick={() => functionPrints(2)} disabled={activeSelection.grupos} className="tertiary_b2 button_2" >PDF</Button>
                                </Col>

                                <Col className=''>
                                    <h5>Formato EP-02. Avances proyecto</h5>
                                </Col>

                            </Row>
                        </Col>

                        <Col className='col-12'>
                            <Row className="">

                                <Col className='col-1'>
                                    <Button onClick={() => functionPrints(3)} disabled={activeSelection.seccion} className="tertiary_b2 button_2" >EXCEL</Button>
                                </Col>

                                <Col className=''>
                                    <h5>Formato EP-03. Registro defensa nuevo</h5>
                                </Col>

                            </Row>
                        </Col>

                    </Row>

                </Col>

            </Row>

        </Col >



    );

}

export { ReportsST };
