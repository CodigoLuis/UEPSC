import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import { Link } from "react-router-dom";
import '../../styles/card.css';

const CardGroup = ({ data, functionAddProjects, functionEditGroup, functionDeleteGroup }) => {
 
    return (

        <div className='ps-0 px-1'>
            <Card className="cartass" >
                <Card.Body className="pt-2">
                    <h5 className="text_size__title pb-2">{`Grupo # ${data.id.substring(0, 10)}`}</h5>
                    <div className="d-flex flex-row">
                        <h5 className="text_size__title pb-2">Sin Proyecto</h5>

                        <button type="button" id={data.id} onClick={functionAddProjects} className="btn tertiary_b2 button_2 cartass__buttonAdd text_size__title">agregar</button>

                    </div>
                    <h6 className="text_size__subTitle text-muted">Integrantes</h6>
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

                    <h6 className="text_size__subTitle text-muted">Docente en aula</h6>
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

                        <button type="button" id={data.id} onClick={functionEditGroup} className="cartass_100x btn mb-2 tertiary_b2 button_2">Editar</button>

                        <button type="button" id={data.id} onClick={functionDeleteGroup} className="cartass_100x btn tertiary_b button_1">Eliminar</button>

                    </Row>
                </Card.Body>
            </Card>
        </div>
    );

}

export { CardGroup };