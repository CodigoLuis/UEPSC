import React, { useState, useEffect, useContext } from "react";
import { Outlet } from "react-router-dom";

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import { Menu } from '../../components/organisms/Menu';
import { ComponentNavbar } from '../../components/organisms/ComponentNavbar';
import { ModalMenu } from "../../components/organisms/ModalMenu";
import RoutesContext from "../../contexts/routes/routesContext";

// Menú lateral que corresponde a cada rol.
const MENUS = {
	admin: 'menuUserAdmin',
	admin_st: 'menuUserAdminST',
	admin_sc: 'menuUserAdminSC',
	docente_st: 'menuUserTeacherST',
};

/**
 * Marco común de las pantallas privadas: barra superior, menú lateral o modal
 * (en pantallas pequeñas) y el contenido de la ruta hija.
 * @param {{ rol?: string }} props
 */
const LayoutRol = ({ rol = "admin" }) => {

	const routesContext = useContext(RoutesContext);
	const menu = routesContext[MENUS[rol] || MENUS.admin];
	const typeMenu = rol === "admin" ? undefined : "2";

	const [showMenu, changeShowMenu] = useState({ partial: false, complete: false, menu: false });
	const pageWidth = document.documentElement.scrollWidth;

	const showModalMenu = () => {
		changeShowMenu({ partial: false, complete: false, menu: true });
	}

	useEffect(() => {

		if (pageWidth <= 900) {
			showModalMenu();
		}

	}, [pageWidth]);

	return (
		<Container fluid className="primary_b p-0">

			{/* navbar horizontal de la pagina */}
			<ComponentNavbar
				changeShowMenu={changeShowMenu}
				showMenu={showMenu}
			/>
			<Row className="vh-100 margin_right">
				{/* menu vertical de la pagina */}
				{showMenu.menu === false ?
					<Menu
						showMenu={showMenu}
						routes={menu}
						typeMenu={typeMenu}
					/>
					: showMenu.complete === false ? null
						: <ModalMenu showMenu={showMenu} routes={menu} changeShowMenu={changeShowMenu} />
				}

				{/* contenido de la pagina */}

				<Col className={showMenu.partial === true ? "col-xxl-11 col-xl-11 col-lg-11 col-md-11 col-sm-10 p-5"
					: showMenu.menu === false ? "col-xxl-10 col-xl-10 col-lg-10 col-md-10 col-sm-9 p-5" : "col-xxl-12 col-xl-12 col-lg-12 col-md-12 col-sm-12 p-5"}
				>
					<Outlet />
				</Col>
			</Row>

		</Container>
	);

}

export { LayoutRol };
