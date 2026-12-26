
export default (state, action) => {

    let theToken = "no_auth";

    // console.log(action.payload.data)
    switch (action.type) {

        case "SUCCESSFUL_LOGIN":

            const dataStorage = JSON.stringify(action.payload);
            localStorage.setItem('token', dataStorage);

            theToken = JSON.parse(localStorage.getItem('token'));

            return {
                ...state,
                token: theToken.token,
                authenticated: true,
                type: theToken.type,
            }

        case "GET_USER":

            theToken = JSON.parse(localStorage.getItem('token'));

            return {
                ...state,
                authenticated: true,
                user: action.payload,
                type: theToken.type,
                // cargando: false
            }

        // case "OBTENER_PERFIL_INVESTIGADOR":
        //     return {
        //         ...state,
        //         authenticated: true,
        //         perfilinvestigador: action.payload,
        //         cargando: false
        //     }

        case "NO_SESSION":

            return {
                ...state,
                token: null,
                user: null,
                authenticated: false,
                type: null,
            }

        case "CERRAR_SESION":
        case "LOGIN_ERROR":
        case "REGISTRO_ERROR":
            
            return {
                ...state,
                token: null,
                user: null,
                authenticated: null,
                type: null,
                // mensaje: action.payload,
                // cargando: false
            }

        default:
            return state;
    }
}