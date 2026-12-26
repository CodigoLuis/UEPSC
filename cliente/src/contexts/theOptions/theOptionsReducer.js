
export default (state, action) => {

    switch (action.type) { 

        case "GET_MUNICIPALITIES":

            return {
                ...state,
                allMunicipalities: action.payload,
            }

        case "GET_PARISHES":

            return {
                ...state,
                allParishes: action.payload,
            }

        case "GET_TYPE_PROJECTS":

            return {
                ...state,
                allTypeProjects: action.payload,
            }

        case "GET_LINE_RESEARCH":

            return {
                ...state,
                allLineResearch: action.payload,
            }

        case "GET_COMMUNITY":

            return {
                ...state,
                dataCommunity: action.payload,
            }

        case "GET_COMMUNAL_COUNCIL":

            return {
                ...state,
                dataCommunalCouncil: action.payload,
            }

        case "GET_METHODOLOGY":

            return {
                ...state,
                dataMethodology: action.payload,
            }
    
        default:
            return state;
    }
}