import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

import Nav from 'react-bootstrap/Nav';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import '../../styles/navbar.css';
import '../../styles/menu.css';

const Navbar = ({ changeShowMenu, showMenu }) => {

    return (
        <Row xxl="12" xl="12" lg="12" md="12" sm="12" className='shadow z_index p-0 text-dark secondary_b'>

            <Col xxl="4" xl="4" lg="4" md="4" sm="4" className='d-flex align-items-center py-3 ps-5 mx-0 ms-0'>
                <Row>
                    <Col className="" >
                        <div style={{
                            "height": "50px"
                        }}>
                            <img
                                id="00a"
                                title='Logo'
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
                            // className="icon_dataTable"
                            />
                        </div>
                    </Col>

                </Row>
            </Col>

            <Nav className="d-flex align-items-center justify-content-end col pb-2 pt-4 px-5 ps-0">


                <NavLink to={"/proyecto_socio_tecnologico"} className="d-flex align-items-center text_menu text-dark p-0 ps-5 ms-3 m-0 divName_user">

                    <div className='pb-3'>
                        <img src={'/text_snippet_FILL0_wght400_GRAD0_opsz48.png'} title="Proyecto S.T" className='img_menuVertical' alt="user" />
                    </div>

                    <div className='d-flex justify-content-center pt-1 ps-1'>
                        <p className="fw-bolder" title="Proyecto Socio Tecnológico">
                            Proyecto S.T
                        </p>
                    </div>

                </NavLink>


                <NavLink to={"/proyecto_socio_comunitario"} className="d-flex align-items-center text_menu text_menu text-dark p-0 ps-5 ms-3 m-0 divName_user">
                    
                    <div className='pb-3'>
                        <img src={'/description_FILL0_wght400_GRAD0_opsz48.svg'} title="Proyecto S.C" className='img_menuVertical' alt="user" />
                    </div>

                    <div className='d-flex justify-content-center pt-1 ps-1'>
                        <p className="fw-bolder" title="Proyecto Socio Tecnológico">
                            Proyecto S.C
                        </p>
                    </div>

                </NavLink>


                <NavLink to={"/"} className="text_menu text-dark p-0 ps-5 ms-3 m-0 divName_user">
                    <p className="fw-bolder" title="Iniciar sesión en UEPSC" >
                        Iniciar sesión
                    </p>
                </NavLink>


            </Nav>

        </Row >
    );
}

export { Navbar };