import moment from 'moment';

export default (state, action) => {

    let theToken = "no_auth";

    switch (action.type) {
        
        case "LOGIN_SUCCESSFUL":

            const dataStorage = JSON.stringify(action.payload);
            sessionStorage.setItem('token', dataStorage);

            theToken = JSON.parse(sessionStorage.getItem('token'));
            // console.log("en el lugar")
            return {
                ...state,
                token: theToken.token,
                authenticated: true,
                type: theToken.type,
            }

        case "GET_OPERATOR":

            return {
                ...state,
                token: action.payload.token,
                authenticated: true,
                type: action.payload.type
            }

        case "SHOW_USER_TYPE":
            return {
                ...state,
                userType: action.payload,
            }

        case "SHOW_USER":

            let array = [];

            for (const iterator of action.payload) {

                let arrayStructure = {
                    "state": "null",
                    "id": iterator.id,
                    "data": []
                }

                for (let clave in iterator) {

                    if (iterator[clave] !== iterator.id) {

                        if (iterator[clave] === iterator.fecha_creacion) {
                            // console.log("iterator.fecha_creacion")
                            // console.log(iterator.fecha_creacion)
                            // console.log(moment(iterator.fecha_creacion).format('DD/MM/YYYY'))

                            arrayStructure.data.push({ "data": moment(iterator.fecha_creacion).format('DD/MM/YYYY') });
                        } else {

                            if (iterator[clave] === iterator.estado) {

                                let theState = "inactivo";

                                if (iterator.estado === true) {
                                    theState = "Activo";
                                } else {
                                    theState = "Inactivo";
                                }

                                arrayStructure.data.push({ "data": theState });

                            } else {
                                
                                if(iterator[clave] === iterator.nombre || iterator[clave] === iterator.apellido) {

                                    arrayStructure.data.push({ "data": iterator[clave].toLowerCase() });

                                } else {

                                    arrayStructure.data.push({ "data": iterator[clave] });
                                }

                            }
                        }
                    }

                }

                array.push(arrayStructure);

            }

            const adjustUserData = array;

            return {
                ...state,
                userData: action.payload,
                adjustUserData: adjustUserData,
            }

        case "ACCESS_ERROR":

            return {
                ...state,
                token: null,
                authenticated: null,
                type: null,
            }

        default:
            return state;
    }
}