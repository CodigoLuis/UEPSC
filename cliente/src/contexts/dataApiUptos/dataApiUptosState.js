import React, { useReducer } from 'react';
import DataApiUptosContext from './dataApiUptosContext';
import DataApiUptosReducer from './dataApiUptosReducer';

import clienteUptosAxios from '../../config/axios/clienteUptosAxios';

const DataApiUptosState = props => {

    const initialState = {
        sede: 1,
        mencion: 14,
        periodo: null,
        plan: null,
        materia: null,
        modulo: null,
        docente: null,
        seccion: null,
        sectionStudents: null,
        dataSectionStudents: null,

        uc: null,
        trayecto: null,
    }

    const [state, dispatch] = useReducer(DataApiUptosReducer, initialState);


    // busco los periodos
    const getPeriod = async data => {

        try {

            const results = await clienteUptosAxios.get(`/buscarPeriodo.json`, {
                params: {
                    sede: initialState.sede
                }
            });

            // console.log("results.data[0].data")
            // console.log(results.data)
            // console.log(results.data[0].data.length)
            // console.log(results.data[0].data[0])

            await dispatch({
                type: "GET_PERIOD",
                payload: results.data[0].data
            });

            return true;

        } catch (error) {
            // console.log("error");
            console.log(error);

        }

    }

    // busco los planes de la mencion
    const getMentionPlans = async data => {

        try {

            const results = await clienteUptosAxios.get(`/buscarMencion.json`, {
                params: {
                    pin: initialState.mencion,
                    sede: initialState.sede
                }
            });

            // console.log(results.data[0].data[0].planes)

            await dispatch({
                type: "GET_MENTION_PLANS",
                payload: results.data[0].data[0].planes
            });

            return true;

        } catch (error) {
            // console.log("error");
            console.log(error);

        }

    }

    // busco las materias del plan
    const getPlanSubjects = async data => {

        // console.log("getPlanSubjects")

        try {

            const results = await clienteUptosAxios.get(`/buscarPlan.json`, {
                params: {
                    plan: data,
                }
            });

            // console.log(results.data[0].data)

            await dispatch({
                type: "GET_PLAN_SUBJECTS",
                payload: results.data[0].data
            });

            return true;

        } catch (error) {
            // console.log("error");
            console.log(error);

        }

    }

    // busco los modulos del plan y la materia ***
    const getPlanModules = async data => {

        try {

            await dispatch({
                type: "GET_PLAN_MODULES",
                payload: data
            });

            return true;

        } catch (error) {
            // console.log("error");
            console.log(error);

        }

    }

    // busco las secciones planificadas
    const getPlannedSections = async data => {

        try {
            // console.log(data)

            const results = await clienteUptosAxios.get(`/seccionesPlanificacion.json`, {
                params: {
                    modulo: data.modulo,
                    periodo: data.periodo,
                }
            });

            // console.log(results.data[0].data)

            await dispatch({
                type: "GET_PLANNED_SECTIONS",
                payload: results.data[0].data
            });

            return true;

        } catch (error) {

            // console.log("error");
            console.log(error);

        }

    }

    // busco las secciones
    const getSections = async data => {

        try { 

            const results = await clienteUptosAxios.get(`/seccionesDocenteProyecto.json`, {
                params: {
                    pin: data.pin,
                    trayecto: data.trayecto,
                    periodo: data.periodo,
                    mencion: initialState.mencion,
                }
            });

            // console.log("getSections")
            // console.log(results.data[0].data)

            await dispatch({
                type: "GET_SECTIONS",
                payload: results.data[0].data,
                restriction: data.plan
            });

            return true;

        } catch (error) {
            // console.log("error");
            console.log(error);
        }

    }

    // busco los estudiante de la seccion 
    const getSectionStudents = async data => {

        try {

            const results = await clienteUptosAxios.get(`/estudiantesDocenteProyecto.json`, {
                params: {
                    pin: data.pin,
                    trayecto: data.trayecto,
                    periodo: data.periodo,
                    plan: data.plan,
                    seccion: data.seccion
                }
            });

            // console.log("getSectionStudents")
            // console.log(results.data)

            await dispatch({
                type: "GET_SECTION_STUDENTS",
                payload: results.data[0].data
            });

            return true;

        } catch (error) {
            // console.log("error");
            console.log(error);
        }

    }




    return (
        <DataApiUptosContext.Provider
            value={{
                sede: initialState.sede,
                mencion: initialState.mencion,
                periodo: state.periodo,
                plan: state.plan,
                materia: state.materia,

                modulo: state.modulo,

                docente: state.docente,
                seccion: state.seccion,
                sectionStudents: state.sectionStudents,
                dataSectionStudents: state.dataSectionStudents,

                getPeriod,
                getMentionPlans,
                getPlanSubjects,

                getPlanModules,

                getPlannedSections,
                getSections,
                getSectionStudents,
            }}
        >{props.children}

        </DataApiUptosContext.Provider>
    )
}
export default DataApiUptosState;