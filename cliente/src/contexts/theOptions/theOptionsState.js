import React, { useReducer } from 'react';
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import TheOptionsContext from './theOptionsContext';
import TheOptionsReducer from './theOptionsReducer';

import clienteAxios from '../../config/axios/clienteAxios';
import tokenAuth from '../../config/axios/tokenAuth';

const TheOptionsState = props => {

    const MySwal = withReactContent(Swal);

    const initialState = {
        allMunicipalities: null,
        allParishes: null,
        allTypeProjects: null,
        allLineResearch: null,
        dataCommunity: null,
        dataCommunalCouncil: null,
        dataMethodology: null,
      
    }

    const [state, dispatch] = useReducer(TheOptionsReducer, initialState);


    // obtener todos los municipios
    const getMunicipalities = async data => {

        try {

            const result = await clienteAxios.get(`/options/municipalities`);
            // console.log(result.data)
            dispatch({
                type: "GET_MUNICIPALITIES",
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

    // obtener todas las parroquias
    const getParishes = async data => {

        try {

            const result = await clienteAxios.get(`/options/parishes`);
            // console.log(result.data)
            dispatch({
                type: "GET_PARISHES",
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

    // obtener todos los tipos de proyectos
    const getTypeProjects = async data => {

        try {

            const result = await clienteAxios.get(`/options/type_projects`);
            // console.log(result.data)
            dispatch({
                type: "GET_TYPE_PROJECTS",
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

    // obtener todas las lineas de investigacion
    const getLineResearch = async data => {

        try {

            const result = await clienteAxios.get(`/options/line_research`);
            // console.log(result.data)
            dispatch({
                type: "GET_LINE_RESEARCH",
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

    // obtener Comunidad
    const getCommunity = async data => {

        try {

            const result = await clienteAxios.get(`/options/community`, { params: { "id_parroquia": data } });
            // console.log(result.data)
            dispatch({
                type: "GET_COMMUNITY",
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

    // Crear Comunidad
    const createCommunity = async data => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {
            // datos a pasar { id_parroquia, nombre }
            const result = await clienteAxios.get(`/options/create_community`, {
                params: {
                    "id_parroquia": data.id_parroquia,
                    "nombre": data.nombre,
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

    // Editar Comunidad
    const editCommunity = async data => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {
            // datos a pasar { nombre, id }
            const result = await clienteAxios.get(`/options/edit_community`, {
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

    // obtener Consejos comunales
    const getCommunalCouncil = async data => {

        try {

            const result = await clienteAxios.get(`/options/communal_council`, { params: { "id_comunidad": data } });
            // console.log(result.data)
            dispatch({
                type: "GET_COMMUNAL_COUNCIL",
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

    // Crear Consejo comunal
    const createCommunalCouncil = async data => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {
            // datos a pasar { id_comunidad, nombre }
            const result = await clienteAxios.get(`/options/create_communal_council`, {
                params: {
                    "id_comunidad": data.id_comunidad,
                    "nombre": data.nombre,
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

    // Editar Consejo comunal
    const editCommunalCouncil = async data => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {
            // datos a pasar { nombre, id }
            const result = await clienteAxios.get(`/options/edit_communal_council`, {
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

    // obtener Methodology
    const getMethodology = async data => {

        try {

            const result = await clienteAxios.get(`/options/methodology`);
            // console.log(result.data)
            dispatch({
                type: "GET_METHODOLOGY",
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

    // Crear Methodology
    const createMethodology = async data => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {
            // datos a pasar { nombre }
            const result = await clienteAxios.get(`/options/create_methodology`, {
                params: {
                    "nombre": data,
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

    // Editar Methodology
    const editMethodology = async data => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {
            // datos a pasar { nombre, id }
            const result = await clienteAxios.get(`/options/edit_methodology`, {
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
        <TheOptionsContext.Provider
            value={{
                allMunicipalities: state.allMunicipalities,
                allParishes: state.allParishes,
                allTypeProjects: state.allTypeProjects,
                allLineResearch: state.allLineResearch,
                dataCommunity: state.dataCommunity,
                dataCommunalCouncil: state.dataCommunalCouncil,
                dataMethodology: state.dataMethodology,
                getMunicipalities,
                getParishes,
                getTypeProjects,
                getLineResearch,
                createCommunity,
                getCommunity,
                editCommunity,
                getCommunalCouncil,
                createCommunalCouncil,
                editCommunalCouncil,
                getMethodology,
                createMethodology,
                editMethodology,

            }}
        >{props.children}

        </TheOptionsContext.Provider>
    )
}
export default TheOptionsState;