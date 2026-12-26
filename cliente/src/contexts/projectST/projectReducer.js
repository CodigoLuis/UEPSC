import moment from 'moment';

export default (state, action) => {

    switch (action.type) {

        case "GET_GROUP_DATA":

            return {
                ...state,
                groupData: action.payload,
            }

        case "FIND_A_PROJECT_GROUP":

            return {
                ...state,
                aProjectGroup: action.payload,
            }

        case "CLEAR_PROJECT_DATA":

            return {
                ...state,
                aProjectGroup: null,
                groupData: null,
                dataForProgress: null,
                dataProjectDataExplorer: null,
            }

        case "LOOK_FOR_DATA_TO_PROGRESS":

            return {
                ...state,
                dataForProgress: action.payload,
            }

        case "PROJECT_DATA_EXPLORER":


            let dataArray = [];

            for (const iterator of action.payload) {

                let arrayStructure = {
                    "state": "",
                    "id": iterator.id,
                    "data": [],
                    "defending": null
                }

                for (let clave in iterator) {


                    if (iterator[clave] === iterator.periodo && iterator[clave] != null) {

                        arrayStructure.data.push({ "data": iterator[clave] });
                    }

                    if (iterator[clave] === iterator.trayecto && iterator[clave] != null) {

                        arrayStructure.data.push({ "data": iterator[clave] });
                    }

                    if (iterator[clave] === iterator.seccion && iterator[clave] != null) {

                        arrayStructure.data.push({ "data": iterator[clave] });
                    }

                    if (iterator[clave] === iterator.titulo && iterator[clave] != null) {

                        arrayStructure.data.push({ "data": iterator[clave] });
                    }
   
                    if (iterator[clave] === iterator.porcentaje && iterator[clave] != null) {

                        arrayStructure.data.push({ "data": iterator[clave] + "%" });
                    }

                    if (iterator[clave] === iterator.estatus && iterator[clave] != null) {

                        arrayStructure.data.push({ "data": iterator[clave] });
                    }

                }

                if(iterator.porcentaje >= 80) {

                    arrayStructure.defending = true;
                }

                dataArray.push(arrayStructure);

            }

            return {
                ...state,
                dataProjectDataExplorer: { "data": action.payload, "dataTable": dataArray },
            }

        default:
            return state;
    }
}