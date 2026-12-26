import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import groupContext from "../../contexts/groupST/groupContext";
import projectContext from "../../contexts/projectST/projectContext";

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import '../../styles/group.css';

import { ComponentSelect } from '../../components/atoms/ComponentSelect';
import { CardGroupNotData } from '../../components/molecules/CardGroupNotData';
import { CardGroup } from '../../components/molecules/CardGroup';
import { CardGroup2 } from '../../components/molecules/CardGroup2';

import { baseDeRol } from "./roles";

const GruposST = ({ rol = "admin" }) => {

    const base = baseDeRol(rol, "st");

    const MySwal = withReactContent(Swal);
    const navigate = useNavigate();

    const GroupContext = useContext(groupContext);
    const {
        clearGroupVariableDataWithoutProject, searchGroupsWithoutProjectsST,
        findAGroupWithoutAProjectST, searchThePeriodsRoutesAndSectionsST, searchPeriodsRoutesAndSectionsOfTeacherST, searchGroupsWithProjectsST,
        optionPlanPeriodoTrayectoSeccion, groupsWithoutProjects, deleteGroup, groupsWithProjects
    } = GroupContext;

    const ProjectContext = useContext(projectContext); 
    const { getGroupData, clearProjectData, findAProjectGroup, lookForDataToProgress } = ProjectContext;

    const [selectedPlan, changeSelectedPlan] = useState({ campo: null, valido: null });
    const [selectedPeriodo, changeSelectedPeriodo] = useState({ campo: null, valido: null });
    const [optionPeriodo, changeOptionPeriodo] = useState(null);
    const [selectedTrayecto, changeSelectedTrayecto] = useState({ campo: null, valido: null });
    const [optionTrayecto, changeOptionTrayecto] = useState(null);
    const [selectedSeccion, changeSelectedSeccion] = useState({ campo: null, valido: null });
    const [optionSeccion, changeOptionSeccion] = useState(null);

    const [activeSelection, changeActiveSelection] = useState({ plan: false, periodo: true, trayecto: true, seccion: true });

    useEffect(() => {

        // funcion que trae los planes, periodos, trayectos y secciones
        if (rol === "docente_st") {
            searchPeriodsRoutesAndSectionsOfTeacherST();
        } else {
            searchThePeriodsRoutesAndSectionsST();
        }
        // limpio las bariables que contienen los grupos sin proyectos
        clearGroupVariableDataWithoutProject();
        // limpio las bariables que contienen los grupos con proyectos
        clearProjectData();

    }, []);

    // añadir un grupo
    const functionAddGroup = async (e) => {

        navigate(`${base}/create_group`);
    }

    // añadir un proyecto a un grupo. cargar datos del grupo
    const functionAddProjects = async (e) => {

        for (const iterator of groupsWithoutProjects) {

            if (iterator.id === e.target.id) {

                await getGroupData(iterator);
            }

        }

        navigate(`${base}/register_project`);

    }

    // Editar datos de los integrantes del grupo
    const functionEditGroupNoProject = async (e) => {

        const r = await findAGroupWithoutAProjectST(e.target.id);

        if (r === true) {

            navigate(`${base}/create_group`);

        }

    }

    // Elminar un grupo
    const functionDeleteGroup = async (e) => {

        MySwal.fire({
            title: '¿Esta usted seguro de eliminar el grupo selecionado?',
            text: "¡Si elimina el grupos no podra recuperarlo!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#0138D0',
			cancelButtonColor: '#A5060A',
            confirmButtonText: 'Eliminar'
        }).then(async (result) => {
            if (result.isConfirmed) {

                const r = await deleteGroup(e.target.id);

                if (r === true) {

                    searchGroupsWithoutProjectsST({
                        "plan": selectedPlan.campo,
                        "periodo": selectedPeriodo.campo,
                        "trayecto": selectedTrayecto.campo,
                        "seccion": selectedSeccion.campo
                    });
                }

            }
        })

    }

    const functionAddProgress = async (e) => {

        await lookForDataToProgress(e.target.id);
        navigate(`${base}/advance`);
    }

    const functionEditProject = async (e) => {

        await findAProjectGroup(e.target.id);
        navigate(`${base}/register_project`);
    }

    const filterSelectionPeriodo = (e) => {

        for (const iterator of optionPlanPeriodoTrayectoSeccion) {

            if (e === iterator.id) {

                changeOptionPeriodo(iterator.periodos);
                changeSelectedPeriodo({ ...selectedPeriodo, campo: 0 });
                changeSelectedTrayecto({ ...selectedTrayecto, campo: 0 });
                changeSelectedSeccion({ ...selectedSeccion, campo: 0 });
                changeActiveSelection({ ...activeSelection, periodo: false, trayecto: true, seccion: true });
            }

        }

    }

    const filterSelectionTrayecto = (e) => {

        for (const iterator of optionPeriodo) {

            if (e === iterator.id) {

                changeOptionTrayecto(iterator.trayectos);
                changeSelectedTrayecto({ ...selectedTrayecto, campo: 0 });
                changeSelectedSeccion({ ...selectedSeccion, campo: 0 });
                changeActiveSelection({ ...activeSelection, trayecto: false, seccion: true });
            }

        }

    }

    const filterSelectionSeccion = (e) => {

        for (const iterator of optionTrayecto) {

            if (e === iterator.id) {

                changeOptionSeccion(iterator.secciones);
                changeSelectedSeccion({ ...selectedSeccion, campo: 0 });
                changeActiveSelection({ ...activeSelection, seccion: false });
            }

        }

    }

    const filterGroup = (e) => {

        searchGroupsWithoutProjectsST({
            "plan": selectedPlan.campo,
            "periodo": selectedPeriodo.campo,
            "trayecto": selectedTrayecto.campo,
            "seccion": e,
        });

        searchGroupsWithProjectsST({
            "plan": selectedPlan.campo,
            "periodo": selectedPeriodo.campo,
            "trayecto": selectedTrayecto.campo,
            "seccion": e,
        });

    }
 
    return (

        <Col className="">

            <Row>
                <Col className='shadow py-4 ps-4 px-5 secondary_b'>
                    {/* titulo */}
                    <Row>
                        <h2>Grupos socio tecnológico</h2>
                    </Row>
                    {/* primera parte del formulario */}
                    <Row className='ps-3 py-3'>
                        <Col className='col-3'>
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
                        <Col className='col-3'>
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
                        <Col className='col-3'>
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
                        <Col className='col-3'>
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
                    {/* segunda parte del formulario */}

                    <Row className='ps-3 py-3'>

                        <Col className=''>
                            <Row className='pb-4'>
                                <Col className=''>
                                    <Row>
                                        <h4>Grupos sin proyectos </h4>
                                    </Row>
                                    <Row className=''>

                                        <Col className='scroll_x'>
                                            <div className='scroll_x__content'>

                                                {!!groupsWithoutProjects && groupsWithoutProjects.length >= 1 ? (

                                                    <CardGroupNotData
                                                        data={true}
                                                        functionAddGroup={functionAddGroup}
                                                    />

                                                ) : null
                                                }

                                                {!!groupsWithoutProjects && groupsWithoutProjects.length >= 1 ? (

                                                    groupsWithoutProjects.map(g => (

                                                        < CardGroup
                                                            data={g}
                                                            functionAddProjects={functionAddProjects}
                                                            functionEditGroup={functionEditGroupNoProject}
                                                            functionDeleteGroup={functionDeleteGroup}
                                                        />
                                                    ))

                                                ) : (

                                                    <CardGroupNotData
                                                        functionAddGroup={functionAddGroup}
                                                    />
                                                )

                                                }

                                            </div>
                                        </Col>

                                    </Row>
                                </Col>
                            </Row>

                            <Row className='pb-4'>
                                <Col className=''>
                                    <Row>
                                        <h4>Grupos con proyectos </h4>
                                    </Row>
                                    <Row className=''>

                                        <Col className='scroll_x'>
                                            <div className='scroll_x__content'>

                                                {!!groupsWithProjects && groupsWithProjects.length >= 1 ? (

                                                    groupsWithProjects.map(g => (

                                                        < CardGroup2
                                                            data={g}
                                                            functionEditProject={functionEditProject}
                                                            functionAddProgress={functionAddProgress}
                                                            functionEditGroup={functionEditGroupNoProject}
                                                        />
                                                    ))

                                                ) : (null)}

                                            </div>
                                        </Col>

                                    </Row>
                                </Col>
                            </Row>

                        </Col>

                    </Row>
                </Col>
            </Row>

        </Col>

    );

}

export { GruposST };
