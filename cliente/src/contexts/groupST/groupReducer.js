
export default (state, action) => {

    switch (action.type) {

        case "SEARCH_GROUPS_WITHOUT_PROJECTS_ST":

            return {
                ...state,
                groupsWithoutProjects: action.payload,
            }

        case "FIND_A_GROUP_WITHOUT_A_PROJECT_ST":

            return {
                ...state,
                aGroupWithoutAProject: action.payload,
            }

        case "CLEAR_GROUP_VARIABLE_DATA_WITHOUT_PROJECT_ST":

            return {
                ...state,
                aGroupWithoutAProject: null,
                groupsWithoutProjects: null,
                groupsWithProjects: null,
                optionPlanPeriodoTrayectoSeccion: null
            }

        case "SEARCH_THE_PERIODS_ROUTES_AND_SECTION_ST":

            return {
                ...state,
                optionPlanPeriodoTrayectoSeccion: action.payload,
            }

        case "SEARCH_THE_PERIODS_ROUTES_AND_SECTION_OF_TEACHER_ST":

            return {
                ...state,
                optionPlanPeriodoTrayectoSeccion: action.payload,
            }

        case "SEARCH_GROUPS_WITH_PROJECTS_ST": 

            return {
                ...state,
                groupsWithProjects: action.payload,
            }

        default:
            return state;
    }
}