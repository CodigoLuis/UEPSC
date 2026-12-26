import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import operatorAuthenticationContext from "../../contexts/operatorAuthentication/operatorAuthenticationContext"

// import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { ComponentInput } from '../../components/atoms/ComponentInput';

const OperadorLogin = () => {

	const navigate = useNavigate()

	const OperatorAuthenticationContext = useContext(operatorAuthenticationContext);
	const { logIn, type, authenticated } = OperatorAuthenticationContext;

	const [toUpdateAccess, changeToUpdateAccess] = useState(false);

	const [userOperator, changeUserOperator] = useState({ campo: "", valido: "" });
	const [passwordOperator, changePasswordOperator] = useState({ campo: "", valido: "" });
	const [teacherId, changeTeacherId] = useState({ campo: "", valido: "" });

	const onSubmitData = async () => {

		// const data = {
		// 	"username": "operador14",
		// 	"password": "admin14pnfi",
		// 	"pin": 25897846
		// };

		 const data = await logIn({
			"username": userOperator.campo,
			"password": passwordOperator.campo,
			"pin": teacherId.campo
		})

		if(data == true) {
			console.log("0147852399")
			console.log(authenticated)
			console.log(type)
			changeToUpdateAccess(!toUpdateAccess)
		}

	}

	const toReturn = () => {

		navigate("/")
	}

	useEffect(() => {

		if (authenticated === true) {

			if (type === "operator") {

				navigate("/uepsc/operador/admin")
			}

		}

	}, [toUpdateAccess]);

	return (


		<Col xl="4" lg="5" md="6" sm="8" className="mt-2" >

			<div className="shadow rounded secondary_b px-5 pb-5 pt-4 mb-5">

				<h3 className="mb-4">
					Operador CEPSC
				</h3>

				<Form>

					<Form.Group className="mb-3" controlId="formEmail">

						<ComponentInput
							textLabel="Usuario"
							name="usuario"
							bootStrap="form-control"
							type="text"
							estado={userOperator}
							cambiarEstado={changeUserOperator}
						/>

					</Form.Group>

					<Form.Group className="mb-2" controlId="formPassword">

						<ComponentInput
							textLabel="Contraseña"
							name="password"
							bootStrap="form-control"
							type="password"
							estado={passwordOperator}
							cambiarEstado={changePasswordOperator}
						/>

					</Form.Group>

					<Form.Group className="mb-2" controlId="formPassword">

						<ComponentInput
							textLabel="Cedula"
							name="cedula"
							bootStrap="form-control"
							type="text"
							estado={teacherId}
							cambiarEstado={changeTeacherId}
						/>

					</Form.Group>


					<div className="d-flex mt-4">
						<div className="d-grid col-5 ms-1">

							<Button variant="none" onClick={onSubmitData} className="tertiary_b2 button_2" >
								Entrar
							</Button>

						</div>
						<div className="d-grid col-5 ms-3">
 
							<Button variant="none" className="tertiary_b button_1" onClick={toReturn}>
								Regresar
							</Button>

						</div>
					</div>
				</Form>

			</div>

		</Col>

	);

}

export { OperadorLogin };
