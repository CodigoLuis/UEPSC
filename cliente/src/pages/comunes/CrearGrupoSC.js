import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import groupSCContext from "../../contexts/groupSC/groupSCContext";

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import { ComponentSelect } from '../../components/atoms/ComponentSelect';
import { ComponentInput } from '../../components/atoms/ComponentInput';

import { baseDeRol } from "./roles";

const CrearGrupoSC = ({ rol = "admin" }) => {

    const base = baseDeRol(rol, "sc");

    const MySwal = withReactContent(Swal);
    const navigate = useNavigate();

    const GroupSCContext = useContext(groupSCContext);
    const { createGroupSC, aGroupSCWithoutAProject, editGroupSC, searchPeriodsSC, allPeriodsSC, editPeriodsSC } = GroupSCContext;

    const [editData, changeEditData] = useState({ campo: aGroupSCWithoutAProject, valido: true });

    // numero de integrantes
    const [selectGroup, changeSelectGroup] = useState({ campo: !!editData.campo && editData.campo.estudiantes.length >= 1 ? editData.campo.estudiantes.length : null, valido: null });
    const [selectPeriodo, changeSelectPeriodo] = useState({ campo: !!editData.campo && editData.campo.id_periodo ? editData.campo.id_periodo : null, valido: null });

    const theOption = [
        { "id": 1, "option": "1 integrante" },
        { "id": 2, "option": "2 integrantes" },
        { "id": 3, "option": "3 integrantes" },
        { "id": 4, "option": "4 integrantes" },
        { "id": 5, "option": "5 integrantes" }
    ]

    // Primer integrante
    const [inputIdentificationCard1, changeInputIdentificationCard1] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[0] && !!editData.campo.estudiantes[0].cedula ? editData.campo.estudiantes[0].cedula : null, valido: null });
    const [inputEmail1, changeInputEmail1] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[0] && !!editData.campo.estudiantes[0].correo ? editData.campo.estudiantes[0].correo : null, valido: null });
    const [inputPhone1, changeInputPhone1] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[0] && !!editData.campo.estudiantes[0].telefono ? editData.campo.estudiantes[0].telefono : null, valido: null });

    // Segundo integrante
    const [inputIdentificationCard2, changeInputIdentificationCard2] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[1] && !!editData.campo.estudiantes[1].cedula ? editData.campo.estudiantes[1].cedula : null, valido: null });
    const [inputEmail2, changeInputEmail2] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[1] && !!editData.campo.estudiantes[1].correo ? editData.campo.estudiantes[1].correo : null, valido: null });
    const [inputPhone2, changeInputPhone2] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[1] && !!editData.campo.estudiantes[1].telefono ? editData.campo.estudiantes[1].telefono : null, valido: null });

    // Tercer integrante
    const [inputIdentificationCard3, changeInputIdentificationCard3] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[2] && !!editData.campo.estudiantes[2].cedula ? editData.campo.estudiantes[2].cedula : null, valido: null });
    const [inputEmail3, changeInputEmail3] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[2] && !!editData.campo.estudiantes[2].correo ? editData.campo.estudiantes[2].correo : null, valido: null });
    const [inputPhone3, changeInputPhone3] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[2] && !!editData.campo.estudiantes[2].telefono ? editData.campo.estudiantes[2].telefono : null, valido: null });

    // Cuarto integrante
    const [inputIdentificationCard4, changeInputIdentificationCard4] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[3] && !!editData.campo.estudiantes[3].cedula ? editData.campo.estudiantes[3].cedula : null, valido: null });
    const [inputEmail4, changeInputEmail4] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[3] && !!editData.campo.estudiantes[3].correo ? editData.campo.estudiantes[3].correo : null, valido: null });
    const [inputPhone4, changeInputPhone4] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[3] && !!editData.campo.estudiantes[3].telefono ? editData.campo.estudiantes[3].telefono : null, valido: null });

    // Quinto integrante
    const [inputIdentificationCard5, changeInputIdentificationCard5] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[4] && !!editData.campo.estudiantes[4].cedula ? editData.campo.estudiantes[4].cedula : null, valido: null });
    const [inputEmail5, changeInputEmail5] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[4] && !!editData.campo.estudiantes[4].correo ? editData.campo.estudiantes[4].correo : null, valido: null });
    const [inputPhone5, changeInputPhone5] = useState({ campo: !!editData.campo && !!editData.campo.estudiantes[4] && !!editData.campo.estudiantes[4].telefono ? editData.campo.estudiantes[4].telefono : null, valido: null });

    useEffect(() => {

        searchPeriodsSC();

        if (!!editData.campo) {

            if (editData.valido === true) {

                changeEditData({ ...editData, valido: false });

                functionLoadDataToEdit();

            }
        }

    }, []);

    // cargo los datos para editar
    const functionLoadDataToEdit = async () => {

        changeSelectGroup({ campo: editData.campo.estudiantes.length, valido: null })


    };

    const editOption = (e) => {
        // console.log(e.target.id)

        let accion = false;
        let objecto = false;

        if (e.target.id === "101PeriodoAdd" || e.target.id === "101PeriodoEdit") {

            objecto = "Periodo";

            if (e.target.id === "101PeriodoAdd") {

                accion = "Agregar una nueva opcion a";

                MySwal.fire({
                    title: `${accion} ${objecto}`,
                    confirmButtonColor: '#0138D0',
                    cancelButtonColor: '#A5060A',
                    text: 'La opcion se agregara temporalmente hasta que cree el grupo',
                    input: 'text',
                    inputAttributes: {
                        autocapitalize: 'off'
                    },
                    showCancelButton: true,
                    confirmButtonText: 'Agregar',
                    showLoaderOnConfirm: true,
                    preConfirm: async (data) => {

                        allPeriodsSC.push({ "id": data, "option": data })
                    }

                })

            } else {

                accion = "Editar una opcion de";

                for (const iterator of allPeriodsSC) {

                    if (selectPeriodo.campo === iterator.id) {

                        MySwal.fire({
                            title: `${accion} ${objecto}`,
                            confirmButtonColor: '#0138D0',
                            cancelButtonColor: '#A5060A',
                            input: 'text',
                            inputAttributes: {
                                autocapitalize: 'off'
                            },
                            inputValue: iterator.option,
                            showCancelButton: true,
                            confirmButtonText: 'Agregar',
                            showLoaderOnConfirm: true,
                            preConfirm: async (data) => {

                                if (iterator.id == iterator.option) {

                                    iterator.id = data;
                                    iterator.option = data;

                                } else {

                                    await editPeriodsSC({ "id": selectPeriodo.campo, "nombre": data });
                                    await searchPeriodsSC();

                                }
                            }

                        })

                    }

                }

            }

        }

    }


    const onSubmit = async () => {

        // console.log("En enviar")

        if (selectPeriodo.campo == 0 || selectPeriodo.campo === null || selectPeriodo.campo === "") {

            changeSelectPeriodo({ ...selectPeriodo, valido: false });
            return false;
        }

        // Primer integrante
        if (inputIdentificationCard1.campo === 0 || inputIdentificationCard1.campo === null || inputIdentificationCard1.campo === "") {

            changeInputIdentificationCard1({ ...inputIdentificationCard1, valido: false });
            return false;
        }

        if (inputEmail1.campo === 0 || inputEmail1.campo === null || inputEmail1.campo === "") {

            changeInputEmail1({ ...inputEmail1, valido: false });
            return false;
        }

        if (inputPhone1.campo === 0 || inputPhone1.campo === null || inputPhone1.campo === "") {

            changeInputPhone1({ ...inputPhone1, valido: true });
            // return false;
        }

        if (selectGroup.campo >= 2) {
            // Segundo integrante
            if (inputIdentificationCard2.campo === 0 || inputIdentificationCard2.campo === null || inputIdentificationCard2.campo === "") {

                changeInputIdentificationCard2({ ...inputIdentificationCard2, valido: false });
                return false;
            }
            if (inputEmail2.campo === 0 || inputEmail2.campo === null || inputEmail2.campo === "") {

                changeInputEmail2({ ...inputEmail2, valido: false });
                return false;
            }
            if (inputPhone2.campo === 0 || inputPhone2.campo === null || inputPhone2.campo === "") {

                changeInputPhone2({ ...inputPhone2, valido: true });
                // return false;
            }
        }


        if (selectGroup.campo >= 3) {
            // Tercer integrante
            if (inputIdentificationCard3.campo === 0 || inputIdentificationCard3.campo === null || inputIdentificationCard3.campo === "") {

                changeInputIdentificationCard3({ ...inputIdentificationCard3, valido: false });
                return false;
            }
            if (inputEmail3.campo === 0 || inputEmail3.campo === null || inputEmail3.campo === "") {

                changeInputEmail3({ ...inputEmail3, valido: false });
                return false;
            }
            if (inputPhone3.campo === 0 || inputPhone3.campo === null || inputPhone3.campo === "") {

                changeInputPhone3({ ...inputPhone3, valido: true });
                // return false;
            }
        }


        if (selectGroup.campo >= 4) {
            // Cuarto integrante
            if (inputIdentificationCard4.campo === 0 || inputIdentificationCard4.campo === null || inputIdentificationCard4.campo === "") {

                changeInputIdentificationCard4({ ...inputIdentificationCard4, valido: false });
                return false;
            }
            if (inputEmail4.campo === 0 || inputEmail4.campo === null || inputEmail4.campo === "") {

                changeInputEmail4({ ...inputEmail4, valido: false });
                return false;
            }
            if (inputPhone4.campo === 0 || inputPhone4.campo === null || inputPhone4.campo === "") {

                changeInputPhone4({ ...inputPhone4, valido: true });
                // return false;
            }
        }

        if (selectGroup.campo >= 5) {
            // Quinto integrante
            if (inputIdentificationCard5.campo === 0 || inputIdentificationCard5.campo === null || inputIdentificationCard5.campo === "") {

                changeInputIdentificationCard5({ ...inputIdentificationCard5, valido: false });
                return false;
            }
            if (inputEmail5.campo === 0 || inputEmail5.campo === null || inputEmail5.campo === "") {

                changeInputEmail5({ ...inputEmail5, valido: false });
                return false;
            }
            if (inputPhone5.campo === 0 || inputPhone5.campo === null || inputPhone5.campo === "") {

                changeInputPhone5({ ...inputPhone5, valido: true });
                // return false;
            }

        }

        if (selectPeriodo.valido === false || inputIdentificationCard1.valido === false || inputEmail1.valido === false || inputPhone1.valido === false) {
            return false;
        }

        if (selectGroup.campo >= 2) {

            if (inputIdentificationCard2.valido === false || inputEmail2.valido === false || inputPhone2.valido === false) {
                return false;
            }

        }

        if (selectGroup.campo >= 3) {
            if (inputIdentificationCard3.valido === false || inputEmail3.valido === false || inputPhone3.valido === false) {
                return false;
            }
        }

        if (selectGroup.campo >= 4) {
            if (inputIdentificationCard4.valido === false || inputEmail4.valido === false || inputPhone4.valido === false) {
                return false;
            }
        }

        if (selectGroup.campo >= 5) {
            if (inputIdentificationCard5.valido === false || inputEmail5.valido === false || inputPhone5.valido === false) {
                return false;
            }
        }

        // Los datos a guardar
        const data = {
            students: [
                { "cedula": inputIdentificationCard1.campo === "" ? null : inputIdentificationCard1.campo, "correo": inputEmail1.campo, "telefono": inputPhone1.campo === "" ? null : inputPhone1.campo }
            ]
        }

        if (selectGroup.campo >= 2) {

            data.students.push({ "cedula": inputIdentificationCard2.campo === "" ? null : inputIdentificationCard2.campo, "correo": inputEmail2.campo, "telefono": inputPhone2.campo === "" ? null : inputPhone2.campo })
        }

        if (selectGroup.campo >= 3) {

            data.students.push({ "cedula": inputIdentificationCard3.campo === "" ? null : inputIdentificationCard3.campo, "correo": inputEmail3.campo, "telefono": inputPhone3.campo === "" ? null : inputPhone3.campo })
        }

        if (selectGroup.campo >= 4) {

            data.students.push({ "cedula": inputIdentificationCard4.campo === "" ? null : inputIdentificationCard4.campo, "correo": inputEmail4.campo, "telefono": inputPhone4.campo === "" ? null : inputPhone4.campo })
        }

        if (selectGroup.campo >= 5) {

            data.students.push({ "cedula": inputIdentificationCard5.campo === "" ? null : inputIdentificationCard5.campo, "correo": inputEmail5.campo, "telefono": inputPhone5.campo === "" ? null : inputPhone5.campo })
        }

        MySwal.fire({
            title: 'Cargando Datos',
            confirmButtonColor: '#0138D0',
            cancelButtonColor: '#A5060A',
            allowOutsideClick: false,
            // showDenyButton: true,
            // denyButtonText: `Regresar`,
            showConfirmButton: false,
            didOpen: () => {
                MySwal.showLoading();
            }

        })

        for (const iterator of allPeriodsSC) {

            if (selectPeriodo.campo === iterator.id) {

                if (iterator.id == iterator.option) {

                    data.periodo = { "id": null, "nombre": selectPeriodo.campo }
                } else {

                    data.periodo = { "id": selectPeriodo.campo, "nombre": iterator.option }
                }
            }

        }

        if (!!editData.campo) {

            const dataEdit = {
                "id": editData.campo.id,
                "periodo": data.periodo,
                "addStudents": [],
                "deleteStudents": [],
                "editStudents": []
            }

            const ed = () => {


                // selecionar los estudiantes a editar
                for (const iterator of data.students) {

                    if (iterator.cedula != null || iterator.cedula != "") {


                        for (const iterator2 of editData.campo.estudiantes) {

                            if (iterator.cedula === iterator2.cedula) {

                                dataEdit.editStudents.push(iterator)
                            }

                        }

                    }

                }

                // agregar estudiante
                for (const iterator of data.students) {

                    if (iterator.cedula != null || iterator.cedula != "") {

                        let brand = true;

                        for (const iterator2 of editData.campo.estudiantes) {

                            if (iterator.cedula === iterator2.cedula) {

                                brand = false;
                            }

                        }

                        if (brand === true) {
                            dataEdit.addStudents.push(iterator)
                        }

                    }

                }

                // eliminar estudiante
                for (const iterator of editData.campo.estudiantes) {

                    let brand = true;
                    // let theEstudiante = { length: 0, brand: true};

                    for (const iterator2 of data.students) {

                        if (iterator2.cedula != null || iterator2.cedula != "") {

                            if (iterator.cedula === iterator2.cedula) {

                                brand = false;
                            }

                        }

                    }

                    if (brand === true) {
                        dataEdit.deleteStudents.push(iterator)
                    }

                }


                return true;
            }

            if (ed() === true) {
                console.log(dataEdit);

                const r = await editGroupSC(dataEdit);

                if (r === true) {

                    navigate(`${base}/groups`);
                }

            }


        } else {

            const r = await createGroupSC(data);

            if (r === true) {
                navigate(`${base}/groups`);
            }

        }

    }

    const expresiones = {
        id: /^[0-9]{8,8}$/, // Cedula solo numeros
        email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
        phone: /^[0-9]{11,11}$/, // numeros
    }

    return (

        <Col className="">
            <Row>
                <Col className='shadow py-4 px-5 secondary_b'>
                    {/* titulo */}
                    <Row>
                        <h2>{!!editData.campo ? "Editar grupo" : "Crear un grupo"}</h2>
                    </Row>

                    <Row className='ps-3 py-3'>

                        <Col className=''>
                            <Row className="pb-3">
                                <Col>
                                    <h5>Integrantes del grupo de servicio comunitario</h5>
                                </Col>
                            </Row>

                            <Row className="pb-3">
                                <Col className="col-3">
                                    <ComponentSelect
                                        textLabel="Numero de integrantes"
                                        name="lengthNum"
                                        title={!!editData.campo ? `Editar grupo de ${editData.campo.estudiantes.length}` : "1"}
                                        style="inputSelect"
                                        option={theOption}
                                        estado={selectGroup}
                                        cambiarEstado={changeSelectGroup}
                                    />
                                </Col>

                                <Col className="flex-row position-relative col-3">

                                    <ComponentSelect
                                        textLabel="Periodos"
                                        name="periodo"
                                        title="periodo"
                                        style="inputSelect"
                                        option={allPeriodsSC}
                                        estado={selectPeriodo}
                                        cambiarEstado={changeSelectPeriodo}

                                    />
                                    <div className="position-relative">
                                        <div className="position-absolute p-0" style={{ bottom: "20px", right: "-20px" }}>
                                            <img
                                                id="101PeriodoAdd"
                                                title='Agregar una opcion'
                                                src="/boton-agregarSelect2.png"
                                                alt="icon"
                                                onClick={editOption}
                                            />
                                        </div>
                                        <div className="position-absolute" style={{ bottom: "0px", right: "-20px" }}>
                                            <img
                                                id="101PeriodoEdit"
                                                title='Editar la opcion'
                                                src="/editarSelect2.png"
                                                alt="icon"
                                                onClick={editOption}
                                            />
                                        </div>
                                    </div>

                                </Col>

                            </Row>

                            <Row className='ps-4'>
                                <h5>Primer integrante</h5>

                                <Col>
                                    <ComponentInput
                                        textLabel="Cedula"
                                        name="identificationCard1"
                                        style="input"
                                        bootStrap="form-control"
                                        estado={inputIdentificationCard1}
                                        cambiarEstado={changeInputIdentificationCard1}
                                        expresionRegular={expresiones.id}
                                    />
                                </Col>

                                <Col>
                                    <ComponentInput
                                        textLabel="Correo"
                                        name="email1"
                                        style="input"
                                        bootStrap="form-control"
                                        estado={inputEmail1}
                                        cambiarEstado={changeInputEmail1}
                                        expresionRegular={expresiones.email}
                                    />
                                </Col>

                                <Col>
                                    <ComponentInput
                                        textLabel="Telefono"
                                        name="phone1"
                                        style="input"
                                        bootStrap="form-control"
                                        estado={inputPhone1}
                                        cambiarEstado={changeInputPhone1}
                                        expresionRegular={expresiones.phone}
                                    />
                                </Col>

                            </Row>

                            {selectGroup.campo >= 2 ? (
                                <Row className='ps-4 pt-2'>
                                    <h5>Segundo integrante</h5>

                                    <Col>
                                        <ComponentInput
                                            textLabel="Cedula"
                                            name="identificationCard2"
                                            style="input"
                                            bootStrap="form-control"
                                            estado={inputIdentificationCard2}
                                            cambiarEstado={changeInputIdentificationCard2}
                                            expresionRegular={expresiones.id}
                                        />
                                    </Col>

                                    <Col>
                                        <ComponentInput
                                            textLabel="Correo"
                                            name="email2"
                                            style="input"
                                            bootStrap="form-control"
                                            estado={inputEmail2}
                                            cambiarEstado={changeInputEmail2}
                                            expresionRegular={expresiones.email}
                                        />
                                    </Col>

                                    <Col>
                                        <ComponentInput
                                            textLabel="Telefono"
                                            name="phone2"
                                            style="input"
                                            bootStrap="form-control"
                                            estado={inputPhone2}
                                            cambiarEstado={changeInputPhone2}
                                            expresionRegular={expresiones.phone}
                                        />
                                    </Col>

                                </Row>
                            ) : null}

                            {selectGroup.campo >= 3 ? (
                                <Row className='ps-4 pt-2'>
                                    <h5>Tercer integrante</h5>

                                    <Col>
                                        <ComponentInput
                                            textLabel="Cedula"
                                            name="identificationCard3"
                                            style="input"
                                            bootStrap="form-control"
                                            estado={inputIdentificationCard3}
                                            cambiarEstado={changeInputIdentificationCard3}
                                            expresionRegular={expresiones.id}
                                        />
                                    </Col>

                                    <Col>
                                        <ComponentInput
                                            textLabel="Correo"
                                            name="email3"
                                            style="input"
                                            bootStrap="form-control"
                                            estado={inputEmail3}
                                            cambiarEstado={changeInputEmail3}
                                            expresionRegular={expresiones.email}
                                        />
                                    </Col>

                                    <Col>
                                        <ComponentInput
                                            textLabel="Telefono"
                                            name="phone3"
                                            style="input"
                                            bootStrap="form-control"
                                            estado={inputPhone3}
                                            cambiarEstado={changeInputPhone3}
                                            expresionRegular={expresiones.phone}
                                        />
                                    </Col>

                                </Row>
                            ) : null}

                            {selectGroup.campo >= 4 ? (
                                <Row className='ps-4 pt-2'>
                                    <h5>Cuarto integrante</h5>

                                    <Col>
                                        <ComponentInput
                                            textLabel="Cedula"
                                            name="identificationCard4"
                                            style="input"
                                            bootStrap="form-control"
                                            estado={inputIdentificationCard4}
                                            cambiarEstado={changeInputIdentificationCard4}
                                            expresionRegular={expresiones.id}
                                        />
                                    </Col>

                                    <Col>
                                        <ComponentInput
                                            textLabel="Correo"
                                            name="email4"
                                            style="input"
                                            bootStrap="form-control"
                                            estado={inputEmail4}
                                            cambiarEstado={changeInputEmail4}
                                            expresionRegular={expresiones.email}
                                        />
                                    </Col>

                                    <Col>
                                        <ComponentInput
                                            textLabel="Telefono"
                                            name="phone4"
                                            style="input"
                                            bootStrap="form-control"
                                            estado={inputPhone4}
                                            cambiarEstado={changeInputPhone4}
                                            expresionRegular={expresiones.phone}
                                        />
                                    </Col>

                                </Row>
                            ) : null}

                            {selectGroup.campo >= 5 ? (
                                <Row className='ps-4 pt-2'>
                                    <h5>Quinto integrante</h5>

                                    <Col>
                                        <ComponentInput
                                            textLabel="Cedula"
                                            name="identificationCard5"
                                            style="input"
                                            bootStrap="form-control"
                                            estado={inputIdentificationCard5}
                                            cambiarEstado={changeInputIdentificationCard5}
                                            expresionRegular={expresiones.id}
                                        />
                                    </Col>

                                    <Col>
                                        <ComponentInput
                                            textLabel="Correo"
                                            name="email5"
                                            style="input"
                                            bootStrap="form-control"
                                            estado={inputEmail5}
                                            cambiarEstado={changeInputEmail5}
                                            expresionRegular={expresiones.email}
                                        />
                                    </Col>

                                    <Col>
                                        <ComponentInput
                                            textLabel="Telefono"
                                            name="phone5"
                                            style="input"
                                            bootStrap="form-control"
                                            estado={inputPhone5}
                                            cambiarEstado={changeInputPhone5}
                                            expresionRegular={expresiones.phone}
                                        />
                                    </Col>

                                </Row>
                            ) : null}
                            <Row className='p-3 pt-5'>
                                <Col></Col>
                                <Col></Col>
                                <Col className='d-grid'>
                                    <Button variant="none" className="tertiary_b button_1" onClick={onSubmit} >{!!editData.campo ? "Editar grupo" : "Crear grupo"}</Button>
                                </Col>
                            </Row>

                        </Col>

                    </Row>
                </Col>
            </Row>

        </Col>

    );

}

export { CrearGrupoSC };
