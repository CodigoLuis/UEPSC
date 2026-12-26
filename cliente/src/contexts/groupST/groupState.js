import React, { useReducer } from 'react';
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import GroupContext from './groupContext';
import GroupReducer from './groupReducer';

import clienteAxios from '../../config/axios/clienteAxios';
import tokenAuth from '../../config/axios/tokenAuth';

const GroupState = props => {

    const MySwal = withReactContent(Swal);

    const initialState = {
        groupsWithoutProjects: null,
        aGroupWithoutAProject: null,
        optionPlanPeriodoTrayectoSeccion: null,
        groupsWithProjects: null,
    }

    const [state, dispatch] = useReducer(GroupReducer, initialState);

    // Crear grupo
    const createGroup = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post('/session/create_group/st', data);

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

    // Edit grupo
    const editGroup = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post('/session/edit_group/st', data);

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

    // Delete grupo
    const deleteGroup = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get('/session/delete_group/st', {
                params: {
                    "id": data
                }
            });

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

    // Mostrar grupos sin proyecto
    const searchGroupsWithoutProjectsST = async data => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get(`/session/search_groups_st/no_project`, { params: data });
            // console.log(result.data)
            dispatch({
                type: "SEARCH_GROUPS_WITHOUT_PROJECTS_ST",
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

    // Mostrar un grupo sin proyecto
    const findAGroupWithoutAProjectST = async data => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get(`/session/find_a_group_without_project_st`, {
                params: {
                    "id": data
                }
            });

            // console.log(result.data)

            dispatch({
                type: "FIND_A_GROUP_WITHOUT_A_PROJECT_ST",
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

    // limpiar las variable de grupos sin proyecto
    const clearGroupVariableDataWithoutProject = async data => {

        dispatch({
            type: "CLEAR_GROUP_VARIABLE_DATA_WITHOUT_PROJECT_ST"
        });

        return true;
    }

    // Buscar los planes, periodos, trayectos y secciones
    const searchThePeriodsRoutesAndSectionsST = async data => {

        const token = JSON.parse(sessionStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get(`/session/search_periods_routes_and_sections_st`);

            dispatch({
                type: "SEARCH_THE_PERIODS_ROUTES_AND_SECTION_ST",
                payload: result.data
            });

            return true;

        } catch (error) {

            console.log(error.response.data);
            // console.log(error.response.data.message);

            return MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "info",
                position: "bottom-end",
            });

        }
    }

    // Buscar los planes, periodos, trayectos y secciones donde este el docente de aula que inicio secion
    const searchPeriodsRoutesAndSectionsOfTeacherST = async data => {

        const token = JSON.parse(sessionStorage.getItem('token'));

        

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get(`/session/search_periods_routes_and_sections_of_teacher_st`);

            dispatch({
                type: "SEARCH_THE_PERIODS_ROUTES_AND_SECTION_OF_TEACHER_ST",
                payload: result.data
            });

            return true;

        } catch (error) {

            console.log(error.response.data);
            // console.log(error.response.data.message);

            return MySwal.fire({
                title: <p>{error.response.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                toast: true,
                icon: "info",
                position: "bottom-end",
            });

        }
    }

    // Mostrar grupos con proyectos
    const searchGroupsWithProjectsST = async data => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get(`/session/search_groups_st/project`, { params: data });
            // console.log(result.data)
            dispatch({
                type: "SEARCH_GROUPS_WITH_PROJECTS_ST",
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
        <GroupContext.Provider
            value={{
                groupsWithoutProjects: state.groupsWithoutProjects,
                aGroupWithoutAProject: state.aGroupWithoutAProject,
                optionPlanPeriodoTrayectoSeccion: state.optionPlanPeriodoTrayectoSeccion,
                groupsWithProjects: state.groupsWithProjects,
                createGroup,
                editGroup,
                deleteGroup,
                searchGroupsWithoutProjectsST,
                findAGroupWithoutAProjectST,
                clearGroupVariableDataWithoutProject,
                searchThePeriodsRoutesAndSectionsST,
                searchGroupsWithProjectsST,
                searchPeriodsRoutesAndSectionsOfTeacherST,
     
            }}
        >{props.children}

        </GroupContext.Provider>
    )
}
export default GroupState;