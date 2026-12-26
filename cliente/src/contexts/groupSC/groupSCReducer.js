import moment from 'moment';

export default (state, action) => {

    switch (action.type) {

        case "SEARCH_GROUPS_WITHOUT_PROJECTS_SC":

            return {
                ...state,
                groupsSCWithoutProjects: action.payload,
            }

        case "FIND_A_GROUP_WITHOUT_A_PROJECT_SC":

            return {
                ...state,
                aGroupSCWithoutAProject: action.payload,
            }

        case "CLEAR_GROUP_VARIABLE_DATA_WITHOUT_PROJECT_SC":

            return {
                ...state,
                aGroupSCWithoutAProject: null,
                groupsSCWithoutProjects: null,
                groupsWithProjectsSC: null,
            }

        case "SEARCH_GROUPS_WITH_PROJECTS_SC":

            return {
                ...state,
                groupsWithProjectsSC: action.payload,
            }

        case "SEARCH_PERIODS_SC":

            return {
                ...state,
                allPeriodsSC: action.payload,
            }

        default:
            return state; 
    }
}