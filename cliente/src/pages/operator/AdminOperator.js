import { Outlet } from "react-router-dom";

import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';

import { SpecialNavigationBar } from '../../components/organisms/SpecialNavigationBar';
// import OperatorAuthenticationState from '../../contexts/operatorAuthentication/operatorAuthenticationState';

 
const AdminOperator = () => {

	return (
		<Container fluid className="position-relative primary_b">

			<div className="pb-5">
				<SpecialNavigationBar />
			</div>

			<Row className="d-flex align-items-center justify-content-center">
				{/* <OperatorAuthenticationState> */}
					<Outlet />
				{/* </OperatorAuthenticationState> */}
			</Row>

		</Container>
	);

}

export { AdminOperator };
