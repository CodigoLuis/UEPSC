import { Link } from "react-router-dom";

const SubMenu = ({ theSubMenu }) => {

    return (
        <div className='position-absolute z_index sub_Menu shadow' >
            <div className="tituloSubMenu d-flex justify-content-center mb-4 mt-1">
                <h3>{theSubMenu.subTitle}</h3>
            </div>
            <ul className="ul_subMenu">
                { theSubMenu.subMenu === null ? null :
                    theSubMenu.subMenu.map(sub => (
                        <li className="li_subMenu">
                            <Link to={sub.route} className="li_subMenu_lick">
                                <h5 className="li_subMenu_text">
                                {sub.title}
                                </h5>
                            </Link>
                        </li>
                    ))
                }
            </ul>
        </div>
    );
}

export { SubMenu };