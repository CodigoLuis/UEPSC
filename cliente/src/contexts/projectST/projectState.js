import React, { useReducer } from 'react';
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import ProjectContext from './projectContext';
import ProjectReducer from './projectReducer';

import clienteAxios from '../../config/axios/clienteAxios';
import tokenAuth from '../../config/axios/tokenAuth';

const ProjectState = props => {

    const MySwal = withReactContent(Swal);

    const initialState = {
        groupData: null,
        aProjectGroup: null,
        dataForProgress: null,
        dataProjectDataExplorer: null,
    }

    const [state, dispatch] = useReducer(ProjectReducer, initialState);

    // obtener dato de un grupo
    const getGroupData = async (data) => {

        try {
            
            await dispatch({
                type: "GET_GROUP_DATA",
                payload: data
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

    // Registrar proyecto
    const createProject = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post('/session/create_project/st', data);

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

    // buscar un proyecto 
    const findAProjectGroup = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get('/session/search_for_a_project_st', { params: { "id": data } });

            // console.log(result.data)
            dispatch({
                type: "FIND_A_PROJECT_GROUP",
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

    // Editar proyecto
    const editGroupProject = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post('/session/edit_project/st', data);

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

    // Limpiar las variables de proyectos
    const clearProjectData = async data => {

        dispatch({
            type: "CLEAR_PROJECT_DATA",
        });

        return true;
    }

    // Buscar datos para hacer avances 
    const lookForDataToProgress = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get('/session/look_for_data_to_progress_st', { params: { "id": data } });

            // console.log(result.data)
            dispatch({
                type: "LOOK_FOR_DATA_TO_PROGRESS",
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

    // Registrar avance
    const createAdvance = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post('/session/create_advance/st', data);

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

    //Buscar estado del grupo y proyecto... vista statusProjectST
    const projectDataExplorer = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get('/session/project_data_explorer_st', { params: { "periodo": data.periodo,  "plan": data.plan,  "seccion": data.seccion,  "trayecto": data.trayecto,  "buscador": data.buscador} });

            // console.log(result.data)
            dispatch({
                type: "PROJECT_DATA_EXPLORER",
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

    return (
        <ProjectContext.Provider
            value={{
                groupData: state.groupData,
                aProjectGroup: state.aProjectGroup,
                dataForProgress: state.dataForProgress,
                dataProjectDataExplorer: state.dataProjectDataExplorer,
                getGroupData,
                createProject,
                findAProjectGroup,
                editGroupProject,
                clearProjectData,
                lookForDataToProgress,
                createAdvance,
                projectDataExplorer,

            }}
        >{props.children}

        </ProjectContext.Provider>
    )
}
export default ProjectState;