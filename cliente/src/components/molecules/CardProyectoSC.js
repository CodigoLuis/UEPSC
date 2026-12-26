import moment from 'moment';
import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/esm/Row';
import Button from 'react-bootstrap/Button';

import '../../styles/card.css';

const CardProyectoSC = ({ showProject, data }) => {

    const functionClick = (e) => {
        if (showProject) {
            showProject(e)
        }
    }

    return (

        <div className="card_p1 shadow secondary_b p-3 red" >

            {data.estatus === "CONVALIDACION APROBADA" ? <div className='card_ribbon'>CONVALIDADO</div> : null}

            <div className='row card_titulo' id={data.id}>
                {/* <div className='card_titulo_div' id={data.id}> */}
                <div className='card_titulo_div_text' id={data.id}>
                    <h6 className="card_titulo_text0" id={data.id}>
                        {data.titulo}
                    </h6>
                </div>
            </div>
            <div className='row card_body pt-1' id={data.id}>
                <div className='card_body_text row' id={data.id}>
                    <div className='col-4'>
                        <h6 className=''>Fecha:</h6>
                    </div>
                    <div className='col'>
                        <h6 className=''>{moment(data.fecha_fin).format('DD-MM-YYYY')}</h6>
                    </div>
                </div>

                <div className='card_body_text'>
                    <h6>Integrantes</h6>
                    <Row className=' card_body_text__members'>

                        {!!data ? (

                            data.estudiantes.map(e => (

                                <div className='col-6 pb-2'>
                                    <p className="m-0 card_titulo_text">
                                        {`${e.nombre.split(' ')[0]} ${e.apellido.split(' ')[0]}`}
                                    </p>
                                    <p className="m-0 card_titulo_text">
                                        C.I: <b>{e.cedula}</b>
                                    </p>
                                </div>

                            ))

                        ) : (
                            null
                        )
                        }

                        

                    </Row>

                    <Row className=''>
                        <Col className='d-grid'> <Button id={data.id} onClick={functionClick} className="tertiary_b button_1" >Ver</Button> </Col>
                    </Row>
                </div>
            </div>
        </div>
    );

}

export { CardProyectoSC };