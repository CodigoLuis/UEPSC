import Card from 'react-bootstrap/Card';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import '../../styles/card.css';

const CardGroupNotData = ({ functionAddGroup, data }) => {

    return (

        <div>
            <Card className="cartass" >

                <Card.Body className="pt-3 position-relative">
                    <h5 className=" pb-0">Crear un grupo</h5>

                    <Row className="d-flex ps-0">
                        <img
                            id="110aaa"
                            title='Agregar un grupo'
                            src="/group.png"
                            alt="icon"
                        />
                    </Row>

                    <Row className='' >
                        <Col className="p-0 m-0 b-0">
                            <button type="button" onClick={functionAddGroup} className="cartass_100x btn tertiary_b2 button_2">Crear grupo</button>
                        </Col>
                    </Row>

                </Card.Body>

            </Card>
        </div>
    );

}

export { CardGroupNotData };