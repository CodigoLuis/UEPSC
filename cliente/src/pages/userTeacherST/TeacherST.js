import React, { useState, useEffect, useContext } from "react";
import { Outlet } from "react-router-dom";

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

// import { Menu1 } from '../../components/organisms/Menu1';
import { Menu } from '../../components/organisms/Menu';
import { ComponentNavbar } from '../../components/organisms/ComponentNavbar';
import { ModalMenu } from "../../components/organisms/ModalMenu";
import RoutesContext from "../../contexts/routes/routesContext";


const TeacherST = () => {

	const routesContext = useContext(RoutesContext);
	const { menuUserTeacherST } = routesContext;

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
						routes={menuUserTeacherST}
						typeMenu="2"
					/>
					: showMenu.complete === false ? null
						: <ModalMenu showMenu={showMenu} routes={menuUserTeacherST} changeShowMenu={changeShowMenu} />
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

export { TeacherST };
