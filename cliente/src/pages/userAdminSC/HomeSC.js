// import Container from 'react-bootstrap/Container';
// import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

// import { Card1 } from '../../components/molecules/Card1';

import '../../styles/home.css';

const HomeSC = () => {

	return (

		<Col className="backgroundHomeDiv">

			<div className='backgroundHomeDiv2'>

				<img src={'/fondo1.png'} className='backgroundHome' alt="fondo" />

			</div>

			<div className='textFondHome ps-1'>

				<h1 className='textFondHomeH1'>
					Bienvenido
				</h1>

			</div>

		</Col>

	);

}

export { HomeSC };
