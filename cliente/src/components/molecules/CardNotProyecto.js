// import Col from 'react-bootstrap/Col';
import '../../styles/card.css';

const CardNotProyecto = ({ }) => {

    return (
        <div className="card_p1 shadow p-3 red">
            <div className='row card_titulo'>
                <div className='card_titulo_div'>
                    <h5 className="pb-2 pt-2">
                        No hay proyecto
                    </h5>
                </div>
            </div>
            <div className='row card_body pt-2'>
                <div className='card_body_text row'>
                    <div className='col'>
                        <h6 className=''>Fecha:</h6>
                    </div>
                    <div className='col'>
                        <p className=''>--/--/----</p>
                    </div>
                </div>
                <div className='card_body_text'>
                    <h6>Instegrantes</h6>
                    <div className='row card_body_text__members'>
                        <div className='col pb-2'>
                            <p className="m-0">
                                ---- --------
                            </p>
                            <p className="m-0">
                                **.***.***
                            </p>
                        </div>
                        <div className='col pb-2'>
                            <p className="m-0">
                                ---- -------
                            </p>
                            <p className="m-0">
                                **.***.***
                            </p>
                        </div>
                        <div className='col pb-2'>
                            <p className="m-0">
                                ---- --------
                            </p>
                            <p className="m-0">
                                **.***.***
                            </p>
                        </div>
                        <div className='col pb-2'>
                            <p className="m-0">
                                ---- --------
                            </p>
                            <p className="m-0">
                                **.***.***
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );

}

export { CardNotProyecto };