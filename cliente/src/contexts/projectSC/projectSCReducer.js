
export default (state, action) => {

    switch (action.type) {

        case "GET_GROUP_SC_DATA":

            return {
                ...state,
                groupSCData: action.payload,
            }

        case "FIND_A_PROJECT_GROUP_SC":

            return {
                ...state,
                aProjectGroupSC: action.payload,
            }

        case "CLEAR_PROJECT_SC_DATA":

            return {
                ...state,
                aProjectGroupSC: null,
                groupSCData: null,
                dataToFinishTheProject: null,
                aFinishedProjectRelatedToId: null,
            }

        case "SEARCH_FOR_DATA_TO_FINISH_PROJECT_SC":

            return {
                ...state,
                dataToFinishTheProject: action.payload,
            }

        case "THERE_IS_A_FINISHED_PROJECT_RELATED_TO_ID":

            return {
                ...state,
                aFinishedProjectRelatedToId: action.payload,
            }


        case "SEARCH_FINISHED_PROJECTS_SC":

            return {
                ...state,
                dataFinishedProjectsSC: action.payload
            }

        case "COMPLETE_PROJECT_DATA_SC":

            return {
                ...state,
                dataCompleteProjectDataSC: action.payload
            }

        default:
            return state;
    }
}