import React, { useReducer } from 'react';
import AuthContext from './authContext';
import AuthReducer from './authReducer';

import clienteAxios from '../../config/axios/clienteAxios';
import tokenAuth from '../../config/axios/tokenAuth';

import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

const AuthState = props => {

    const MySwal = withReactContent(Swal);

    const initialState = {
        token: null,
        authenticated: null,
        type: null,
        user: null,
    }

    const [state, dispatch] = useReducer(AuthReducer, initialState);

    // Cuando el usuario inicia sesión
    const logIn = async data => {

        try {
           
            const result = await clienteAxios.post(`/auth/session`, data);
            dispatch({
                type: "SUCCESSFUL_LOGIN",
                payload: result.data
            });

            return true;

        } catch (error) {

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

    // Retorna el usuario autenticado
    const authenticatedUser = async () => {

        const token = JSON.parse(localStorage.getItem('token'));

        if (token) {
            tokenAuth(token.token);
        }

        try {

            const result = await clienteAxios.get('/session/user');

            dispatch({
                type: "GET_USER",
                payload: result.data
            });

        } catch (error) {

            console.log(error.response);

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


    // Cierra la sesión del usuario
    const signOut = () => {

        localStorage.removeItem('token');
        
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
        <AuthContext.Provider
            value={{
                token: state.token,
                authenticated: state.authenticated,
                type: state.type,
                user: state.user,
                logIn,
                authenticatedUser,
                signOut,
            }}
        >{props.children}

        </AuthContext.Provider>
    )
}
export default AuthState;