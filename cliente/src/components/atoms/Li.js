import { NavLink } from "react-router-dom";
import Accordion from 'react-bootstrap/Accordion';
import Nav from 'react-bootstrap/Nav';


const Li = ({ subLi, showMenu }) => {

    return (

        <Accordion.Body className={showMenu.partial === true && showMenu.complete === false ? 'pt-1 ps-1 pb-0' : 'pt-1 ps-1 pb-0'}>
            <Nav className="flex-column">
                {
                    subLi.map((sub) => (

                        <Nav.Link>
                            <NavLink to={sub.route} className="d-flex align-items-center text_sub_menu">

                                <div>
                                    <img src={sub.icon} className='img_menuVertical' alt={sub.title} title={sub.title} />
                                </div>

                                <div className='d-flex justify-content-center pt-1 ps-1 menu_li_div' >
                                    {showMenu.partial === true ? null :
                                        <h5 className='text_sub_menu' >
                                            {sub.title}
                                        </h5>
                                    }
                                </div>

                            </NavLink>
                        </Nav.Link>

                    ))
                }
            </Nav>
        </Accordion.Body>

    );
}

export { Li };