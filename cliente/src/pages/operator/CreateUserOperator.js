import React, { useState, useContext, useEffect } from "react";
import operatorAuthenticationContext from "../../contexts/operatorAuthentication/operatorAuthenticationContext"

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
// import moment from 'moment';

import { ComponentInput } from '../../components/atoms/ComponentInput';
import { ComponentSelect } from '../../components/atoms/ComponentSelect';

import { DataTable } from '../../components/organisms/DataTable';

const CreateUserOperator = () => {

	const OperatorAuthenticationContext = useContext(operatorAuthenticationContext);
	const { showUser, showUserType, userType, userData, adjustUserData, createUser, editTheUser } = OperatorAuthenticationContext;

	const [editUser, changeEditUser] = useState({ campo: null, valido: false });

	const [theCheckbox, changeTheCheckbox] = useState(true);

	const [userName, changeUserName] = useState({ campo: "", valido: "" });
	const [typeUser, changeTypeUser] = useState({ campo: "", valido: "" });
	const [theEmail, changeTheEmail] = useState({ campo: "", valido: "" });
	const [thePhone, changeThePhone] = useState({ campo: "", valido: "" });
	const [userPassword, changeUserPassword] = useState({ campo: "", valido: "" });
	const [repeatUserPassword, changeRepeatUserPassword] = useState({ campo: "", valido: "" });
	const [teacherId, changeTeacherId] = useState({ campo: "", valido: "" }); // cedula
	const [userStatus, changeUserStatus] = useState({ campo: "", valido: "" });


	useEffect(() => {

		showUserType();

		showUser();

	}, []);


	const validateRepeatedPassword = () => {
		if (userPassword.campo.length > 0) {
			if (userPassword.campo !== repeatUserPassword.campo) {
				changeRepeatUserPassword((prevState) => {
					return { ...prevState, valido: false }
				});
			} else {
				changeRepeatUserPassword((prevState) => {
					return { ...prevState, valido: true }
				});
			}
		}
	}

	const functionToEdit = (e) => {

		changeEditUser({ campo: e.target.id, valido: true });
		changeTheCheckbox(false);

		for (const iterator of userData) {

			if (iterator.id === e.target.id) {

				changeUserName({ campo: iterator.usuario, valido: "" });

				changeUserPassword({ campo: "", valido: "" });
				changeRepeatUserPassword({ campo: "", valido: "" });
				changeTeacherId({ campo: "", valido: "" }); // cedula

				changeTheEmail({ campo: iterator.correo, valido: true });
				changeThePhone({ campo: iterator.telefono, valido: true });

				if (iterator.estado === true) {

					changeUserStatus({ campo: "1", valido: "" })
				} else {

					changeUserStatus({ campo: "2", valido: "" })
				}

				for (const iterator2 of userType) {

					if (iterator.tipo === iterator2.option) {

						changeTypeUser({ campo: iterator2.id, valido: "" })
					}

				}

			}

		}


	};

	// limpiar los campos del formulario
	const cleanUp = () => {

		changeUserName({ campo: "", valido: "" })
		changeTypeUser({ campo: 0, valido: "" })
		changeTheEmail({ campo: "", valido: "" })
		changeThePhone({ campo: "", valido: "" })
		changeUserPassword({ campo: "", valido: "" })
		changeRepeatUserPassword({ campo: "", valido: "" })
		changeTeacherId({ campo: "", valido: "" })
		changeUserStatus({ campo: 0, valido: "" })

		changeEditUser({ campo: null, valido: false });

		changeTheCheckbox(true);
	}

	// modificar contraseña
	const editPassword = () => {

		changeTheCheckbox(!theCheckbox);
	}

	// Crear un usuario
	const createNewUser = async () => {

		// {
		// 	"username": "luisInfor15",
		// 	"type": "1",
		// 	"password": "luisInfor14",
		// 	"pin": 13478521
		// }

		//pregunto a ver si los campos estan vacios
		if (userName.campo === "" || userName.campo === null || userName.campo === "0" || userName.campo === 0) {
			changeUserName({ ...userName, valido: false });
			return false;
		}

		if (typeUser.campo === "" || typeUser.campo === null || typeUser.campo === "0" || typeUser.campo === 0) {
			changeTypeUser({ ...typeUser, valido: false });
			return false;
		}

		if (theEmail.campo === "" || theEmail.campo === null || theEmail.campo === "0" || theEmail.campo === 0) {
			changeTheEmail({ ...theEmail, valido: false });
			return false;
		}

		if (thePhone.campo === "" || thePhone.campo === null || thePhone.campo === "0" || thePhone.campo === 0) {
			changeThePhone({ ...thePhone, valido: true });
		}

		if (userPassword.campo === "" || userPassword.campo === null || userPassword.campo === "0" || userPassword.campo === 0) {
			changeUserPassword({ ...userPassword, valido: false });
			return false;
		}

		if (teacherId.campo === "" || teacherId.campo === null || teacherId.campo === "0" || teacherId.campo === 0) {
			changeTeacherId({ ...teacherId, valido: false });
			return false;
		}

		//Pregunto sin los campos contienen la misma clave
		if (userPassword.campo !== repeatUserPassword.campo) {

			changeRepeatUserPassword({ ...repeatUserPassword, valido: false });
			return false
		}

		//Pregunto a ver si los campos son iguales a false  
		if (teacherId.valido === false || thePhone.valido === false || theEmail.valido === false || typeUser.valido === false || userPassword.valido === false || userName.valido === false) {
			return false;
		}


		//hago la consulta
		const data = await createUser({
			"username": userName.campo,
			"type": typeUser.campo,
			"correo": theEmail.campo,
			"telefono": thePhone.campo,
			"password": userPassword.campo,
			"pin": teacherId.campo
		})

		//recargo los campos
		if (data === true) {
			showUser();
			cleanUp();
		}

	}

	// Guardar usuraio editado
	const addEditedUser = async () => {

		const theStatus = userStatus.campo === "1" ? true : false;

		//pregunto a ver si los campos estan vacios
		if (userName.campo === "" || userName.campo === null || userName.campo === "0" || userName.campo === 0) {
			changeUserName({ ...userName, valido: false });
			return false;
		}
		if (typeUser.campo === "" || typeUser.campo === null || typeUser.campo === "0" || typeUser.campo === 0) {
			changeTypeUser({ ...typeUser, valido: false });
			return false;
		}

		if (theEmail.campo === "" || theEmail.campo === null || theEmail.campo === "0" || theEmail.campo === 0) {
			changeTheEmail({ ...theEmail, valido: false });
			return false;
		}

		if (thePhone.campo === "" || thePhone.campo === null || thePhone.campo === "0" || thePhone.campo === 0) {
			changeThePhone({ ...thePhone, valido: true });
		}

		if (userStatus.campo === "" || userStatus.campo === null || userStatus.campo === "0" || userStatus.campo === 0) {
			changeUserStatus({ ...userStatus, valido: false });
			return false;
		}

		//Pregunto sin los campos contienen distintas claves
		if (userPassword.campo !== repeatUserPassword.campo) {

			changeRepeatUserPassword({ ...repeatUserPassword, valido: false });
			return false
		}

		//Pregunto sin los campos contienen la mismas claves
		if (userPassword.campo === repeatUserPassword.campo) {

			changeRepeatUserPassword({ ...repeatUserPassword, valido: true });
			changeUserPassword({ ...userPassword, valido: true });
		}

		//Pregunto a ver si los campos son iguales a false
		if (userStatus.valido === false || thePhone.valido === false || theEmail.valido === false || typeUser.valido === false || userPassword.valido === false || userName.valido === false) {
			return false;
		}


		if (!!editUser.campo) {

			const data = await editTheUser({

				"username": userName.campo,
				"type": typeUser.campo,
				"correo": theEmail.campo,
				"telefono": thePhone.campo,
				"status": theStatus,
				"password": userPassword.campo,
				"id": editUser.campo

			})

			if (data === true) {
				showUser();
				cleanUp();
			}

		} else {
			cleanUp();
		}

	}

	const dataTitle = [{ "title": "Usuario" }, { "title": "tipo" }, { "title": "Cedula" }, { "title": "Nombre" }, { "title": "Apellido" }, { "title": "Correo" }, { "title": "Telefono" }, { "title": "fecha" }, { "title": "Estado" }];

	const expresiones = {
		username: /^[a-zA-Z0-9_-]{6,16}$/, // Letras, numeros, guion y guion_bajo
		password: /^.{8,20}$/, // 8 a 12 digitos.
		id: /^[0-9]{8,8}$/, // numeros
		email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
		phone: /^[0-9]{11,11}$/, // numeros
	}

	return (

		<Row className="ps-5">

			<Col xl="5" lg="5" md="6" sm="8" className="mt-2" >

				<div className="shadow rounded secondary_b px-5 pb-5 pt-4 mb-5">

					<h3 className="mb-4">
						{editUser.valido === false ? "Registar usuario CEPSC" : "Editar usuario CEPSC"}
					</h3>

					<Form>

						<Form.Group className="mb-3" controlId="formEmail">

							<Row className="">

								<Col>

									<ComponentInput
										textLabel="Nombre de usuario"
										name="usuario"
										bootStrap="form-control"
										type="text"
										estado={userName}
										cambiarEstado={changeUserName}
										expresionRegular={expresiones.username}
									/>

								</Col>

								<Col>

									<ComponentSelect
										textLabel="Tipo"
										name="tipo"
										title="tipo"
										style="inputSelect"
										estado={typeUser}
										cambiarEstado={changeTypeUser}
										option={userType}
									/>

								</Col>

							</Row>


						</Form.Group>

						{/* ----------------------------------- */}

						<Form.Group className="mb-2" controlId="formPassword">

							<Row className="">

								<Col>

									<ComponentInput
										textLabel="Correo"
										name="email"
										bootStrap="form-control"
										type="text"
										estado={theEmail}
										cambiarEstado={changeTheEmail}
										expresionRegular={expresiones.email}
									/>

								</Col>

								<Col>

									<ComponentInput
										textLabel="Telefono"
										name="phone"
										bootStrap="form-control"
										type="text"
										estado={thePhone}
										cambiarEstado={changeThePhone}
										expresionRegular={expresiones.phone}
									/>

								</Col>

							</Row>

						</Form.Group>

						{/* ----------------------------------- */}

						{theCheckbox === true ?

							<Form.Group className="mb-2" controlId="formPassword">

								<Row className="">

									<Col>

										<ComponentInput
											textLabel="Contraseña"
											name="password00"
											bootStrap="form-control"
											type="password"
											estado={userPassword}
											cambiarEstado={changeUserPassword}
											expresionRegular={expresiones.password}
										/>

									</Col>

									<Col>

										<ComponentInput
											textLabel="Repetir contraseña"
											name="password01"
											bootStrap="form-control"
											type="password"
											estado={repeatUserPassword}
											cambiarEstado={changeRepeatUserPassword}
											expresionRegular={expresiones.password}
											funcion={validateRepeatedPassword}
										/>

									</Col>

								</Row>

							</Form.Group> : null}

						<Form.Group className="mb-2" controlId="formPassword">



							<Row className="">

								{editUser.valido === false ?
									<Col>

										<ComponentInput
											textLabel="Cedula del docente"
											name="cedula"
											bootStrap="form-control"
											type="text"
											estado={teacherId}
											cambiarEstado={changeTeacherId}
											expresionRegular={expresiones.id}
										/>

									</Col>
									:
									<Col>

										<ComponentSelect
											textLabel="Estado"
											name="estado"
											title="estado"
											style="inputSelect"
											estado={userStatus}
											cambiarEstado={changeUserStatus}
											option={[{ id: 1, option: "Activo" }, { id: 2, option: "Inactivo" }]}
										/>

									</Col>

								}

								{editUser.valido === false ?

									<Col></Col>

									:

									<Col className="pt-4">
										<div>
											<label className="form-check-label" for="checkbox00">
												Modificar contraseña
											</label>
										</div>

										<div>
											<input className="form-check-input" id="checkbox00" type="checkbox" onClick={editPassword} />
										</div>

									</Col>
								}

							</Row>

						</Form.Group>


						<div className="d-flex mt-4">
							<div className="d-grid col-5 ms-1">

								{editUser.valido === false ?
									<Button variant="none" className="tertiary_b2 button_2" onClick={createNewUser} >
										Agregar
									</Button>
									:
									<Button variant="none" className="tertiary_b2 button_2" onClick={addEditedUser} >
										Editar
									</Button>
								}

							</div>
							<div className="d-grid col-5 ms-3">

								<Button variant="none" className="tertiary_b button_1" onClick={cleanUp} >
									{editUser.valido === false ? "Limpiar" : "Cancelar"}
								</Button>

							</div>
						</div>
					</Form>

				</div>

			</Col>

			<Col xl="7" lg="6" md="6" sm="8" className="mt-2" >

				<div className="shadow rounded secondary_b px-5 pb-5 pt-4 mb-5">

					<h3 className="mb-4">
						Usuarios CEPSC
					</h3>

					<DataTable dataTitle={dataTitle} dataBody={adjustUserData} functionEdit={functionToEdit} />

				</div>

			</Col>




		</Row>
	);

}

export { CreateUserOperator };
