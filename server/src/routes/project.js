const router = require('express').Router();
const projectControllers = require('../controllers/projectControllers');
const auth = require('../middleware/auth');
const files = require('../middleware/files');
const authenticatedMatrixIdentificationApiUPTOS = require('../middleware/authenticatedMatrixIdentificationApiUPTOS');

/*sesion usuario proyecto*/
/*api/session*/
router.post('/create_project/st', auth,
    authenticatedMatrixIdentificationApiUPTOS,
    projectControllers.createProject
);

// buscar un grupo con proyecto 
router.get('/search_for_a_project_st', auth,
    projectControllers.searchForAProject
);

// edito un proyecto
router.post('/edit_project/st', auth,
    authenticatedMatrixIdentificationApiUPTOS,
    projectControllers.editProject
);

// Buscar datos para hacer avances
router.get('/look_for_data_to_progress_st', auth,
    projectControllers.lookForDataToProgress
);

router.post('/create_advance/st', auth,
    projectControllers.createAdvance
);

// Buscar estado del grupo y proyecto
router.get('/project_data_explorer_st', auth,
    projectControllers.projectDataExplorer
);

// Buscar un proyecto para defensa
router.get('/project_to_defend_st', auth,
    projectControllers.projectToDefend
);

// guardar archivos de la defensa de un proyecto
router.post('/save_defense_file_st', auth, files,
    projectControllers.saveDefenseFile
);

// guardar datos de la defensa de un proyecto
router.post('/save_defense_data_st', auth,
    projectControllers.saveDefenseData
);

// Buscar los proyectos finalisados
router.get('/search_finished_projects_st',
    projectControllers.searchFinishedProjects
);

// Buscando los datos de un proyecto terminado solo para el admin
router.get('/complete_project_data_st_admin', auth,
    projectControllers.completedProjectDataSTAdmin
);

// Buscando los datos de un proyecto terminado
router.get('/complete_project_data_st',
    projectControllers.completedProjectDataST
);


// Busco un id nuevo para registrar un proyecto completo  GET
router.get('/newIdForProject_st',
    projectControllers.newIdForProjectST
);

// Registro un proyecto ST completo  POST
router.post('/register_complete_project_st', auth,
    projectControllers.registerCompleteProjectST
);



  

module.exports = router;