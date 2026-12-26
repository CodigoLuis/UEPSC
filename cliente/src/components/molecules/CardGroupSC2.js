import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import '../../styles/card.css';

const CardGroupSC2 = ({ data, functionEditProject, functionAddFinalize, functionEditGroup }) => {

    return (

        <div className='ps-0 px-1'>

            <Card className="cartass">
                <Card.Body className="">
                    <h5 className="text_size__title" id={data.id}>{`Grupo # ${data.id.substring(0, 10)}`}</h5>
                    <div className="d-flex flex-column">
                        <h5 className="text_size__subTitle mb-1" id={data.id_proyecto} >Titulo del proyecto:</h5>
                        <h6 className="text_size__title_project">{data.titulo_proyecto}</h6>
                    </div>

                    <Row>
                        <Col className=''>
                            <h6 className="text_size__subTitle text-muted">Integrantes</h6>
                        </Col>
                        <Col className=''>
                            <h5 className="text_size__editG_cart2 cursor_00" id={data.id} onClick={functionEditGroup}> Editar grupo </h5>
                        </Col>
                    </Row>

                    <Row className="d-flex flex-row ps-3 pb-0">

                        {!!data ? (

                            data.estudiantes.map(e => (

                                <Col className="text_size col-6 pb-2 px-0">
                                    <span>{`${e.nombre.split(' ')[0]} ${e.apellido.split(' ')[0]}`}</span>
                                    <div>
                                        <span>C.I: <b>{e.cedula}</b></span>
                                    </div>
                                </Col>

                            ))

                        ) : (
                            null
                        )
                        }

                    </Row>

                    <h6 className="text_size__subTitle text-muted">Tutor académico</h6>
                    <Row className="d-flex flex-row ps-3 pb-2">

                        {

                            <Col className="text_size col pb-0 px-0">
                                <span>{`${data.nombre_docente.split(' ')[0]} ${data.apellido_docente.split(' ')[0]}`}</span>
                                <div>
                                    <span>C.I: <b>{data.cedula_docente}</b></span>
                                </div>
                            </Col>

                        }

                    </Row>
                    <Row className='px-2'>
                        <button type="button" id={data.id_proyecto} onClick={functionAddFinalize} className="cartass_100x btn tertiary_b2 button_2 mb-2">Ultimar</button>
                        <button type="button" id={data.id_proyecto} onClick={functionEditProject} className="cartass_100x btn tertiary_b2 button_2">Editar</button>
                    </Row>
                </Card.Body>
            </Card>

        </div>

    );
}

export { CardGroupSC2 };