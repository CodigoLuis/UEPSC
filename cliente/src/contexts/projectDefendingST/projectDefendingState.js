import React, { useReducer } from 'react';
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import ProjectDefendingContext from './projectDefendingContext';
import ProjectDefendingReducer from './projectDefendingReducer';

import clienteAxios from '../../config/axios/clienteAxios';
import tokenAuth from '../../config/axios/tokenAuth';

const ProjectDefendingState = props => {

    const MySwal = withReactContent(Swal);

    const initialState = {
        dataProjectToDefend: null,
        dataProjectToDefend: null,
        dataFinishedProjects: null,
        dataCompleteProjectDataSTAdmin: null,
        dataCompleteProjectDataST: null,
    }

    const [state, dispatch] = useReducer(ProjectDefendingReducer, initialState);


    // Buscar un proyecto para defensa
    const projectToDefend = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get('/session/project_to_defend_st', { params: { "id": data } });

            // console.log(result.data)
            dispatch({
                type: "PROJECT_TO_DEFEND",
                payload: result.data
            });

            return true

        } catch (error) {

            // console.log(error.response.data.message);
            console.log(error.response.data);
            return MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "error",
                position: "bottom-end",
            });

        }
    }

    // Registrar archivos de la defensa del proyecto
    const saveADefenseFile = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }
        // importante. le paso la ruta donde se guarda el archivo
        clienteAxios.defaults.headers.common['uptos-auth-file'] = `st/${data.id}`;

        try {

            const result = await clienteAxios.post('/session/save_defense_file_st', data.data);

            return result.data;

        } catch (error) {

            // console.log(error.response.data.message);
            console.log(error.response.data);
            return MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "error",
                position: "bottom-end",
            });

        }
    }

    // Registrar datos de la defensa del proyecto
    const saveADefenseData = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post('/session/save_defense_data_st', data);

            MySwal.fire({
                title: <p>{result.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "success",
                position: "bottom-end",
            });

            return true;

        } catch (error) {

            // console.log(error.response.data.message);
            console.log(error.response.data);
            return MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "error",
                position: "bottom-end",
            });

        }
    }

    // Buscar los proyectos finalizados
    const searchFinishedProjects = async (data) => {

        try {

            const result = await clienteAxios.get('/session/search_finished_projects_st', {
                params: {
                    "municipio": data.municipio,
                    "parroquia": data.parroquia,
                    "metodologia": data.metodologia,
                    "fechaDesde": data.fechaDesde,
                    "fechaAsta": data.fechaAsta,
                    "trayecto": data.trayecto
                }
            });

            // console.log(result.data)

            dispatch({
                type: "SEARCH_FINISHED_PROJECTS_ST",
                payload: result.data
            });

            return true;

        } catch (error) {

            // console.log(error.response.data.message);
            console.log(error.response.data);
            return MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "error",
                position: "bottom-end",
            });

        }
    }

    //  Buscando datos de un proyecto terminado solo admin
    const completeProjectDataSTAdmin = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get('/session/complete_project_data_st_admin', { params: { id: data } });

            dispatch({
                type: "COMPLETE_PROJECT_DATA_ST_ADMIN",
                payload: result.data
            });

            return true;

        } catch (error) {

            // console.log(error.response.data.message);
            console.log(error.response.data);
            return MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "error",
                position: "bottom-end",
            });

        }
    }

    //  Buscando datos de un proyecto terminado
    const completeProjectDataST = async (data) => {

        try {

            const result = await clienteAxios.get('/session/complete_project_data_st', { params: { id: data } });

            dispatch({
                type: "COMPLETE_PROJECT_DATA_ST",
                payload: result.data
            });

            return true;

        } catch (error) {

            // console.log(error.response.data.message);
            console.log(error.response.data);
            return MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "error",
                position: "bottom-end",
            });

        }
    }

    // Busco un id nuevo para registrar un proyecto completo  GET
    const newIdForProjectST = async () => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get('/session/newIdForProject_st');

            return result.data.id;

        } catch (error) {

            // console.log(error.response.data.message);
            console.log(error.response.data);
            //  MySwal.fire({
            //     title: <p>{error.response.data.message}</p>,
            //     confirmButtonText: "Aceptar",
            //     showConfirmButton: false,
            //     timer: 3000,
            //     timerProgressBar: true,
            //     toast: true,
            //     icon: "error",
            //     position: "bottom-end",
            // });

        }
    }

    // Registro un proyecto ST completo  POST
    const registerCompleteProjectST = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post('/session/register_complete_project_st', data);

            MySwal.fire({
                title: <p>{result.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "success",
                position: "bottom-end",
            });

            return true;

        } catch (error) {

            // console.log(error.response.data.message);
            console.log(error.response.data);
            return MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "error",
                position: "bottom-end",
            });

        }
    }

    return (
        <ProjectDefendingContext.Provider
            value={{
                dataProjectToDefend: state.dataProjectToDefend,
                dataFinishedProjects: state.dataFinishedProjects,
                dataCompleteProjectDataSTAdmin: state.dataCompleteProjectDataSTAdmin,
                dataCompleteProjectDataST: state.dataCompleteProjectDataST,
                projectToDefend,
                saveADefenseFile,
                saveADefenseData,
                searchFinishedProjects,
                completeProjectDataSTAdmin,
                completeProjectDataST,
                newIdForProjectST,
                registerCompleteProjectST
            }}
        >{props.children}

        </ProjectDefendingContext.Provider>
    )
}
export default ProjectDefendingState;