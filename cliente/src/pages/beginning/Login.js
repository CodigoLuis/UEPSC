import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import authContext from "../../contexts/autenticacion/authContext"

import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

// import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { ComponentInput } from '../../components/atoms/ComponentInput';

const Login = () => {

	const MySwal = withReactContent(Swal);
	const navigate = useNavigate()

	const AuthContext = useContext(authContext);
	const { logIn, type, authenticated } = AuthContext;

	const [toUpdateAccess, changeToUpdateAccess] = useState(false);
	
	const [username, changeUsername] = useState({ campo: "", valido: "" });
	const [userPassword, changeUserPassword] = useState({ campo: "", valido: "" });

	const onSubmit = async () => {

		await logIn({ "username": username.campo, "password": userPassword.campo });
		changeToUpdateAccess(!toUpdateAccess)
	} 

	useEffect(() => {

		if (authenticated) {

			if(type === "admin_st") {

				navigate("/profesor_proyecto_st/home")
			}

			if(type === "admin_sc") {

				navigate("/profesor_proyecto_sc/home")
			}

			if(type === "admin") {

				navigate("/admin/home")
			}

		} 

	}, [toUpdateAccess]);

	const isOperator = () => {

		MySwal.fire({
			title: '¿Iniciar como operador?',
			text: "Desde este momento en adelante se dejara registro de todo lo que hagas!",
			icon: 'warning', 
			showCancelButton: true,
			confirmButtonColor: '#0138D0',
			cancelButtonColor: '#A5060A',
			confirmButtonText: 'Entrar como operador'
		  }).then((result) => {
			if (result.isConfirmed) {

				navigate("/uepsc/operador")
			}
		  })

	};


	return (

		<Col xl="4" lg="5" md="6" sm="8" className="mt-5" >

			<div className="shadow rounded secondary_b px-5 pb-5 pt-4 mb-5">

				<h3 className="mb-4"> 
					CEPSC
					<img
                            id="110a"
                            title='selecion de operador'
                            src="/operator.png"
                            alt="icon"
                            style={{ "margin": "0px 0px 0px 20px" }}
							// onClick={}
							onDoubleClick={isOperator}
                        />
				</h3>

				<Form>
 
					<Form.Group className="mb-3" controlId="formEmail">

						<ComponentInput
							textLabel="Nombre del usuario"
							name="usuario010203"
							bootStrap="form-control"
							type="text"
							estado={username}
							cambiarEstado={changeUsername}
						/>

					</Form.Group>

					<Form.Group className="mb-2" controlId="formPassword">

						<ComponentInput
							textLabel="Contraseña"
							name="password010203"
							bootStrap="form-control"
							type="password"
							estado={userPassword}
							cambiarEstado={changeUserPassword}
						/>

					</Form.Group>


					<div className="d-grid mt-4">

						<Button variant="none" onClick={onSubmit} className="tertiary_b button_1" >
							Entrar
						</Button>
				
					</div>
				</Form>

			</div>

		</Col>

	);

}

export { Login };
