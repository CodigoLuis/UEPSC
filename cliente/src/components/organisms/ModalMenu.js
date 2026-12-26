import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import '../../styles/modal.css';
import { Menu } from './Menu';

const ModalMenu = ({ showMenu, changeShowMenu, routes }) => {

    const funcion = (e) => {
        changeShowMenu({ ...showMenu, complete: false });
    }

    return (
        <div className="modal_fixed" >
            <Row className="d-flex justify-content-start vh-100" id="modal">
                <Menu showMenu={showMenu} routes={routes} /> 
                <Col onClick={funcion} id="modal" >
                
                </Col>
            </Row>
        </div>
    );

}

export { ModalMenu };