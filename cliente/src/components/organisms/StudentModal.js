import React, { useState, useEffect } from "react";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Button from 'react-bootstrap/Button';

import '../../styles/modal.css';
import { DataTable } from './DataTable';
import { ComponentSeekerInput } from '../atoms/ComponentSeekerInput';

const StudentModal = ({ activeModal, functionAlert, functionToAdd, dataBody, dataTitle }) => {

    const [modalStatus, changeModalStatus] = useState({ height: "40%" });
    const pageHeight = window.innerHeight;
    const highEnd = pageHeight - ((pageHeight * 10) / 100);
    const functionModal = () => {
        changeModalStatus({ height: highEnd });
    }

    const funcion = (e) => {
        if (functionAlert) {
            console.log("no buscador ssss")
            functionAlert(e.target.id)
        }
        if (activeModal) {
            if (e.target.id === "modal") {

                activeModal("cerrar")
            }
        }
    }

    const [seekerState, changeSeekerState] = useState({ campo: "" });
    const [showState, changeShowState] = useState(false);
    const [theShowState, changeTheShowState] = useState({ campo: [] });


    // funcion que uso para filtrar los estudiantes 
    const searchFunction = () => {

        let search = seekerState.campo;
        let cleanSearch = search.toLowerCase().replace(/[!¡¿?.,-_]/, '');
        cleanSearch = removeAccents(cleanSearch);

        let control1 = [];

        if (search !== "" && search !== null && search !== " ") {


            for (const element of dataBody) {

                let brand = false;
                let control2 = [];


                for (const item of element.data) {

                    const theData = item.data;
                    let cleanData = theData.toLowerCase().replace(/[!¡¿?.,-_]/, '');
                    cleanData = removeAccents(cleanData);

                    const filteredData = { "data": theData };
                    control2.push(filteredData);

                    if (cleanData.includes(cleanSearch)) {
                        brand = true;
                    }

                }

                if (brand === true) {

                    const theObject = {
                        "state": "add",
                        "id": element.id,
                        "data": control2
                    }

                    control1.push(theObject);

                }

            }


            changeTheShowState({ campo: control1 });

            // contenDatos1 = control1;

            changeShowState(true);
            console.log("resultado")
            // console.log(theShowState.campo)
            // console.log(dataBody)


        } else {

            changeShowState(false);
        }


    }


    const removeAccents = (theString) => {
        const theAccent = { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U' };
        return theString.split('').map(lyrics => theAccent[lyrics] || lyrics).join('').toString();
    }


    useEffect(() => {

        functionModal();

    }, [highEnd]);

    return (
        <div className="modal_fixed" onClick={funcion} id="modal" >
            <Row className="d-flex justify-content-center align-items-center pt-5" id="modal">
                <Col className="col-9 p-5 shadow primary_b" style={{ height: modalStatus.height }}>
                    <Row className="pb-3">
                        <Col>
                            <h3> Estudiantes </h3>
                        </Col>
                    </Row>

                    <Row className="pb-3">
                        <Col className="col-5">
                            {/* <input type="text" className="form-control" placeholder="Recipient's username" /> */}
                            <ComponentSeekerInput
                                estado={seekerState}
                                cambiarEstado={changeSeekerState}
                                textLabel={"Buscador"}
                                name="seeker"
                                funcion={searchFunction}
                            />
                        </Col>
                    </Row>

                    <Row className='' style={{ display: "grid", height: "70%" }}>

                        <DataTable
                            dataTitle={dataTitle}
                            dataBody={showState === true ? theShowState.campo : dataBody}
                            functionAdd={functionToAdd}
                        />
                    </Row>
                </Col>
            </Row>
        </div>
    );

}

export { StudentModal };