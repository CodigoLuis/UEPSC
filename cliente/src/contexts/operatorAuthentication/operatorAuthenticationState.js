import React, { useReducer } from 'react';
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import OperatorAuthenticationContext from './operatorAuthenticationContext';
import OperatorAuthenticationReducer from './operatorAuthenticationReducer';

import clienteAxios from '../../config/axios/clienteAxios';
import tokenAuth from '../../config/axios/tokenAuth';

const OperatorAuthenticationState = props => {

    const MySwal = withReactContent(Swal);

    const initialState = {
        token: null,
        authenticated: null,
        type: null,
        userType: null,
        userData: null,
        adjustUserData: null,
    }

    const [state, dispatch] = useReducer(OperatorAuthenticationReducer, initialState);

    // Cuando el operador inicia sesión
    const logIn = async data => {
        try {
            
            const result = await clienteAxios.post(`/operator/session`, data);
            // console.log(result)
            dispatch({
                type: "LOGIN_SUCCESSFUL",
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

    // Retorna el operador autenticado
    const authenticatedAttendant = async () => {

        const getToken = () => {

            if (!!sessionStorage.getItem('token')) {

                return JSON.parse(sessionStorage.getItem('token'));
            }
            else {

                return false;
            }

        }

        const token = await getToken();

        if (token === false) {

            dispatch({
                type: "ACCESS_ERROR"
            })

        }
        else {

            dispatch({
                type: "GET_OPERATOR",
                payload: token
            });

        }

    }

    // Mostrar tipos de usuarios
    const showUserType = async data => {

        const token = JSON.parse(sessionStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get(`/operator/type_user`);
            // console.log(result.data)
            dispatch({
                type: "SHOW_USER_TYPE",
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

    // Mostrar usuarios creados
    const showUser = async data => {

        const token = JSON.parse(sessionStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get(`/operator/show_user`);
            // console.log(result.data)
            dispatch({
                type: "SHOW_USER",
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

    // Crear un usuario
    const createUser = async data => {

        const token = JSON.parse(sessionStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post(`/operator/create_user`, data);

            MySwal.fire({
                title: <p>{result.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3500,
                timerProgressBar: true,
                toast: true,
                icon: "success",
                position: "bottom-end",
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
                icon: "error",
                position: "bottom-end",
            });

        }
    }

    // Editar un usuario
    const editTheUser = async data => {

        // console.log("en el editador")
        const token = JSON.parse(sessionStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.post(`/operator/edit_user`, data);

            MySwal.fire({
                title: <p>{result.data.message}</p>,
                confirmButtonText: "Aceptar",
                showConfirmButton: false,
                timer: 3500,
                timerProgressBar: true,
                toast: true,
                icon: "success",
                position: "bottom-end",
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
                icon: "error",
                position: "bottom-end",
            });

        }
    }

    // Cierra la sesión del operador
    const signOut = () => {

        sessionStorage.removeItem('token');

        let timerInterval
        MySwal.fire({
            title: 'Cerrando sesión',
            timer: 1100,
            timerProgressBar: true,
            didOpen: () => {
                MySwal.showLoading()
                timerInterval = setInterval(() => {
                    const content = MySwal.getHtmlContainer()
                    if (content) {
                        const b = content.querySelector('b')
                        if (b) {
                            b.textContent = MySwal.getTimerLeft()
                        }
                    }
                }, 100)
            },
            willClose: () => {
                clearInterval(timerInterval)
            }
        }).then((result) => {

            if (result.dismiss === MySwal.DismissReason.timer) {

                window.location.reload()

            }
        })
    }

    return (
        <OperatorAuthenticationContext.Provider
            value={{
                token: state.token,
                authenticated: state.authenticated,
                type: state.type,
                userType: state.userType,
                userData: state.userData,
                adjustUserData: state.adjustUserData,
                logIn,
                authenticatedAttendant,
                showUserType,
                showUser,
                createUser,
                editTheUser,
                signOut,
            }}
        >{props.children}

        </OperatorAuthenticationContext.Provider>
    )
}
export default OperatorAuthenticationState;