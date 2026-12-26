import Table from 'react-bootstrap/Table';
// import Button from 'react-bootstrap/Button';

import '../../styles/dataTable.css';

const DataTable = ({ dataTitle, dataBody, functionSee, functionAdd, functionEdit, functionDelete, functionDefending }) => {


    const exampeTitle = [{ "title": "N°" }, { "title": "Cedula" }, { "title": "Nombre" }, { "title": "Apellido" }];

    const exampeBody = [
        {
            "state": "",
            "id": 0,
            "data": [

                {
                    "data": "0"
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

    ];

    const theVariableExists = (variable, exampe) => {

        let a = !!variable ? variable : exampe;

        return a;
    }

    return (

        <div className="table-responsive">
            <Table className="table position-relative" striped bordered responsive hover >

                <thead>
                    <tr>

                        {

                            theVariableExists(dataTitle, exampeTitle).map(data => (
                                data ? <th>
                                    <h5
                                        style={{ "font-size": "1rem", "text-align": "center" }}
                                    >
                                        {data.title}
                                    </h5>
                                </th>
                                    : null
                            )

                            )

                        }

                        {functionSee || functionAdd || functionEdit || functionDelete || functionDefending ? <th>
                            <h5
                                style={{ "font-size": "1rem", "text-align": "center" }}
                            >
                                Acción
                            </h5>
                        </th> : null}

                    </tr>
                </thead>
                <div style={{ "width": "100%", "border-bottom": "2px solid" }} className="position-absolute" ></div>
                <tbody>

                    {

                        theVariableExists(dataBody, exampeBody).map(body => (
                            body ? (

                                <tr>
                                    {
                                        body.data.map(d => (

                                            <td id={body.id ? body.id : null}
                                                style={{ "font-size": "0.8rem", "text-align": "center", "padding-top": "3%" }}
                                            >
                                                <p>
                                                    {d.data}
                                                </p>
                                            </td>

                                        ))
                                    }

                                    {functionSee || functionAdd || functionEdit || functionDelete || functionDefending ? <td id={body.id ? body.id : null} >

                                        {/* 
                                        {body.state === "null" ? ( */}


                                        <div className="d-flex flex-column ps-2" >

                                            {!!functionDefending && body.defending === true ? <div class="d-grid pt-3" id={body.id ? body.id : null} >

                                                <button class="btn tertiary_b2 button_2 p-1" type="button" id={body.id ? body.id : null} onClick={functionDefending} >Defensa</button>

                                            </div> : null}

                                            <div className='d-flex flex-row gap-2 pb-2'>

                                                {!!functionSee ? <div id={body.id ? body.id : null} >

                                                    <img
                                                        id={body.id ? body.id : null}
                                                        title='Mostrar'
                                                        src="/iconShow.png"
                                                        alt="Mostrar Usuario"
                                                        style={{ cursor: "pointer", "width": "25px", "padding": "1px" }}
                                                        className="icon_dataTable"
                                                        onClick={functionSee}
                                                    />

                                                </div> : null}

                                                {!!functionAdd && body.state !== "delete" ? <div id={body.id ? body.id : null} >

                                                    <img
                                                        id={body.id ? body.id : null}
                                                        title='Agregar'
                                                        src="/addUser.png"
                                                        alt="Agregar Usuario"
                                                        style={{ cursor: "pointer", "width": "25px", "border-radius": "50%", "padding": "1px" }}
                                                        className="icon_dataTable"
                                                        onClick={functionAdd}
                                                    />

                                                </div> : null}

                                            </div>

                                            <div className='d-flex flex-row gap-2'>

                                                {!!functionEdit ? <div id={body.id ? body.id : null} >

                                                    <img
                                                        id={body.id ? body.id : null}
                                                        title='Editar'
                                                        src="/iconEdit.png"
                                                        alt="Editar"
                                                        style={{ cursor: "pointer", "width": "25px", "padding": "1px" }}
                                                        className="icon_dataTable"
                                                        onClick={functionEdit}
                                                    />

                                                </div> : null}

                                                {!!functionDelete && body.state !== "add" ? <div id={body.id ? body.id : null} >

                                                    <img
                                                        id={body.id ? body.id : null}
                                                        title='Eliminar'
                                                        src="/iconDelete.png"
                                                        alt="Eliminar"
                                                        style={{ cursor: "pointer", "width": "25px", "padding": "1px" }}
                                                        className="icon_dataTable"
                                                        onClick={functionDelete}
                                                    />

                                                </div> : null}

                                            </div>

                                        </div>


                                        {/* ) : ( */}
                                        {/* // Esta es para las data table que solo se usara los opciones
                                            <div className="d-flex gap-4 ps-2" >

                                                {!!functionAdd && body.state === "add" ? <div id={body.id ? body.id : null} >

                                                    <img
                                                        id={body.id ? body.id : null}
                                                        title='Agregar'
                                                        src="/addUser.png"
                                                        alt="Agregar Usuario"
                                                        style={{ cursor: "pointer", "width": "25px", "padding": "1px" }}
                                                        className="icon_dataTable"
                                                        onClick={functionAdd}
                                                    />

                                                </div> : null}


                                                {!!functionDelete && body.state === "delete" ? <div id={body.id ? body.id : null} >

                                                    <img
                                                        id={body.id ? body.id : null}
                                                        title='Eliminar'
                                                        src="/iconDelete.png"
                                                        alt="Eliminar"
                                                        style={{ cursor: "pointer", "width": "25px", "padding": "1px" }}
                                                        className="icon_dataTable"
                                                        onClick={functionDelete}
                                                    />

                                                </div> : null}


                                            </div> */}
                                        {/* )} */}


                                    </td> : null}

                                </tr>


                            )
                                : null
                        )

                        )

                    }



                </tbody>
            </Table>
        </div>

    );

}

export { DataTable };