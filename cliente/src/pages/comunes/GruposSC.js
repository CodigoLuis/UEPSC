import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import groupSCContext from "../../contexts/groupSC/groupSCContext";
import projectSCContext from "../../contexts/projectSC/projectSCContext";

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
// import Button from 'react-bootstrap/Button';

import '../../styles/group.css';

import { ComponentSelect } from '../../components/atoms/ComponentSelect';
import { CardGroupNotData } from '../../components/molecules/CardGroupNotData';
import { CardGroupSC } from '../../components/molecules/CardGroupSC';
import { CardGroupSC2 } from '../../components/molecules/CardGroupSC2';

import { baseDeRol } from "./roles";

const GruposSC = ({ rol = "admin" }) => {

    const base = baseDeRol(rol, "sc");

    const MySwal = withReactContent(Swal);
    const navigate = useNavigate();

    const GroupSCContext = useContext(groupSCContext);
    const {
        clearGroupSCVariableDataWithoutProject, searchGroupsWithoutProjectsSC,
        groupsSCWithoutProjects, findAGroupWithoutAProjectSC, deleteGroupSC,
        searchGroupsWithProjectsSC, groupsWithProjectsSC, searchPeriodsSC, allPeriodsSC,
    } = GroupSCContext;

    const ProjectSCContext = useContext(projectSCContext);
    const { getGroupSCData, findAProjectGroupSC, clearProjectSCData, searchForDataToFinishAProjectSC } = ProjectSCContext;

    const [selectedPeriodo, changeSelectedPeriodo] = useState({ campo: null, valido: null });


    useEffect(() => {

        // busco los periodos
        searchPeriodsSC();

        // limpiar las variables
        clearGroupSCVariableDataWithoutProject();
        clearProjectSCData();

    }, []);

    // añadir un grupo
    const functionAddGroup = async (e) => {

        navigate(`${base}/create_group`);
    }

    // añadir un proyecto a un grupo. cargar datos del grupo
    const functionAddProjects = async (e) => {

        for (const iterator of groupsSCWithoutProjects) {

            if (iterator.id === e.target.id) {

                await getGroupSCData(iterator);
            }

        }

        navigate(`${base}/register_project`);

    }

    // Editar datos de los integrantes del grupo
    const functionEditGroupNoProject = async (e) => {

        const r = await findAGroupWithoutAProjectSC(e.target.id);

        if (r === true) {

            navigate(`${base}/create_group`);

        }

    }

    // Elminar un grupo SC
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

                const r = await deleteGroupSC(e.target.id);

                if (r === true) {

                    searchGroupsWithoutProjectsSC();
                }

            }
        })

    }

    const functionAddFinalize = async (e) => {

        await searchForDataToFinishAProjectSC(e.target.id);
        navigate(`${base}/ultimar`);
    }

    const functionEditProject = async (e) => {

        await findAProjectGroupSC(e.target.id);
        navigate(`${base}/register_project`);
    }

    const filterGroup = (e) => {

        // buscar grupos sin proyectos
        searchGroupsWithoutProjectsSC(e);

        // buscar grupos con proyectos
        searchGroupsWithProjectsSC(e);

    }

    return (

        <Col className="">

            <Row>
                <Col className='shadow py-4 ps-4 px-5 secondary_b'>
                    {/* titulo */}
                    <Row>
                        <h2>Grupos socio comunitario</h2>
                    </Row>

                    <Row className='ps-3 py-3'>

                        <Col className='col-3'>
                            <ComponentSelect
                                textLabel="Periodo"
                                name="periodo"
                                title="periodo"
                                style="inputSelect"
                                option={allPeriodsSC}
                                estado={selectedPeriodo}
                                cambiarEstado={changeSelectedPeriodo}
                                changeFunction={filterGroup}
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

                                                {!!groupsSCWithoutProjects && groupsSCWithoutProjects.length >= 1 ? (

                                                    <CardGroupNotData
                                                        data={true}
                                                        functionAddGroup={functionAddGroup}
                                                    />

                                                ) : null
                                                }

                                                {!!groupsSCWithoutProjects && groupsSCWithoutProjects.length >= 1 ? (

                                                    groupsSCWithoutProjects.map(g => (

                                                        < CardGroupSC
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


                                                {!!groupsWithProjectsSC && groupsWithProjectsSC.length >= 1 ? (

                                                    groupsWithProjectsSC.map(g => (

                                                        < CardGroupSC2
                                                            data={g}
                                                            functionEditProject={functionEditProject}
                                                            functionAddFinalize={functionAddFinalize}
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

export { GruposSC };
