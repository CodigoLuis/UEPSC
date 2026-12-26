const router = require('express').Router();
const projectSCControllers = require('../controllers/projectSCControllers');
const auth = require('../middleware/auth');
const files = require('../middleware/files');
const authenticatedMatrixIdentificationApiUPTOS = require('../middleware/authenticatedMatrixIdentificationApiUPTOS');

/*sesion usuario proyecto*/
/*api/session*/
router.post('/create_project/sc', auth,
    authenticatedMatrixIdentificationApiUPTOS,
    projectSCControllers.createProjectSC
);

// buscar un grupo con proyecto sc
router.get('/search_for_a_project_sc', auth,
    projectSCControllers.searchForAProjectSC
);

// edito un proyecto
router.post('/edit_project/sc', auth,
    authenticatedMatrixIdentificationApiUPTOS,
    projectSCControllers.editProjectSC
);

// Buscar datos para terminar el Proyecto de SC
router.get('/search_for_data_To_finish_project_sc', auth,
    projectSCControllers.searchForDataToFinishAProjectSC
);

// últimos datos de proyecto guardados del SC
router.post('/last_saved_project_data_sc', auth,
    projectSCControllers.lastSavedProjectDataSC
);

// Busco a ver si existe un proyecto terminado relacionadon con el id GET
router.get('/there_is_a_finished_project_related_to_Id', auth,
    projectSCControllers.thereIsAFinishedProjectRelatedToId
);

// Busco a ver si existe un proyecto terminado relacionadon con los estudiantes que resivo POST 
router.post('/there_is_a_completed_project_related_to_the_students_i_receive', auth,
    projectSCControllers.thereIsACompletedProjectRelatedToTheStudentsIReceive
);

// Registro la convalidacion de un proyecto registrado POST
router.post('/project_validation_sc', auth,
    projectSCControllers.projectValidation
);

// guardar archivos del proyecto 
router.post('/save_project_file_sc', auth, files,
    projectSCControllers.saveProjectFile
);

// Buscar los proyectos finalisados SC
router.get('/search_finished_projects_sc',
    projectSCControllers.searchFinishedProjectsSC
); 

// Buscando los datos de un proyecto de SC terminado
router.get('/complete_project_data_sc',
    projectSCControllers.completedProjectDataSC
);



  

module.exports = router;