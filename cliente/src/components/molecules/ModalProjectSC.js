import React, { useState, useEffect } from "react";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import '../../styles/modal.css';

const ModalProjectSC = ({ showProject, data }) => {

    console.log(data)

    const [modalStatus, changeModalStatus] = useState({ height: "40%" });
    const pageHeight = window.innerHeight;
    const highEnd = pageHeight - ((pageHeight * 10) / 100);

    const funcion = (e) => {

        if (showProject) {
            showProject()
        }

    }

    const functionModal = () => {
        changeModalStatus({ height: highEnd });
    }

    useEffect(() => {

        functionModal();

    }, [highEnd]);



    return (
        <div className="modal_fixed" >
            <Row className="d-flex justify-content-start vh-100 px-5 pt-4 ps-4" id="modal">

                <Col className='d-flex pb-5'>

                    <Row className='ps-2 px-4 pt-3 m-0 tertiary_b z_index' onClick={funcion} style={{ height: modalStatus.height }} >

                        <div className='p-0 m-0' style={{ "width": "15px" }}>
                            
                            <img
                                id="00000a"
                                title='Salir'
                                src="/close_FILL0_wght400_GRAD0_opsz48.svg"
                                alt="icono de salida"
                                style={{
                                    "cursor": "pointer",
                                    "left": "24px",
                                    "top": "25px",
                                    // "padding": "1px",
                                    "object-fit": "cover",
                                    "object-position": "100%",
                                    "position": "absolute"
                                }}
                                className='p-0 m-0'
                            />

                        </div>

                    </Row>

                    <Row className='d-flex vw-100 shadow pt-5 pb-1 px-4 border border-secondary scroll_y' style={{ height: modalStatus.height }} >

                        <div className='scroll_y__content'>

                            <Col className='ps-0 px-4'>
                                {/* <div>
                                    <span className="p-0 m-0"> <b>ID: {data.datosProyectoGrupo.id}</b> </span>
                                </div> */}

                                <div>
                                    <h2 className="p-0 m-0">Titulo:</h2>
                                    <h5 className='ps-2'>
                                        {data.datosProyectoGrupo.titulo}
                                    </h5>
                                </div>

                                <h4>Proyecto:</h4>

                                {data.datosProyectoGrupo.estatus === "APROBADO" ? data.datosArchivosProyecto.map(e => e.descripcion === "INFORME DEL PROYECTO" ? (

                                    <embed className='ps-2' src={`${process.env.REACT_APP_BACK_URL}${e.ubicacion}/${e.nombre_modificado}.${e.extencion}`} type="application/pdf" width="100%" height="40%" />

                                ) : null) : data.datosArchivosProyecto.map(e => e.descripcion === "SOLICITUD CONVALIDACION" ? (

                                    <embed className='ps-2' src={`${process.env.REACT_APP_BACK_URL}${e.ubicacion}/${e.nombre_modificado}.${e.extencion}`} type="application/pdf" width="100%" height="40%" />

                                ) : null)}

                                <Row className='pb-3'>
                                    <Col>
                                        <h5>Descargar Proyecto</h5>

                                        {data.datosProyectoGrupo.estatus === "APROBADO" ? data.datosArchivosProyecto.map(e => e.descripcion === "INFORME DEL PROYECTO" ? (
                                            <div>
                                                <a target="_blank" rel="noreferrer" href={`${process.env.REACT_APP_BACK_URL}${e.ubicacion}/${e.nombre_modificado}.${e.extencion}`} download>{e.descripcion}</a>
                                            </div>
                                        ) : null) : data.datosArchivosProyecto.map(e => e.descripcion === "SOLICITUD CONVALIDACION" ? (
                                            <div>
                                                <a target="_blank" rel="noreferrer" href={`${process.env.REACT_APP_BACK_URL}${e.ubicacion}/${e.nombre_modificado}.${e.extencion}`} download>{e.descripcion}</a>
                                            </div>
                                        ) : null)}

                                    </Col>
                                </Row>

                                <Row>
                                    <Col>
                                        <Row>
                                            <h5>Descargar Documentos</h5>
                                            <Col className="m-0 ps-3 p-0">

                                                {data.datosProyectoGrupo.estatus === "APROBADO" ? data.datosArchivosProyecto.map(e => e.descripcion === "REGISTRO DEL PROYECTO" ? (
                                                    <div>
                                                        <a target="_blank" rel="noreferrer" href={`${process.env.REACT_APP_BACK_URL}${e.ubicacion}/${e.nombre_modificado}.${e.extencion}`} download>{e.descripcion}</a>
                                                    </div>
                                                ) : null) : data.datosArchivosProyecto.map(e => e.descripcion === "REQUISITOS CONVALIDACION" ? (
                                                    <div>
                                                        <a target="_blank" rel="noreferrer" href={`${process.env.REACT_APP_BACK_URL}${e.ubicacion}/${e.nombre_modificado}.${e.extencion}`} download>{e.descripcion}</a>
                                                    </div>
                                                ) : null)}

                                                {data.datosProyectoGrupo.estatus === "APROBADO" ? data.datosArchivosProyecto.map(e => e.descripcion === "REGISTRO DEL GRUPO" ? (
                                                    <div>
                                                        <a target="_blank" rel="noreferrer" href={`${process.env.REACT_APP_BACK_URL}${e.ubicacion}/${e.nombre_modificado}.${e.extencion}`} download>{e.descripcion}</a>
                                                    </div>
                                                ) : null) : data.datosArchivosProyecto.map(e => e.descripcion === " ACTIVIDADES CONVALIDAR" ? (
                                                    <div>
                                                        <a target="_blank" rel="noreferrer" href={`${process.env.REACT_APP_BACK_URL}${e.ubicacion}/${e.nombre_modificado}.${e.extencion}`} download>{e.descripcion}</a>
                                                    </div>
                                                ) : null)}

                                            </Col>


                                            {data.datosProyectoGrupo.estatus === "APROBADO" ? data.datosArchivosProyecto.map(e => e.descripcion === "REGISTRO DE ACTIVIDADES" ? (
                                                <Col className="m-0 p-0">
                                                    <div>
                                                        <a target="_blank" rel="noreferrer" href={`${process.env.REACT_APP_BACK_URL}${e.ubicacion}/${e.nombre_modificado}.${e.extencion}`} download>{e.descripcion}</a>
                                                    </div>
                                                </Col>
                                            ) : null) : null}


                                        </Row>
                                    </Col>

                                    <Col>
                                        <h5>Ubicacion</h5>
                                        <div>
                                            <p className="tertiary_c2"> {`${data.datosUbicacion_tutor.nombre_municipio} - ${data.datosUbicacion_tutor.nombre_parroquia} - ${data.datosUbicacion_tutor.nombre_comunidad} - ${data.datosUbicacion_tutor.nombre_consejocomunal}`} </p>
                                        </div>
                                    </Col>
                                </Row>

                            </Col>

                            <Col className=''>

                                <Row className='pb-3'>
                                    <h2>Grupo de estudiantes:</h2>
                                </Row>
                                <Row className='ps-3'>

                                    <Col className=''>

                                        {!!data.datosEstudiantes[0] && data.datosEstudiantes[0] != null && data.datosEstudiantes[0] != undefined ? (

                                            <div className='shadow secondary_b mb-4 p-3'>
                                                <h6 className='m-1 p-0'>{data.datosEstudiantes[0].nombre}</h6>
                                                <h6 className='m-1 p-0'>{data.datosEstudiantes[0].apellido}</h6>
                                                <h6 className='m-1 p-0'>{data.datosEstudiantes[0].cedula}</h6>
                                            </div>

                                        ) : null
                                        }

                                        {!!data.datosEstudiantes[1] && data.datosEstudiantes[1] != null && data.datosEstudiantes[1] != undefined ? (

                                            <div className='shadow secondary_b mb-4 p-3'>
                                                <h6 className='m-1 p-0'>{data.datosEstudiantes[1].nombre}</h6>
                                                <h6 className='m-1 p-0'>{data.datosEstudiantes[1].apellido}</h6>
                                                <h6 className='m-1 p-0'>{data.datosEstudiantes[1].cedula}</h6>
                                            </div>

                                        ) : null
                                        }

                                    </Col>

                                    <Col className=''>

                                        {!!data.datosEstudiantes[2] && data.datosEstudiantes[2] != null && data.datosEstudiantes[2] != undefined ? (

                                            <div className='shadow secondary_b mb-4 p-3'>
                                                <h6 className='m-1 p-0'>{data.datosEstudiantes[2].nombre}</h6>
                                                <h6 className='m-1 p-0'>{data.datosEstudiantes[2].apellido}</h6>
                                                <h6 className='m-1 p-0'>{data.datosEstudiantes[2].cedula}</h6>
                                            </div>

                                        ) : null
                                        }

                                        {!!data.datosEstudiantes[3] && data.datosEstudiantes[3] != null && data.datosEstudiantes[3] != undefined ? (

                                            <div className='shadow secondary_b mb-4 p-3'>
                                                <h6 className='m-1 p-0'>{data.datosEstudiantes[3].nombre}</h6>
                                                <h6 className='m-1 p-0'>{data.datosEstudiantes[3].apellido}</h6>
                                                <h6 className='m-1 p-0'>{data.datosEstudiantes[3].cedula}</h6>
                                            </div>

                                        ) : null
                                        }

                                    </Col>

                                </Row>

                                <Row className='pb-3'>
                                    <h2>Tutores:</h2>
                                </Row>

                                <Row className='ps-3'>

                                    <Col className=''>

                                        {!!data.datosDocentes[0] && data.datosDocentes[0] != null && data.datosDocentes[0] != undefined ? (
                                            <div className=''>
                                                <h5>Tutor academico:</h5>
                                                <div className='shadow secondary_b mb-4 p-3'>
                                                    <h6 className='m-1 p-0'>{data.datosDocentes[0].nombre}</h6>
                                                    <h6 className='m-1 p-0'>{data.datosDocentes[0].apellido}</h6>
                                                    <h6 className='m-1 p-0'>{data.datosDocentes[0].cedula}</h6>
                                                </div>
                                            </div>

                                        ) : null
                                        }

                                        {!!data.datosUbicacion_tutor && data.datosUbicacion_tutor != null && data.datosUbicacion_tutor != undefined ? (

                                            <div className=''>
                                                <h5>Tutor Comunitario:</h5>
                                                <div className='shadow secondary_b mb-4 p-3'>
                                                    <h6 className='m-1 p-0'>{data.datosUbicacion_tutor.nombre_tutor}</h6>
                                                    <h6 className='m-1 p-0'>{data.datosUbicacion_tutor.apellido_tutor}</h6>
                                                    <h6 className='m-1 p-0'>{data.datosUbicacion_tutor.cedula_tutor}</h6>
                                                </div>
                                            </div>

                                        ) : null
                                        }

                                    </Col>

                                </Row>

                            </Col>

                        </div>

                    </Row>
                </Col>

            </Row>
        </div>
    );

}

export { ModalProjectSC };