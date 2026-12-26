import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import groupContext from "../../contexts/groupST/groupContext";
import projectContext from "../../contexts/projectST/projectContext";
import projectDefendingContext from "../../contexts/projectDefendingST/projectDefendingContext";

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import { ComponentInput } from '../../components/atoms/ComponentInput';
import { ComponentSelect } from '../../components/atoms/ComponentSelect';

import { DataTable } from '../../components/organisms/DataTable';

import { baseDeRol } from "./roles";

const EstadoProyectosST = ({ rol = "admin" }) => {

    const base = baseDeRol(rol, "st");

    const navigate = useNavigate();

    const GroupContext = useContext(groupContext);
    const { searchThePeriodsRoutesAndSectionsST, optionPlanPeriodoTrayectoSeccion } = GroupContext;

    const ProjectContext = useContext(projectContext);
    const { projectDataExplorer, dataProjectDataExplorer, clearProjectData } = ProjectContext;

    const ProjectDefendingContext = useContext(projectDefendingContext);
    const { projectToDefend } = ProjectDefendingContext;


    const [selectedPlan, changeSelectedPlan] = useState({ campo: null, valido: null });
    const [selectedPeriodo, changeSelectedPeriodo] = useState({ campo: null, valido: null });
    const [optionPeriodo, changeOptionPeriodo] = useState(null);
    const [selectedTrayecto, changeSelectedTrayecto] = useState({ campo: null, valido: null });
    const [optionTrayecto, changeOptionTrayecto] = useState(null);
    const [selectedSeccion, changeSelectedSeccion] = useState({ campo: null, valido: null });
    const [optionSeccion, changeOptionSeccion] = useState(null);

    const [inputSearch, changeInputSearch] = useState({ campo: null, valido: null });
    const [theShowState, changeTheShowState] = useState({ campo: [] });
    const [showState, changeShowState] = useState(false);

    const [activeSelection, changeActiveSelection] = useState({ plan: false, periodo: true, trayecto: true, seccion: true, btBuscar: true });

    useEffect(() => {

        // limpio las variables
        clearProjectData();

        // funcion que trae los planes, periodos, trayectos y secciones
        searchThePeriodsRoutesAndSectionsST();

    }, []);

    // const functionSee = () => {
    //     console.log("sss")
    // };

    const functionDefending = async (e) => {

        const r = await projectToDefend(e.target.id);

        if (r === true) {
            navigate(`${base}/defending`);
        }

    };

    // const functionEdit = () => {
    //     console.log("sss")
    // };

    // const functionDelete = () => {
    //     console.log("sss")
    // };

    const filterSelectionPeriodo = (e) => {

        for (const iterator of optionPlanPeriodoTrayectoSeccion) {

            if (e === iterator.id) {

                changeOptionPeriodo(iterator.periodos);
                changeSelectedPeriodo({ ...selectedPeriodo, campo: 0 });
                changeSelectedTrayecto({ ...selectedTrayecto, campo: 0 });
                changeSelectedSeccion({ ...selectedSeccion, campo: 0 });
                changeActiveSelection({ ...activeSelection, periodo: false, trayecto: true, seccion: true, btBuscar: true });
            }
        }

    }

    const filterSelectionTrayecto = (e) => {

        for (const iterator of optionPeriodo) {

            if (e === iterator.id) {

                changeOptionTrayecto(iterator.trayectos);
                changeSelectedTrayecto({ ...selectedTrayecto, campo: 0 });
                changeSelectedSeccion({ ...selectedSeccion, campo: 0 });
                changeActiveSelection({ ...activeSelection, trayecto: false, seccion: true, btBuscar: true });
            }

        }

    }

    const filterSelectionSeccion = (e) => {

        for (const iterator of optionTrayecto) {

            if (e === iterator.id) {

                changeOptionSeccion(iterator.secciones);
                changeSelectedSeccion({ ...selectedSeccion, campo: 0 });
                changeActiveSelection({ ...activeSelection, seccion: false, btBuscar: false });
            }

        }

    }

    const filterGroup = (e) => {

        // searchGroupsWithoutProjectsST({
        //     "plan": selectedPlan.campo,
        //     "periodo": selectedPeriodo.campo,
        //     "trayecto": selectedTrayecto.campo,
        //     "seccion": e,
        // });
    }

    const dataTitle = [{ "title": "Título del proyecto" }, { "title": "Periodo" }, { "title": "Trayecto" }, { "title": "Sección" }, { "title": "Avance" }, { "title": "Estatus" }];

    const functionSearchData = async () => {

        // console.log("en la funcion")

        await projectDataExplorer({ "plan": selectedPlan.campo, "periodo": selectedPeriodo.campo, "trayecto": selectedTrayecto.campo, "seccion": selectedSeccion.campo })

        searchFunction();
    }

    // ----------------------------Input Buscador--------------------------------------------------------

    // funcion que uso para filtrar los proyecto para la defensa 
    const searchFunction = () => {

        let search = inputSearch.campo;
        let control1 = [];

        if (search !== "" && search !== null && search !== " " && !!dataProjectDataExplorer) {

            let cleanSearch = search.toLowerCase().replace(/[!¡¿?.,-_]/, '');
            cleanSearch = removeAccents(cleanSearch);

            for (const element of dataProjectDataExplorer.dataTable) {

                let brand = false;
                let control2 = [];

                for (const item of element.data) {

                    const theData = item.data;
                    let cleanData = theData.toLowerCase().replace(/[!¡¿?.,-_]/, '');
                    cleanData = removeAccents(cleanData);

                    const filteredData = { "data": theData };
                    control2.push(filteredData);

                    if (cleanData.includes(cleanSearch)) {
                        brand = true;
                    }

                }

                if (brand === true) {

                    const theObject = {
                        "state": "",
                        "id": element.id,
                        "defending": element.defending,
                        "data": control2
                    }

                    control1.push(theObject);

                }

            }


            changeTheShowState({ campo: control1 });

            // contenDatos1 = control1;

            changeShowState(true);
            // console.log("resultado")
            // console.log(theShowState.campo)
            // console.log(dataBody)

        } else {

            changeShowState(false);
        }

    }

    const removeAccents = (theString) => {
        const theAccent = { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U' };
        return theString.split('').map(lyrics => theAccent[lyrics] || lyrics).join('').toString();
    }

    // -------------------------------------------------------------------------------------

    return (

        <Col className="">

            <Row>

                <Col className='shadow py-4 ps-4 px-5 secondary_b'>

                    <Row className='ps-1'>
                        <h2>Proyectos Socio Tecnologicos</h2>
                    </Row>

                    <Row className="pt-4 ps-3">

                        <Col className=''>
                            <Row>
                                <Col md="5" lg="3" className='col-3 px-lg-2'>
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
                                <Col md="4" lg="3" className='col-3 px-lg-2'>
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
                                <Col md="5" lg="3" className='col-3 px-lg-2'>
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
                                <Col md="4" lg="3" className='col-3 px-lg-2'>
                                    <ComponentSelect
                                        textLabel="Sección"
                                        name="seccion"
                                        title="seccion"
                                        style="inputSelect"
                                        option={optionSeccion}
                                        estado={selectedSeccion}
                                        cambiarEstado={changeSelectedSeccion}
                                        changeFunction={filterGroup}
                                        disabled={activeSelection.seccion}
                                    />
                                </Col>
                            </Row>
                        </Col>

                        <Col md="5" lg="4" className='col-4 pb-4 mx-2 ms-md-0 ps-md-0 px-lg-3'>
                            <Row>
                                <Col className="p-0">
                                    <ComponentInput
                                        textLabel="Buscador"
                                        name="theme"
                                        bootStrap="form-control"
                                        style="input"
                                        type="text"
                                        estado={inputSearch}
                                        cambiarEstado={changeInputSearch}
                                        funcion={searchFunction}
                                    />
                                </Col>
                                <Col className="col-3 p-0 ps-1 position-relative">
                                    <Button onClick={functionSearchData} disabled={activeSelection.btBuscar} className="position-absolute bottom-0 tertiary_b2 button_2">Buscar</Button>
                                </Col>
                            </Row>
                        </Col>

                    </Row>

                    <Row>

                        <Col className='ps-4 mt-md-3'>

                            <DataTable
                                dataTitle={dataTitle}
                                dataBody={!!dataProjectDataExplorer ? showState === true ? theShowState.campo : dataProjectDataExplorer.dataTable : []}
                                functionDefending={functionDefending}

                            />

                        </Col>

                    </Row>

                </Col>

            </Row>
        </Col>

    );

}

export { EstadoProyectosST };
