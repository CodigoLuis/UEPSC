import React, { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Li } from "../atoms/Li";

import Accordion from 'react-bootstrap/Accordion';
// import Nav from 'react-bootstrap/Nav';
import Col from 'react-bootstrap/Col';
import '../../styles/menu.css';

const Menu = ({ showMenu, routes, typeMenu }) => {

    const location = useLocation();
    const nameLocation = location.pathname;
    const [markTheMenu, changeMarkTheMenu] = useState({ mark: null });
    
    const filterRoute = () => {

        for (const iterator of routes) {

            if (iterator.fullPath === nameLocation) {

                changeMarkTheMenu({ mark: iterator.fullPath });

                return true;
            }

            if (iterator.subMenu) {

                for (const iterator2 of iterator.subMenu) {

                    if (iterator2.fullPath === nameLocation) {

                        changeMarkTheMenu({ mark: iterator.fullPath });

                        return true;
                    }

                }

            }

        }

    }

    useEffect(() => {
 
        filterRoute();

    }, [nameLocation]);


    return (
        <Col className={showMenu.partial === true && showMenu.complete === false ? 'col-xxl-1 col-xl-1 col-lg-1 col-md-1 col-sm-2 ps-1 px-0 pt-5 secondary_b shadow position-relative'
            : showMenu.complete === false ? 'col-xxl-2 col-xl-2 col-lg-2 col-md-2 col-sm-3 ps-1 px-0 pt-5 secondary_b shadow position-relative'
                : 'col-xxl-2 col-xl-2 col-lg-4 col-md-4 col-sm-1 ps-1 px-0 pt-5 secondary_b shadow position-relative'}
        >

            <Accordion className='flex-column ps-1'>

                {
                    routes.map((li) => (

                        <>

                            {
                                li.subMenu ? (

                                    <Accordion.Item eventKey={li.id} className="border-0">

                                        <Accordion.Header className={li.fullPath === markTheMenu.mark ? "menu_li_active2" : null}>

                                            <div>
                                                <img src={li.icon} className='img_menuVertical' alt={li.title} title={li.title} />
                                            </div>

                                            <div className='d-flex justify-content-center pt-1 ps-1 menu_li_div' >
                                                {showMenu.partial === true ? null :
                                                    <h5 className='text_menu' >
                                                        {li.title}
                                                    </h5>
                                                }
                                            </div>

                                        </Accordion.Header>

                                        {li.subMenu ?
                                            <Li subLi={li.subMenu} showMenu={showMenu} />
                                            : null
                                        }

                                    </Accordion.Item>

                                ) : ( 

                                    <Accordion.Item eventKey={li.id} className="ps-1 border-0" >

                                        <NavLink to={li.fullPath} className="text_menu">


                                            <div className={ li.fullPath === markTheMenu.mark ? !!typeMenu && typeMenu === "2" ? "d-flex align-items-center ps-3 py-1 position-relative menu_li_active3" : "d-flex align-items-center ps-3 py-3 position-relative menu_li_active" : !!typeMenu || typeMenu === "2" ? "d-flex align-items-center ps-3 py-1 position-relative" : "d-flex align-items-center ps-3 py-3 position-relative" }>

                                                <div>
                                                    <img src={li.icon} className='img_menuVertical' alt={li.title} title={li.title} />
                                                </div>

                                                <div className='d-flex justify-content-center pt-1 ps-1 menu_li_div' >
                                                    {showMenu.partial === true ? null :
                                                        <h5 className='text_menu' >
                                                            {li.title}
                                                        </h5>
                                                    }
                                                </div>

                                            </div>

                                        </NavLink> 

                                    </Accordion.Item>
                                )
                            }

                        </>
                    ))
                }

            </Accordion>

        </Col>
    );
}

export { Menu };