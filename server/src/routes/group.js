const router = require('express').Router();
const groupControllers = require('../controllers/groupControllers');
const auth = require('../middleware/auth');
const validateStudentMatrix = require('../middleware/validateStudentMatrix');

/*sesion usuario grupos*/
/*api/session*/

// Creo un grupo socio tecnológico
router.post('/create_group/st', auth,
    validateStudentMatrix,
    groupControllers.createGroupST
);
 
// Edito un grupo socio tecnológico
router.post('/edit_group/st', auth,
    validateStudentMatrix,
    groupControllers.editGroupST
);

// Elimino un grupo socio tecnológico
router.get('/delete_group/st', auth,
    groupControllers.deleteGroupST
);

// Busco los grupos sin proyecto
router.get('/search_groups_st/no_project', auth,
    groupControllers.searchGroupsWithoutProjectsST
);

// Busco un grupo sin proyecto
router.get('/find_a_group_without_project_st', auth, 
    groupControllers.findAGroupWithoutAProjectST
);

// Buscar los planes, periodos, trayectos y secciones
router.get('/search_periods_routes_and_sections_st', auth,
    groupControllers.searchPeriodsRoutesAndSectionsST 
);
 
// Buscar los planes, periodos, trayectos y secciones donde este el docente de aula que inicio secion
router.get('/search_periods_routes_and_sections_of_teacher_st', auth,
    groupControllers.searchPeriodsRoutesAndSectionsOfTeacherST 
);

// Busco los grupos con proyecto
router.get('/search_groups_st/project', auth,
    groupControllers.searchGroupsWithProjectsST
);


module.exports = router;