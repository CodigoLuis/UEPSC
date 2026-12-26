import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import operatorAuthenticationContext from "../../contexts/operatorAuthentication/operatorAuthenticationContext";

import Nav from 'react-bootstrap/Nav';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import '../../styles/navbar.css';
import '../../styles/menu.css';

const SpecialNavigationBar = ({ }) => {

    const OperatorAuthenticationContext = useContext(operatorAuthenticationContext);
    const { authenticated, signOut } = OperatorAuthenticationContext;

    return (
        <Row xxl="12" xl="12" lg="12" md="12" sm="12" className='shadow z_index p-0 text-dark secondary_b'>

            <Col xxl="4" xl="4" lg="4" md="4" sm="4" className='d-flex align-items-center py-3 ps-5 mx-0 ms-0'>
                <Row>

                    <Col className="">
                        <img
                            id="00a"
                            title='Logo'
                            src="/logo01Comision.png"
                            alt="logo"
                            style={{ cursor: "pointer", "width": "120px", "padding": "1px" }}
                        />
                    </Col>

                    {authenticated === true ?
                        <Col className="">
                            <h4>Operador</h4>
                        </Col> : null
                    }

                </Row>
            </Col>

            <Nav className="d-flex align-items-center justify-content-end col pb-2 pt-4 px-5 ps-0">


                {authenticated === true ? <p className="fw-bolder pointer-events" title="Cerrar sesion" >

                    <div className='itemImg_User'>
                        <img src={'/logout_FILL0_wght400_GRAD0_opsz48.svg'} title="Cerrar sesion" onClick={signOut} style={{ cursor: "pointer" }} className='img_User' alt="user" />
                    </div>

                    {/* 
                    <a className="text_menu text-dark p-0 ps-5 ms-3 m-0 divName_user" onClick={signOut}>
                        Cerrar sesion
                    </a> */}


                </p>
                    :
                    <NavLink to={"/"} className="text_menu text-dark p-0 ps-5 ms-3 m-0 divName_user">
                        <p className="fw-bolder" title="Iniciar sesión en UEPSC" >
                            Iniciar sesión
                        </p>
                    </NavLink>
                }

            </Nav>

        </Row>
    );
}

export { SpecialNavigationBar };