import React, { useContext, useState, useEffect } from "react";
import reportsContext from "../../../contexts/reports/reportsContext";
import groupSCContext from "../../../contexts/groupSC/groupSCContext";

import Col from 'react-bootstrap/Col';
import Row from 'react-bootstrap/Row';
import Button from 'react-bootstrap/Button';

import { ComponentSelect } from '../../../components/atoms/ComponentSelect';
// import { ComponentInput } from '../../../components/atoms/ComponentInput';
// import { CardTeacher } from '../../../components/molecules/CardTeacher';

// import '../../../styles/teacher.css';

const ReportsSC = () => {

    const GroupSCContext = useContext(groupSCContext);
    const {

        searchPeriodsSC, 
        allPeriodsSC

    } = GroupSCContext;
    
    const ReportsContext = useContext(reportsContext);
    const { formato4SC } = ReportsContext;

    const [selectedPeriodo, changeSelectedPeriodo] = useState({ campo: null, valido: null });
    const [activoPeriodo, changeActivoPeriodo] = useState(true);

    useEffect(() => {

        // busco los periodos
        searchPeriodsSC();

    }, []);


    const functionPrints = () => {

      // imprimo el excel y le paso el periodo
      formato4SC(selectedPeriodo.campo);
    }

    return (

        <Col className="">

            <Row>
                <Col className='pb-4 ps-4 px-5'>

                    <Row className='shadow ps-3 py-3 secondary_b'>
                        <Col>

                            <Row className="pb-3">
                                <Col>
                                    <h2>
                                        Genera reportes de servicio comunitario
                                    </h2>
                                </Col>
                            </Row>

                            <Row className='ps-3 py-3'>

                                <Col className='col-3'>
                                    <ComponentSelect
                                        textLabel="Periodo"
                                        name="periodo"
                                        title="periodo"
                                        style="inputSelect"
                                        option={allPeriodsSC}
                                        estado={selectedPeriodo}
                                        cambiarEstado={changeSelectedPeriodo}
                                        changeFunction={ () => changeActivoPeriodo(false) }
                                    />
                                </Col>

                            </Row>

                        </Col>
                    </Row>

                    <Row className="ps-4 pt-5 pb-5">

                        <Col className='col-12'>
                            <Row className="">

                                <Col className='col-1'>
                                    <Button onClick={functionPrints} disabled={activoPeriodo} className="tertiary_b2 button_2" >EXCEL</Button>
                                </Col>

                                <Col className=''>
                                    <h5>Formato SC-04. Registro interno SC</h5>
                                </Col>

                            </Row>
                        </Col>

                    </Row>

                </Col>

            </Row>

        </Col >



    );

}

export { ReportsSC };
