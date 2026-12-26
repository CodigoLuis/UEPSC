import React from 'react';
import Col from 'react-bootstrap/Col';

import '../../styles/home.css';

/**
 * Pantalla de bienvenida común a todos los roles.
 * @param {{ fondo?: string }} props imagen de fondo (/fondo1.png para administración,
 * /fondo2.png para el docente)
 */
const Inicio = ({ fondo = '/fondo1.png' }) => {

	return (

		<Col className="backgroundHomeDiv">

			<div className='backgroundHomeDiv2'>

				<img src={fondo} className='backgroundHome' alt="fondo" />

			</div>

			<div className='textFondHome ps-1'>

				<h1 className='textFondHomeH1'>
					Bienvenido
				</h1>

			</div>

		</Col>

	);

}

export { Inicio };
