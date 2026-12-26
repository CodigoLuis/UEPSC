import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import '../../styles/card.css';

const CardTeacher = ({ }) => {

    return ( 

        <div className="d-flex justify-content-between cartas_teacher mb-3 shadow py-1 color1">

            <div className="d-flex flex-row cartas_red px-2 py-2">
                <img src={'/user11.jpg'} className='cartas_teacher__img' alt="user" />
                <div className="d-flex flex-column align-items-center ps-2 pt-2">
                    <h5 className="text_size__title m-0">Docente Ejemplo</h5>
                    <h5 className="text_size__title m-0">Datos de prueba</h5>
                    <h5 className="text_size__title m-0 pt-2"><span>C.I:</span> 10.000.006</h5>
                </div>
            </div>

            <div className="text_size px-2 py-2 d-flex flex-row ">
                <div className="">
                    <h6>Trayecto</h6>
                    <div>
                        <span>1</span>
                    </div>
                </div>

                <div className="ps-2">
                    <h6>Session</h6>
                    <div>
                        <span>1</span>
                    </div>
                </div>
            </div>

            <div className="d-flex flex-row px-2 py-2">
                <div className="d-flex flex-column px-2 py-2">
                    <span>dejar un mensaje</span>
                    <button type="button" className="btn btn-outline-primary">mensaje</button>
                </div>
                <div className="d-flex flex-column px-2 py-2">
                <span>notificaciones</span>
                    <button type="button" className="btn btn-outline-primary">mensaje</button>
                </div>
            </div>

        </div>

    );

}

export { CardTeacher };