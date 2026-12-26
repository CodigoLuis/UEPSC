import React, { useReducer } from 'react';
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import ProjectSCContext from './projectSCContext';
import ProjectSCReducer from './projectSCReducer';

import clienteAxios from '../../config/axios/clienteAxios';
import tokenAuth from '../../config/axios/tokenAuth';

const ProjectSCState = props => {

    const MySwal = withReactContent(Swal);

    const initialState = {
        groupSCData: null,
        aProjectGroupSC: null,
        dataToFinishTheProject: null,
        aFinishedProjectRelatedToId: null,
        // dataProjectDataExplorer: null,
        dataFinishedProjectsSC: null,
        dataCompleteProjectDataSC: null,
    }

    const [state, dispatch] = useReducer(ProjectSCReducer, initialState);

    // obtener dato de un grupo SC
    const getGroupSCData = async (data) => {

        try {

            // console.log(data)
            await dispatch({
                type: "GET_GROUP_SC_DATA",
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

    // Registrar archivos del proyecto
    const saveAProjectFile = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        // importante. le paso la ruta donde se guarda el archivo
        clienteAxios.defaults.headers.common['uptos-auth-file'] = `sc/${data.id}`;

        try {

            const result = await clienteAxios.post('/session/save_project_file_sc', data.data);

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

    // Registrar proyecto SC
    const createProjectSC = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post('/session/create_project/sc', data);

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
    const findAProjectGroupSC = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get('/session/search_for_a_project_sc', { params: { "id": data } });

            // console.log(result.data)
            dispatch({
                type: "FIND_A_PROJECT_GROUP_SC",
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
    const editGroupProjectSC = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post('/session/edit_project/sc', data);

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
    const clearProjectSCData = async data => {

        dispatch({
            type: "CLEAR_PROJECT_SC_DATA",
        });

        return true;
    }

    // Buscar datos para hacer avances 
    const searchForDataToFinishAProjectSC = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get('/session/search_for_data_To_finish_project_sc', { params: { "id": data } });

            // console.log(result.data)
            dispatch({
                type: "SEARCH_FOR_DATA_TO_FINISH_PROJECT_SC",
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

    // últimos datos de proyecto guardados del SC
    const lastSavedProjectDataSC = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post('/session/last_saved_project_data_sc', data);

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

    // Busco a ver si existe un proyecto terminado relacionadon con el id 
    const thereIsAFinishedProjectRelatedToId = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get('/session/there_is_a_finished_project_related_to_Id', { params: { "id": data } });

            // console.log(result.data)
            dispatch({
                type: "THERE_IS_A_FINISHED_PROJECT_RELATED_TO_ID",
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

    // Busco a ver si existe un proyecto terminado relacionadon con los estudiantes que resivo GET
    const thereIsACompletedProjectRelatedToTheStudentsIReceive = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post('/session/there_is_a_completed_project_related_to_the_students_i_receive', data);

            return result.data;

        } catch (error) {

            // console.log(error.response.data.message);
            console.log(error.response.data);
            MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "error",
                position: "bottom-end",
            });

            return false;

        }
    }

    // Registro la convalidacion de un proyecto registrado
    const projectValidationSC = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post('/session/project_validation_sc', data);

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


    // Buscar los proyectos finalizados
    const searchFinishedProjectsSC = async (data) => {

        try {

            const result = await clienteAxios.get('/session/search_finished_projects_sc', {
                params: {
                    "municipio": data.municipio,
                    "parroquia": data.parroquia,
                    "comunidad": data.comunidad,
                    "fechaDesde": data.fechaDesde,
                    "fechaAsta": data.fechaAsta,
                }
            });

            // console.log("result.data")
            // console.log(result.data)

            dispatch({
                type: "SEARCH_FINISHED_PROJECTS_SC",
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
    const completeProjectDataSC = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get('/session/complete_project_data_sc', { params: { id: data } });

            dispatch({
                type: "COMPLETE_PROJECT_DATA_SC",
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


    return (
        <ProjectSCContext.Provider
            value={{
                groupSCData: state.groupSCData,
                aProjectGroupSC: state.aProjectGroupSC,
                dataToFinishTheProject: state.dataToFinishTheProject,
                aFinishedProjectRelatedToId: state.aFinishedProjectRelatedToId,
                // dataProjectDataExplorer: state.dataProjectDataExplorer,
                dataFinishedProjectsSC: state.dataFinishedProjectsSC,
                dataCompleteProjectDataSC: state.dataCompleteProjectDataSC,
                getGroupSCData,
                saveAProjectFile,
                createProjectSC,
                findAProjectGroupSC,
                editGroupProjectSC,
                clearProjectSCData,
                searchForDataToFinishAProjectSC,
                lastSavedProjectDataSC,
                thereIsAFinishedProjectRelatedToId,
                thereIsACompletedProjectRelatedToTheStudentsIReceive,
                projectValidationSC,
                // projectDataExplorer,
                searchFinishedProjectsSC,
                completeProjectDataSC,

            }}
        >{props.children}

        </ProjectSCContext.Provider>
    )
}
export default ProjectSCState;