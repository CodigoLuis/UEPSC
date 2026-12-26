import React, { useReducer } from 'react';
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import GroupSCContext from './groupSCContext';
import GroupSCReducer from './groupSCReducer';

import clienteAxios from '../../config/axios/clienteAxios';
import tokenAuth from '../../config/axios/tokenAuth';

const GroupSCState = props => {

    const MySwal = withReactContent(Swal);

    const initialState = {
        groupsSCWithoutProjects: null,
        aGroupSCWithoutAProject: null,
        groupsWithProjectsSC: null,
        allPeriodsSC: null,
    }

    const [state, dispatch] = useReducer(GroupSCReducer, initialState);

    // Crear grupo
    const createGroupSC = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post('/session/create_group/sc', data);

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

    // Edit grupo SC
    const editGroupSC = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post('/session/edit_group/sc', data);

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

    // Delete grupo SC
    const deleteGroupSC = async (data) => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get('/session/delete_group/sc', {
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

    // Mostrar grupos SC sin proyecto
    const searchGroupsWithoutProjectsSC = async data => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get(`/session/search_groups_sc/no_project`, {
                params: {
                    "id": data
                }
            });
            // console.log(result.data)
            dispatch({
                type: "SEARCH_GROUPS_WITHOUT_PROJECTS_SC",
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
    const findAGroupWithoutAProjectSC = async data => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get(`/session/find_a_group_without_project_sc`, {
                params: {
                    "id": data
                }
            });

            // console.log(result.data)

            dispatch({
                type: "FIND_A_GROUP_WITHOUT_A_PROJECT_SC",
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

    // limpiar las variable de grupos SC sin proyecto
    const clearGroupSCVariableDataWithoutProject = async data => {

        dispatch({
            type: "CLEAR_GROUP_VARIABLE_DATA_WITHOUT_PROJECT_SC"
        });

        return true;
    }

    // Mostrar grupos con proyectos
    const searchGroupsWithProjectsSC = async data => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get(`/session/search_groups_sc/project`, {
                params: {
                    "id": data
                }
            });
            // console.log(result.data)
            dispatch({
                type: "SEARCH_GROUPS_WITH_PROJECTS_SC",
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

    // Busco los periodos SC
    const searchPeriodsSC = async data => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get(`/session/option/periods/sc`);

            // console.log(result.data)

            dispatch({
                type: "SEARCH_PERIODS_SC",
                payload: result.data
            });

            return true;

        } catch (error) {

            console.log(error.response.data);
            // console.log(error.response.data);
            // return MySwal.fire({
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

    // Editar Periodo
    const editPeriodsSC = async data => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {
            // datos a pasar { nombre, id }
            const result = await clienteAxios.get(`/session/option/edit_periods/sc`, {
                params: {
                    "nombre": data.nombre,
                    "id": data.id
                }
            });
            // console.log(result.data)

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
        <GroupSCContext.Provider
            value={{
                groupsSCWithoutProjects: state.groupsSCWithoutProjects,
                aGroupSCWithoutAProject: state.aGroupSCWithoutAProject,
                groupsWithProjectsSC: state.groupsWithProjectsSC,
                allPeriodsSC: state.allPeriodsSC,
                createGroupSC,
                editGroupSC,
                deleteGroupSC,
                searchGroupsWithoutProjectsSC,
                findAGroupWithoutAProjectSC,
                clearGroupSCVariableDataWithoutProject,
                searchGroupsWithProjectsSC,
                searchPeriodsSC,
                editPeriodsSC,
            }}
        >{props.children}

        </GroupSCContext.Provider>
    )
}
export default GroupSCState;