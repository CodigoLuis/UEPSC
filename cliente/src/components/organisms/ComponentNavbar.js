import React, { useState, useContext } from "react";
import AuthContext from '../../contexts/autenticacion/authContext';

import Nav from 'react-bootstrap/Nav';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import '../../styles/navbar.css';

const ComponentNavbar = ({ changeShowMenu, showMenu }) => {


    const authContext = useContext(AuthContext);
    const { signOut, user } = authContext;

    const menuOnClick = () => {
        // console.log("clicksss1")
        if (showMenu.menu === true) {

            changeShowMenu({ ...showMenu, complete: !showMenu.complete });
        } else {

            changeShowMenu({ ...showMenu, partial: !showMenu.partial });
        }

    }

    const signOff = () => {

        signOut();
    }


    return (
        <Row className='margin_right'>
            <Col xxl="12" xl="12" lg="12" md="12" sm="12" className='shadow z_index p-0 text-dark secondary_b'>
                <Row className='margin_right'>
                    <Col xxl="2" xl="2" lg="2" md="2" sm="3" className='d-flex align-items-center py-3 ps-xxl-0 ps-xl-4 ps-lg-4 ps-md-4 ps-sm-4 d-flex justify-content-evenly justify-content-center'>
                        <div className="divImg_TresLineas">
                            <img src={'/tresLineas.png'} onClick={menuOnClick} className='img_TresLineas' alt="tresLineas" />
                        </div>
                        <div className="divTitle_menu">
                            <h3 className="title_menu">
                                Menú
                            </h3>
                        </div>
                    </Col>
                    <Col xxl="10" xl="10" lg="10" md="10" sm="9" className='px-0 ps-3'>
                        <Row className='margin_right ps-0 px-4' >
                            <Col xxl="4" xl="4" lg="4" md="4" sm="4" className='d-flex align-items-center p-0 py-3 mx-0 ms-0'>
                                <div className="" style={{
                                    "height": "50px"
                                }}>
                                    <img
                                        id="00a"
                                        title='logo de la comision'
                                        src="/logo01Comision.png"
                                        alt="logo"
                                        style={{
                                            "cursor": "pointer",
                                            "width": "100%",
                                            "height": "100%",
                                            "padding": "1px",
                                            "object-fit": "cover",
                                            "object-position": "100%"
                                        }}
                                        className=""
                                    />
                                </div>
                            </Col>
                            <Nav className="d-flex align-items-center justify-content-end col-8 py-2 px-3 ps-0">


                                <Nav.Link className='text-dark ps-0 ps-0 px-3 ms-3 m-0 divName_user'>
                                    {user !== null ? <>
                                        <h6 className="name_user">{user.firstname.toUpperCase()}</h6>
                                        <h6 className="name_user">{user.surname.toUpperCase()}</h6>
                                    </>
                                        : <h4 className="name_user">Usuario</h4>
                                    }
                                </Nav.Link>

                                <Nav.Link className='text-dark p-0 ps-sm-2 m-0 mb-2'>

                                    <div className='itemImg_User'>
                                        <img src={'/logout_FILL0_wght400_GRAD0_opsz48.svg'} title="Cerrar sesion" onClick={signOff} className='img_User' alt="user" />
                                    </div>

                                </Nav.Link>
                            </Nav>
                        </Row>
                    </Col>
                </Row>
            </Col>
        </Row>
    );
}

export { ComponentNavbar };