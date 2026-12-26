import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import { ComponentSelect } from '../../components/atoms/ComponentSelect';
import { ComponentInput } from '../../components/atoms/ComponentInput';
// import { ComponentFile } from '../../components/atoms/ComponentFile';
import { ComponentFile2 } from '../../components/atoms/ComponentFile2';
import { ComponentTextarea } from '../../components/atoms/ComponentTextarea';
import { DataTable } from '../../components/organisms/DataTable';
import projectDefendingContext from "../../contexts/projectDefendingST/projectDefendingContext";

import { baseDeRol } from "./roles";
import { SinDatos } from "./SinDatos";

const DefenderST = ({ rol = "admin" }) => {

    const base = baseDeRol(rol, "st");

    const MySwal = withReactContent(Swal);
    const navigate = useNavigate();

    const ProjectDefendingContext = useContext(projectDefendingContext);
    const { dataProjectToDefend, saveADefenseFile, saveADefenseData } = ProjectDefendingContext;

    // console.log(dataProjectToDefend)
    const [selectJurado, changeSelectJurado] = useState({ campo: null, valido: null });
    const theOptionJurado = [
        { "id": 1, "option": "1 jurado" },
        { "id": 2, "option": "2 jurado" },
        { "id": 3, "option": "3 jurado" },
        { "id": 4, "option": "4 jurado" },
        { "id": 5, "option": "5 jurado" },
        { "id": 6, "option": "6 jurado" },
    ]

    const [selectModalidadDefensa, changeSelectModalidadDefensa] = useState({ campo: null, valido: null });
    // Si se recarga la página no hay proyecto seleccionado: se evita leer datos nulos.
    const [textareaTituloProyecto, changeTextareaTituloProyecto] = useState({ campo: dataProjectToDefend?.data?.dataProyecto?.titulo, valido: null });
    const [inputFechaDefensa, changeInputFechaDefensa] = useState({ campo: null, valido: null });
    const [inputLugarDefensa, changeInputLugarDefensa] = useState({ campo: null, valido: null });
    const [textareaObservaciones, changeTextareaObservaciones] = useState({ campo: null, valido: null });
    const [inputVeredictoNumero, changeInputVeredictoNumero] = useState({ campo: null, valido: null });
    const [inputBeneficiarios, changeInputBeneficiarios] = useState({ campo: null, valido: null });

    // opciones de veredicto
    const [selectVeredicto1, changeSelectVeredicto1] = useState({ campo: null, valido: null });
    const [selectVeredicto2, changeSelectVeredicto2] = useState({ campo: null, valido: null });
    const [selectVeredicto3, changeSelectVeredicto3] = useState({ campo: null, valido: null });
    // const [selectVeredicto4, changeSelectVeredicto4] = useState({ campo: null, valido: null });
    const [theVeredicto, changeTheVeredicto] = useState([]); // aqui guardo el veredicto de aporbado o reprobado de los estudiantes

    const optiontModalidadDefensa = [
        { "id": "PRESENCIAL", "option": "PRESENCIAL" },
        { "id": "DISTANCIA", "option": "DISTANCIA" }
    ];

    const optionVeredicto = [
        { "id": "APROBADO", "option": "APROBADO" },
        { "id": "REPROBADO", "option": "REPROBADO" }
    ];

    // jurado
    const [inputName1, changeInputName1] = useState({ campo: null, valido: null });
    const [inputSurname1, changeInputSurname1] = useState({ campo: null, valido: null });
    const [inputIdentificationCard1, changeInputIdentificationCard1] = useState({ campo: null, valido: null });
    const [inputEmail1, changeInputEmail1] = useState({ campo: null, valido: null });
    const [inputPhone1, changeInputPhone1] = useState({ campo: null, valido: null });

    const [inputName2, changeInputName2] = useState({ campo: null, valido: null });
    const [inputSurname2, changeInputSurname2] = useState({ campo: null, valido: null });
    const [inputIdentificationCard2, changeInputIdentificationCard2] = useState({ campo: null, valido: null });
    const [inputEmail2, changeInputEmail2] = useState({ campo: null, valido: null });
    const [inputPhone2, changeInputPhone2] = useState({ campo: null, valido: null });

    const [inputName3, changeInputName3] = useState({ campo: null, valido: null });
    const [inputSurname3, changeInputSurname3] = useState({ campo: null, valido: null });
    const [inputIdentificationCard3, changeInputIdentificationCard3] = useState({ campo: null, valido: null });
    const [inputEmail3, changeInputEmail3] = useState({ campo: null, valido: null });
    const [inputPhone3, changeInputPhone3] = useState({ campo: null, valido: null });

    const [inputName4, changeInputName4] = useState({ campo: null, valido: null });
    const [inputSurname4, changeInputSurname4] = useState({ campo: null, valido: null });
    const [inputIdentificationCard4, changeInputIdentificationCard4] = useState({ campo: null, valido: null });
    const [inputEmail4, changeInputEmail4] = useState({ campo: null, valido: null });
    const [inputPhone4, changeInputPhone4] = useState({ campo: null, valido: null });

    const [inputName5, changeInputName5] = useState({ campo: null, valido: null });
    const [inputSurname5, changeInputSurname5] = useState({ campo: null, valido: null });
    const [inputIdentificationCard5, changeInputIdentificationCard5] = useState({ campo: null, valido: null });
    const [inputEmail5, changeInputEmail5] = useState({ campo: null, valido: null });
    const [inputPhone5, changeInputPhone5] = useState({ campo: null, valido: null });

    const [inputName6, changeInputName6] = useState({ campo: null, valido: null });
    const [inputSurname6, changeInputSurname6] = useState({ campo: null, valido: null });
    const [inputIdentificationCard6, changeInputIdentificationCard6] = useState({ campo: null, valido: null });
    const [inputEmail6, changeInputEmail6] = useState({ campo: null, valido: null });
    const [inputPhone6, changeInputPhone6] = useState({ campo: null, valido: null });

    // input type file 
    const [observations, changeObservations] = useState({ campo: [], valido: null });
    const [projectDocumentation, changeProjectDocumentation] = useState({ campo: [], valido: null });
    const [projectResult, changeProjectResult] = useState({ campo: [], valido: null });
    const [openingAct, changeOpeningAct] = useState({ campo: [], valido: null });
    const [verdict, changeVerdict] = useState({ campo: [], valido: null });

    const dataTitle = [{ "title": "Nombre" }, { "title": "Apellido" }, { "title": "Cedula" }];

    const dataBody = [
        {
            "state": "add",
            "id": 1,
            "data": [

                {
                    "data": "1"
                },
                {

                    "data": ""
                },
                {

                    "data": ""
                },
                {

                    "data": ""
                },

            ]
        },

        {
            "state": "add",
            "id": 2,
            "data": [

                {
                    "data": "2"
                },
                {

                    "data": ""
                },
                {

                    "data": ""
                },
                {

                    "data": ""
                },

            ]
        },

        {
            "state": "add",
            "id": 3,
            "data": [

                {
                    "data": "3"
                },
                {

                    "data": ""
                },
                {

                    "data": ""
                },
                {

                    "data": ""
                },

            ]
        }

    ];

    const pullVeredicto = (e) => {

        let theVeredictoLength = theVeredicto.length;

        if (e.target.name === "veredicto1") {

            if (theVeredictoLength >= 1) {

                let branck = false;

                for (const iterator of theVeredicto) {

                    if (dataProjectToDefend.data.dataGrupo.estudiantes[0].cedula === iterator.cedula) {

                        iterator.veredicto = e.target.value;

                        branck = true;
                    }

                }

                if (branck === false) {

                    theVeredicto.push({ "id_grupo": dataProjectToDefend.data.dataGrupo.id, "cedula": dataProjectToDefend.data.dataGrupo.estudiantes[0].cedula, "veredicto": e.target.value })
                }

            } else {

                theVeredicto.push({ "id_grupo": dataProjectToDefend.data.dataGrupo.id, "cedula": dataProjectToDefend.data.dataGrupo.estudiantes[0].cedula, "veredicto": e.target.value })

            }

        }

        if (e.target.name === "veredicto2") {

            if (theVeredictoLength >= 1) {

                let branck = false;

                for (const iterator of theVeredicto) {

                    if (dataProjectToDefend.data.dataGrupo.estudiantes[1].cedula === iterator.cedula) {

                        iterator.veredicto = e.target.value;

                        branck = true;
                    }

                }

                if (branck === false) {

                    theVeredicto.push({ "id_grupo": dataProjectToDefend.data.dataGrupo.id, "cedula": dataProjectToDefend.data.dataGrupo.estudiantes[1].cedula, "veredicto": e.target.value })
                }

            } else {

                theVeredicto.push({ "id_grupo": dataProjectToDefend.data.dataGrupo.id, "cedula": dataProjectToDefend.data.dataGrupo.estudiantes[1].cedula, "veredicto": e.target.value })

            }

        }

        if (e.target.name === "veredicto3") {

            if (theVeredictoLength >= 1) {

                let branck = false;

                for (const iterator of theVeredicto) {

                    if (dataProjectToDefend.data.dataGrupo.estudiantes[2].cedula === iterator.cedula) {

                        iterator.veredicto = e.target.value;

                        branck = true;
                    }

                }

                if (branck === false) {

                    theVeredicto.push({ "id_grupo": dataProjectToDefend.data.dataGrupo.id, "cedula": dataProjectToDefend.data.dataGrupo.estudiantes[2].cedula, "veredicto": e.target.value })
                }

            } else {

                theVeredicto.push({ "id_grupo": dataProjectToDefend.data.dataGrupo.id, "cedula": dataProjectToDefend.data.dataGrupo.estudiantes[2].cedula, "veredicto": e.target.value })

            }

        }

    }

    const expresiones = {
        email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
        name: /^[a-zA-ZÀ-ÿ\s]{3,25}$/, // Letras y espacios, pueden llevar acentos.
        surname: /^[a-zA-ZÀ-ÿ\s]{3,30}$/, // Letras y espacios, pueden llevar acentos.
        id: /^[0-9]{8,8}$/, // Cedula solo numeros
        phone: /^[0-9]{11,11}$/, // numeros
        title: /^[a-zA-ZÀ-ÿ0-9 ,.()“”"']{1,500}$/, // numeros
        beneficiarios: /^[0-9]{1,500}$/, // numeros
        observacion: /^[a-zA-ZÀ-ÿ0-9 ,.()“”"']{3,350}$/, // numeros
    }

    const onSubmit = async (e) => {


        // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
        if (selectModalidadDefensa.campo === null || selectModalidadDefensa.campo === "" || selectModalidadDefensa.campo.length <= 0) {
            changeSelectModalidadDefensa({ ...selectModalidadDefensa, valido: false });
            return false;
        }

        if (inputFechaDefensa.campo === null || inputFechaDefensa.campo === "") {
            changeInputFechaDefensa({ ...inputFechaDefensa, valido: false });
            return false;
        } else {
            changeInputFechaDefensa({ ...inputFechaDefensa, valido: true });
        }

        if (inputLugarDefensa.campo === null || inputLugarDefensa.campo === "") {
            changeInputLugarDefensa({ ...inputLugarDefensa, valido: false });
            return false;
        }

        if (inputVeredictoNumero.campo === null || inputVeredictoNumero.campo === "") {
            changeInputVeredictoNumero({ ...inputVeredictoNumero, valido: false });
            return false;
        }

        if (inputBeneficiarios.campo === null || inputBeneficiarios.campo === "" || inputBeneficiarios.campo == 0) {
            changeInputBeneficiarios({ ...inputBeneficiarios, valido: false });
            return false;
        }

        if (inputBeneficiarios.valido === false || selectModalidadDefensa.valido === false || inputFechaDefensa.valido === false || inputLugarDefensa.valido === false || inputVeredictoNumero.valido === false) {
            return false;
        }

        if (!!dataProjectToDefend.data.dataGrupo.estudiantes[0]) {

            if (selectVeredicto1.campo === 0 || selectVeredicto1.campo === null || selectVeredicto1.campo === "") {

                changeSelectVeredicto1({ ...selectVeredicto1, valido: false });
                return false;
            }

        }

        if (!!dataProjectToDefend.data.dataGrupo.estudiantes[1]) {

            if (selectVeredicto2.campo === 0 || selectVeredicto2.campo === null || selectVeredicto2.campo === "") {

                changeSelectVeredicto2({ ...selectVeredicto2, valido: false });
                return false;
            }

        }

        if (!!dataProjectToDefend.data.dataGrupo.estudiantes[2]) {

            if (selectVeredicto3.campo === 0 || selectVeredicto3.campo === null || selectVeredicto3.campo === "") {

                changeSelectVeredicto3({ ...selectVeredicto3, valido: false });
                return false;
            }

        }

        if (selectVeredicto1.valido === false || selectVeredicto2.valido === false || selectVeredicto3.valido === false) {
            return false;
        }



        // Jurado 1 ------------------------------------------------------------------------------------------------------------------------------------------------------
        if (inputName1.campo === null || inputName1.campo === "") {
            changeInputName1({ ...inputName1, valido: false });
            return false;
        }

        if (inputSurname1.campo === null || inputSurname1.campo === "") {
            changeInputSurname1({ ...inputSurname1, valido: false });
            return false;
        }

        if (inputIdentificationCard1.campo === null || inputIdentificationCard1.campo === "") {
            changeInputIdentificationCard1({ ...inputIdentificationCard1, valido: false });
            return false;
        }

        if (inputEmail1.campo === null || inputEmail1.campo === "") {
            changeInputEmail1({ ...inputEmail1, valido: false });
            return false;
        }

        if (inputPhone1.campo === null || inputPhone1.campo === "") {
            changeInputPhone1({ ...inputPhone1, valido: true });
            // return false;
        }


        if (inputName1.valido === false || inputSurname1.valido === false || inputIdentificationCard1.valido === false || inputEmail1.valido === false || inputPhone1.valido === false) {
            return false;
        }


        // Jurado 2 -------------------------------------------------------------------------------
        if (selectJurado.campo >= 2) {

            if (inputName2.campo === null || inputName2.campo === "") {
                changeInputName2({ ...inputName2, valido: false });
                return false;
            }

            if (inputSurname2.campo === null || inputSurname2.campo === "") {
                changeInputSurname2({ ...inputSurname2, valido: false });
                return false;
            }

            if (inputIdentificationCard2.campo === null || inputIdentificationCard2.campo === "") {
                changeInputIdentificationCard2({ ...inputIdentificationCard2, valido: false });
                return false;
            }

            if (inputEmail2.campo === null || inputEmail2.campo === "") {
                changeInputEmail2({ ...inputEmail2, valido: false });
                return false;
            }

            if (inputPhone2.campo === null || inputPhone2.campo === "") {
                changeInputPhone2({ ...inputPhone2, valido: true });
                // return false;
            }



            if (inputName2.valido === false || inputSurname2.valido === false || inputIdentificationCard2.valido === false || inputEmail2.valido === false || inputPhone2.valido === false) {
                return false;
            }

        }


        // Jurado 3 -------------------------------------------------------------------------------
        if (selectJurado.campo >= 3) {

            if (inputName3.campo === null || inputName3.campo === "") {
                changeInputName3({ ...inputName3, valido: false });
                return false;
            }

            if (inputSurname3.campo === null || inputSurname3.campo === "") {
                changeInputSurname3({ ...inputSurname3, valido: false });
                return false;
            }

            if (inputIdentificationCard3.campo === null || inputIdentificationCard3.campo === "") {
                changeInputIdentificationCard3({ ...inputIdentificationCard3, valido: false });
                return false;
            }

            if (inputEmail3.campo === null || inputEmail3.campo === "") {
                changeInputEmail3({ ...inputEmail3, valido: false });
                return false;
            }

            if (inputPhone3.campo === null || inputPhone3.campo === "") {
                changeInputPhone3({ ...inputPhone3, valido: true });
                // return false;
            }


            if (inputName3.valido === false || inputSurname3.valido === false || inputIdentificationCard3.valido === false || inputEmail3.valido === false || inputPhone3.valido === false) {
                return false;
            }

        }


        // Jurado 4 -------------------------------------------------------------------------------
        if (selectJurado.campo >= 4) {

            if (inputName4.campo === null || inputName4.campo === "") {
                changeInputName4({ ...inputName4, valido: true });
                // return false;
            }

            if (inputSurname4.campo === null || inputSurname4.campo === "") {
                changeInputSurname4({ ...inputSurname4, valido: true });
                // return false;
            }

            if (inputIdentificationCard4.campo === null || inputIdentificationCard4.campo === "") {
                changeInputIdentificationCard4({ ...inputIdentificationCard4, valido: true });
                // return false;
            }

            if (inputEmail4.campo === null || inputEmail4.campo === "") {
                changeInputEmail4({ ...inputEmail4, valido: true });
                // return false;
            }

            if (inputPhone4.campo === null || inputPhone4.campo === "") {
                changeInputPhone4({ ...inputPhone4, valido: true });
                // return false;
            }


            if (inputName4.valido === false || inputSurname4.valido === false || inputIdentificationCard4.valido === false || inputEmail4.valido === false || inputPhone4.valido === false) {
                return false;
            }

        }


        // Jurado 5 -------------------------------------------------------------------------------
        if (selectJurado.campo >= 5) {


            if (inputName5.campo === null || inputName5.campo === "") {
                changeInputName5({ ...inputName5, valido: true });
                // return false;
            }

            if (inputSurname5.campo === null || inputSurname5.campo === "") {
                changeInputSurname5({ ...inputSurname5, valido: true });
                // return false;
            }

            if (inputIdentificationCard5.campo === null || inputIdentificationCard5.campo === "") {
                changeInputIdentificationCard5({ ...inputIdentificationCard5, valido: true });
                // return false;
            }

            if (inputEmail5.campo === null || inputEmail5.campo === "") {
                changeInputEmail5({ ...inputEmail5, valido: true });
                // return false;
            }

            if (inputPhone5.campo === null || inputPhone5.campo === "") {
                changeInputPhone5({ ...inputPhone5, valido: true });
                // return false;
            }



            if (inputName5.valido === false || inputSurname5.valido === false || inputIdentificationCard5.valido === false || inputEmail5.valido === false || inputPhone5.valido === false) {
                return false;
            }

        }


        // Jurado 6 -------------------------------------------------------------------------------
        if (selectJurado.campo >= 6) {

            if (inputName6.campo === null || inputName6.campo === "") {
                changeInputName6({ ...inputName6, valido: true });
                // return false;
            }

            if (inputSurname6.campo === null || inputSurname6.campo === "") {
                changeInputSurname6({ ...inputSurname6, valido: true });
                // return false;
            }

            if (inputIdentificationCard6.campo === null || inputIdentificationCard6.campo === "") {
                changeInputIdentificationCard6({ ...inputIdentificationCard6, valido: true });
                // return false;
            }

            if (inputEmail6.campo === null || inputEmail6.campo === "") {
                changeInputEmail6({ ...inputEmail6, valido: true });
                // return false;
            }

            if (inputPhone6.campo === null || inputPhone6.campo === "") {
                changeInputPhone6({ ...inputPhone6, valido: true });
                // return false;
            }



            if (inputName6.valido === false || inputSurname6.valido === false || inputIdentificationCard6.valido === false || inputEmail6.valido === false || inputPhone6.valido === false) {
                return false;
            }

        }

        const juradoData = [
            { "nombre": inputName1.campo, "apellido": inputSurname1.campo, "cedula": inputIdentificationCard1.campo, "correo": inputEmail1.campo, "telefono": inputPhone1.campo },
        ];


        if (selectJurado.campo >= 2) {

            juradoData.push({
                "nombre": inputName2.campo,
                "apellido": inputSurname2.campo,
                "cedula": inputIdentificationCard2.campo,
                "correo": inputEmail2.campo,
                "telefono": inputPhone2.campo
            })

        }

        if (selectJurado.campo >= 3) {

            juradoData.push({
                "nombre": inputName3.campo,
                "apellido": inputSurname3.campo,
                "cedula": inputIdentificationCard3.campo,
                "correo": inputEmail3.campo,
                "telefono": inputPhone3.campo
            })

        }

        if (selectJurado.campo >= 4) {

            juradoData.push({
                "nombre": inputName4.campo,
                "apellido": inputSurname4.campo,
                "cedula": inputIdentificationCard4.campo,
                "correo": inputEmail4.campo,
                "telefono": inputPhone4.campo
            })

        }


        if (selectJurado.campo >= 5) {

            juradoData.push({
                "nombre": inputName5.campo,
                "apellido": inputSurname5.campo,
                "cedula": inputIdentificationCard5.campo,
                "correo": inputEmail5.campo,
                "telefono": inputPhone5.campo
            })

        }


        if (selectJurado.campo >= 6) {

            juradoData.push({
                "nombre": inputName6.campo,
                "apellido": inputSurname6.campo,
                "cedula": inputIdentificationCard6.campo,
                "correo": inputEmail6.campo,
                "telefono": inputPhone6.campo
            })

        }

        // ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
        if (textareaObservaciones.campo === null || textareaObservaciones.campo === "") {
            changeTextareaObservaciones({ ...textareaObservaciones, valido: false });
            return false;
        }

        if (textareaObservaciones.valido === false) {
            return false;
        }

        // -------------------------------------------ARCHIVOS--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


        if (observations.campo === null || observations.campo === "" || observations.campo.length <= 0) {
            changeObservations({ ...observations, valido: true });
            // return false;
        }
        if (projectDocumentation.campo === null || projectDocumentation.campo === "" || projectDocumentation.campo.length <= 0) {
            changeProjectDocumentation({ ...projectDocumentation, valido: false });
            return false;
        }
        if (projectResult.campo === null || projectResult.campo === "" || projectResult.campo.length <= 0) {
            changeProjectResult({ ...projectResult, valido: true });
            // return false;
        }
        if (openingAct.campo === null || openingAct.campo === "" || openingAct.campo.length <= 0) {
            changeOpeningAct({ ...openingAct, valido: true });
            // return false;
        }
        if (verdict.campo === null || verdict.campo === "" || verdict.campo.length <= 0) {
            changeVerdict({ ...verdict, valido: false });
            return false;
        }


        if (observations.valido === false || projectDocumentation.valido === false || projectResult.valido === false || openingAct.valido === false || verdict.valido === false) {
            return false;
        }

        MySwal.fire({
            title: 'Cargando Datos',
            allowOutsideClick: false,
            // showDenyButton: true,
            // denyButtonText: `Regresar`,
            showConfirmButton: false,
            didOpen: () => {
                MySwal.showLoading();
            }

        })

        const savedFiles = [];
        let data1 = new FormData();
        let data2 = new FormData();
        let data3 = new FormData();
        let data4 = new FormData();
        let data5 = new FormData();

        if (observations.campo.length >= 1) {

            data1.append("file", observations.campo[0].file);
            const r1 = await saveADefenseFile({ "data": data1, "id": e.target.id });
            r1.descripcion = "OBSERVACIONES";
            savedFiles.push(r1);

        }

        if (projectDocumentation.campo.length >= 1) {

            data2.append("file", projectDocumentation.campo[0].file);
            const r2 = await saveADefenseFile({ "data": data2, "id": e.target.id });
            r2.descripcion = "DOCUMENTACION DEL PROYECTO";
            savedFiles.push(r2);

        }

        if (projectResult.campo.length >= 1) {

            data3.append("file", projectResult.campo[0].file);
            const r3 = await saveADefenseFile({ "data": data3, "id": e.target.id });
            r3.descripcion = "RESULTADO DEL PROYECTO";
            savedFiles.push(r3);

        }

        if (openingAct.campo.length >= 1) {

            data4.append("file", openingAct.campo[0].file);
            const r4 = await saveADefenseFile({ "data": data4, "id": e.target.id });
            r4.descripcion = "ACTA DE APERTURA"
            savedFiles.push(r4);

        }

        if (verdict.campo.length >= 1) {

            data5.append("file", verdict.campo[0].file);
            const r5 = await saveADefenseFile({ "data": data5, "id": e.target.id });
            r5.descripcion = "VEREDICTO"
            savedFiles.push(r5);

        }

        // console.log(savedFiles)

        const data = {
            "id": e.target.id,
            "beneficiarios": inputBeneficiarios.campo,
            "modalidadDefensa": selectModalidadDefensa.campo,
            "fechaDefensa": inputFechaDefensa.campo,
            "lugarDefensa": inputLugarDefensa.campo,
            "veredictoNumero": inputVeredictoNumero.campo,
            "observaciones": textareaObservaciones.campo,
            "datoArchivos": savedFiles,
            "estudianteVeredicto": theVeredicto,
            "jurado": juradoData,
        }

        const rs = await saveADefenseData(data);

        if (rs === true) {
            navigate(`${base}/status_project`);
        }

    }

    if (!dataProjectToDefend || !dataProjectToDefend.data) {
        return <SinDatos mensaje="Para registrar una defensa primero selecciona un proyecto en el estado de proyectos." destino={`${base}/status_project`} textoBoton="Ir al estado de proyectos" />;
    }

    return (

        <Col className="">
            <Row>
                <Col className='shadow secondary_b'>
                    <Row className='pt-3 ps-3 tertiary_b'>
                        <Col className='col-6 d-flex flex-row pt-0 pb-1 justify-content-between secondary_c2'>
                            <h6>
                                Plan #{!!dataProjectToDefend ? (<span>{dataProjectToDefend.data.dataGrupo.plan}</span>) : null}
                            </h6>

                            <h6>
                                Periodo #{!!dataProjectToDefend ? <span>{dataProjectToDefend.data.dataGrupo.periodo}</span> : null}
                            </h6>

                            <h6>
                                Trayecto #{!!dataProjectToDefend ? <span>{dataProjectToDefend.data.dataGrupo.trayecto}</span> : null}
                            </h6>

                            <h6>
                                Sección #{!!dataProjectToDefend ? <span>{dataProjectToDefend.data.dataGrupo.seccion}</span> : null}
                            </h6>
                        </Col>
                        <Col className=' d-flex flex-row pt-0 pb-1 justify-content-between secondary_c2'>
                            <h6>
                                Grupo #{!!dataProjectToDefend ? <span>{dataProjectToDefend.data.dataGrupo.id}</span> : null}
                            </h6>
                        </Col>

                    </Row>
                    <Row className='pb-5'>
                        <Col className='py-2 px-5'>

                            <Row className='pb-3'>
                                <h1>Defensa del proyecto</h1>
                            </Row>
                            {/* optiontModalidadDefensa */}
                            <Row className='pb-3'>

                                <Col className='col-3'>
                                    <ComponentSelect
                                        textLabel="Modalidad de defensa"
                                        name="modalidadDefensa"
                                        title={"modalidad"}
                                        style="inputSelect"
                                        option={optiontModalidadDefensa}
                                        estado={selectModalidadDefensa}
                                        cambiarEstado={changeSelectModalidadDefensa}
                                    />
                                </Col>

                                <Col className='col-9'>
                                    <ComponentTextarea
                                        textLabel="Titulo del proyecto"
                                        name="titulo"
                                        style="input"
                                        bootStrap="form-control"
                                        estado={textareaTituloProyecto}
                                        cambiarEstado={changeTextareaTituloProyecto}
                                        expresionRegular={expresiones.title}
                                        disabled={true}
                                    />
                                </Col>

                            </Row>

                            <Row className='pb-3'>

                                <Col className='col-3'>
                                    <ComponentInput
                                        textLabel="Fecha de defensa"
                                        name="fechaDefensa"
                                        style="input"
                                        bootStrap="form-control"
                                        type="date"
                                        estado={inputFechaDefensa}
                                        cambiarEstado={changeInputFechaDefensa}
                                    />
                                </Col>

                                <Col className='col-9'>
                                    <ComponentInput
                                        textLabel="Lugar de defensa"
                                        name="lugar"
                                        style="input"
                                        bootStrap="form-control"
                                        estado={inputLugarDefensa}
                                        cambiarEstado={changeInputLugarDefensa}
                                        expresionRegular={expresiones.observacion}
                                    />
                                </Col>

                            </Row>

                            <Row className='pb-3'>

                                <Col className='col-3'>
                                    <ComponentInput
                                        textLabel="Veredicto-Numero"
                                        name="veredictoNumero"
                                        style="input"
                                        bootStrap="form-control"
                                        type="text"
                                        estado={inputVeredictoNumero}
                                        cambiarEstado={changeInputVeredictoNumero}
                                        expresionRegular={expresiones.observacion}
                                    />
                                </Col>

                                <Col className="col-3">

                                    <ComponentInput
                                        textLabel="Número de beneficiarios"
                                        name="numeroBeneficiarios"
                                        style="input"
                                        bootStrap="form-control"
                                        type="number"
                                        estado={inputBeneficiarios}
                                        cambiarEstado={changeInputBeneficiarios}
                                        expresionRegular={expresiones.beneficiarios}
                                    />

                                </Col>

                            </Row>


                            <Row className='pb-3'>
                                <h5>Estudiantes</h5>
                            </Row>
                            <Row className='pb-3'>
                                <DataTable
                                    dataTitle={dataTitle}
                                    dataBody={!!dataProjectToDefend ? dataProjectToDefend.dataTable : []}
                                />
                            </Row>

                            <Row className="pb-3 ps-4">
                                <Col className="col-3">
                                    <ComponentSelect
                                        textLabel={`veredicto de ${!!dataProjectToDefend && dataProjectToDefend.data.dataGrupo.estudiantes[0] ? dataProjectToDefend.data.dataGrupo.estudiantes[0].cedula : null}`}
                                        name="veredicto1"
                                        title={"veredicto"}
                                        style="inputSelect"
                                        option={optionVeredicto}
                                        estado={selectVeredicto1}
                                        cambiarEstado={changeSelectVeredicto1}
                                        searchFunction={pullVeredicto}
                                        disabled={!!dataProjectToDefend && !!dataProjectToDefend.data.dataGrupo.estudiantes[0] ? false : true}
                                    />
                                </Col>
                                <Col className="col-3">
                                    <ComponentSelect
                                        textLabel={`veredicto de ${!!dataProjectToDefend && dataProjectToDefend.data.dataGrupo.estudiantes[1] ? dataProjectToDefend.data.dataGrupo.estudiantes[1].cedula : null}`}
                                        name="veredicto2"
                                        title={"veredicto"}
                                        style="inputSelect"
                                        option={optionVeredicto}
                                        estado={selectVeredicto2}
                                        cambiarEstado={changeSelectVeredicto2}
                                        searchFunction={pullVeredicto}
                                        disabled={!!dataProjectToDefend && !!dataProjectToDefend.data.dataGrupo.estudiantes[1] ? false : true}
                                    />
                                </Col>
                                <Col className="col-3">
                                    <ComponentSelect
                                        textLabel={`veredicto de ${!!dataProjectToDefend && dataProjectToDefend.data.dataGrupo.estudiantes[2] ? dataProjectToDefend.data.dataGrupo.estudiantes[2].cedula : null}`}
                                        name="veredicto3"
                                        title={"veredicto"}
                                        style="inputSelect"
                                        option={optionVeredicto}
                                        estado={selectVeredicto3}
                                        searchFunction={pullVeredicto}
                                        cambiarEstado={changeSelectVeredicto3}
                                        disabled={!!dataProjectToDefend && !!dataProjectToDefend.data.dataGrupo.estudiantes[2] ? false : true}
                                    />
                                </Col>
                            </Row>

                            <Row className='pb-3'>
                                <h5>Jurados Designados</h5>
                                <Row className="pb-1">
                                    <Col className="col-3 ps-4 ms-2">
                                        <ComponentSelect
                                            textLabel="Numero de jurado"
                                            name="lengthNum"
                                            title="jurado"
                                            style="inputSelect"
                                            option={theOptionJurado}
                                            estado={selectJurado}
                                            cambiarEstado={changeSelectJurado}
                                        />
                                    </Col>
                                </Row>
                            </Row>

                            <Row className='pb-5'>
                                <h6>Primer jurado Designado</h6>

                                <Row className='pt-3 ps-4'>

                                    <Col>
                                        <ComponentInput
                                            textLabel="Nombre del primer Jurados"
                                            name="name1"
                                            style="input"
                                            bootStrap="form-control"
                                            estado={inputName1}
                                            cambiarEstado={changeInputName1}
                                            expresionRegular={expresiones.name}
                                        />
                                    </Col>

                                    <Col>
                                        <ComponentInput
                                            textLabel="Apellido"
                                            name="surname1"
                                            style="input"
                                            bootStrap="form-control"
                                            estado={inputSurname1}
                                            cambiarEstado={changeInputSurname1}
                                            expresionRegular={expresiones.surname}
                                        />
                                    </Col>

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

                                </Row>
                                <Row className='ps-4 pt-2'>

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

                                    <Col></Col>

                                </Row>
                            </Row>

                            {selectJurado.campo >= 2 ? (
                                <Row className='pb-5'>
                                    <h6>Segundo jurado Designado</h6>

                                    <Row className='pt-3 ps-4'>

                                        <Col>
                                            <ComponentInput
                                                textLabel="Nombre"
                                                name="name2"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputName2}
                                                cambiarEstado={changeInputName2}
                                                expresionRegular={expresiones.name}
                                            />
                                        </Col>

                                        <Col>
                                            <ComponentInput
                                                textLabel="Apellido"
                                                name="surname2"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputSurname2}
                                                cambiarEstado={changeInputSurname2}
                                                expresionRegular={expresiones.surname}
                                            />
                                        </Col>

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

                                    </Row>
                                    <Row className='ps-4 pt-2'>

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

                                        <Col></Col>

                                    </Row>
                                </Row>
                            ) : null}

                            {selectJurado.campo >= 3 ? (
                                <Row className='pb-5'>
                                    <h6>Tercer jurado Designado</h6>

                                    <Row className='pt-3 ps-4'>

                                        <Col>
                                            <ComponentInput
                                                textLabel="Nombre"
                                                name="name3"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputName3}
                                                cambiarEstado={changeInputName3}
                                                expresionRegular={expresiones.name}
                                            />
                                        </Col>

                                        <Col>
                                            <ComponentInput
                                                textLabel="Apellido"
                                                name="surname3"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputSurname3}
                                                cambiarEstado={changeInputSurname3}
                                                expresionRegular={expresiones.surname}
                                            />
                                        </Col>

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

                                    </Row>
                                    <Row className='ps-4 pt-2'>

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

                                        <Col></Col>

                                    </Row>
                                </Row>
                            ) : null}

                            {selectJurado.campo >= 4 ? (
                                <Row className='pb-5'>
                                    <h6>Cuarto jurado Designado</h6>

                                    <Row className='pt-3 ps-4'>

                                        <Col>
                                            <ComponentInput
                                                textLabel="Nombre"
                                                name="name4"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputName4}
                                                cambiarEstado={changeInputName4}
                                                expresionRegular={expresiones.name}
                                            />
                                        </Col>

                                        <Col>
                                            <ComponentInput
                                                textLabel="Apellido"
                                                name="surname4"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputSurname4}
                                                cambiarEstado={changeInputSurname4}
                                                expresionRegular={expresiones.surname}
                                            />
                                        </Col>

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

                                    </Row>
                                    <Row className='ps-4 pt-2'>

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

                                        <Col></Col>

                                    </Row>
                                </Row>
                            ) : null}

                            {selectJurado.campo >= 5 ? (
                                <Row className='pb-5'>
                                    <h6>Quinto jurado Designado</h6>

                                    <Row className='pt-3 ps-4'>

                                        <Col>
                                            <ComponentInput
                                                textLabel="Nombre"
                                                name="name5"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputName5}
                                                cambiarEstado={changeInputName5}
                                                expresionRegular={expresiones.name}
                                            />
                                        </Col>

                                        <Col>
                                            <ComponentInput
                                                textLabel="Apellido"
                                                name="surname5"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputSurname5}
                                                cambiarEstado={changeInputSurname5}
                                                expresionRegular={expresiones.surname}
                                            />
                                        </Col>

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

                                    </Row>
                                    <Row className='ps-4 pt-2'>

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

                                        <Col></Col>

                                    </Row>
                                </Row>
                            ) : null}

                            {selectJurado.campo >= 6 ? (
                                <Row className='pb-5'>
                                    <h6>Sexto jurado Designado</h6>

                                    <Row className='pt-3 ps-4'>

                                        <Col>
                                            <ComponentInput
                                                textLabel="Nombre"
                                                name="name6"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputName6}
                                                cambiarEstado={changeInputName6}
                                                expresionRegular={expresiones.name}
                                            />
                                        </Col>

                                        <Col>
                                            <ComponentInput
                                                textLabel="Apellido"
                                                name="surname6"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputSurname6}
                                                cambiarEstado={changeInputSurname6}
                                                expresionRegular={expresiones.surname}
                                            />
                                        </Col>

                                        <Col>
                                            <ComponentInput
                                                textLabel="Cedula"
                                                name="identificationCard6"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputIdentificationCard6}
                                                cambiarEstado={changeInputIdentificationCard6}
                                                expresionRegular={expresiones.id}
                                            />
                                        </Col>

                                    </Row>
                                    <Row className='ps-4 pt-2 pb-5'>

                                        <Col>
                                            <ComponentInput
                                                textLabel="Correo"
                                                name="email6"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputEmail6}
                                                cambiarEstado={changeInputEmail6}
                                                expresionRegular={expresiones.email}
                                            />
                                        </Col>

                                        <Col>
                                            <ComponentInput
                                                textLabel="Telefono"
                                                name="phone6"
                                                style="input"
                                                bootStrap="form-control"
                                                estado={inputPhone6}
                                                cambiarEstado={changeInputPhone6}
                                                expresionRegular={expresiones.phone}
                                            />
                                        </Col>

                                        <Col></Col>

                                    </Row>
                                </Row>
                            ) : null}


                            <Row className='pb-3'>
                                <Col className=''>
                                    <ComponentTextarea
                                        textLabel="Observaciones"
                                        name="observaciones"
                                        style="input"
                                        bootStrap="form-control"
                                        estado={textareaObservaciones}
                                        cambiarEstado={changeTextareaObservaciones}
                                        expresionRegular={expresiones.observacion}
                                    />
                                </Col>
                                <Col className=''>
                                    <h5>Observaciones</h5>
                                    <ComponentFile2
                                        id="01observations"
                                        estado={observations}
                                        cambiarEstado={changeObservations}
                                        typesExtensions=".pdf"
                                    />
                                </Col>
                            </Row>

                            <Row className='pb-3'>
                                <Col>
                                    <h5>Documentacion del Proyecto</h5>
                                    <ComponentFile2
                                        id="01projectDocumentation"
                                        estado={projectDocumentation}
                                        cambiarEstado={changeProjectDocumentation}
                                        typesExtensions=".pdf"
                                    />
                                </Col>
                                <Col>
                                    <h5>Producto final</h5>
                                    <ComponentFile2
                                        id="01projectResults"
                                        estado={projectResult}
                                        cambiarEstado={changeProjectResult}
                                        typesExtensions=" .rar .zip"
                                        type="file"
                                    />
                                </Col>
                            </Row>

                            <Row className='pb-3'>
                                <Col>
                                    <h5>Acta de apertura</h5>
                                    <ComponentFile2
                                        id="01openingAct"
                                        estado={openingAct}
                                        cambiarEstado={changeOpeningAct}
                                        typesExtensions=".pdf"
                                    />
                                </Col>
                                <Col>
                                    <h5>Veredicto</h5>
                                    <ComponentFile2
                                        id="01verdict"
                                        estado={verdict}
                                        cambiarEstado={changeVerdict}
                                        typesExtensions=".pdf"
                                    />
                                </Col>
                            </Row>

                            <Row className='pt-3 ps-4'>
                                <Col className='d-grid'>
                                    <Button variant="none" id={dataProjectToDefend.data.dataProyecto.id} onClick={onSubmit} className="tertiary_b2 button_2" >Asignar</Button>
                                </Col>
                                <Col className='d-grid'>
                                    <Button className="tertiary_b button_1" onClick={() => navigate(`${base}/status_project`)} >Cancelar</Button>
                                </Col>
                                <Col></Col>
                                <Col></Col>
                            </Row>

                        </Col>
                    </Row>
                </Col>
            </Row>

        </Col>

    );

}

export { DefenderST };
