import { Outlet } from "react-router-dom";

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';

import { Navbar } from '../../components/organisms/Navbar';

import DataApiUptosState from "../../contexts/dataApiUptos/dataApiUptosState";

const Beginning = () => {
 
	return (
		<Container fluid className="position-relative primary_b">

			<div className="pb-5">
				<Navbar />
			</div>

			<Row className="d-flex align-items-center justify-content-center">
				<DataApiUptosState>
					<Outlet />
				</DataApiUptosState>
			</Row>

		</Container>
	);

}

export { Beginning };
