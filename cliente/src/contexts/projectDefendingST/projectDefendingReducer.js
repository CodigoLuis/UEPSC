import moment from 'moment';

export default (state, action) => {

    switch (action.type) {

        case "PROJECT_TO_DEFEND":


            let dataArray = [];

            for (const iterator of action.payload.dataGrupo.estudiantes) {

                let arrayStructure = {
                    "state": "",
                    "id": action.payload.dataGrupo.id,
                    "data": [],
                }

                for (let clave in iterator) {

                    arrayStructure.data.push({ "data": iterator[clave] });

                }

                dataArray.push(arrayStructure);

            }

            return {
                ...state,
                dataProjectToDefend: { "data": action.payload, "dataTable": dataArray },
            }

        case "SEARCH_FINISHED_PROJECTS_ST":

            return {
                ...state,
                dataFinishedProjects: action.payload
            }

        case "COMPLETE_PROJECT_DATA_ST_ADMIN":

            return {
                ...state,
                dataCompleteProjectDataSTAdmin: action.payload
            }

        case "COMPLETE_PROJECT_DATA_ST":

            return {
                ...state,
                dataCompleteProjectDataST: action.payload
            }

        default:
            return state;
    }
}