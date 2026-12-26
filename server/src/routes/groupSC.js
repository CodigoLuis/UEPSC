const router = require('express').Router();
const groupSCControllers = require('../controllers/groupSCControllers');
const auth = require('../middleware/auth');
const authenticatedArrayIdentificationApiUPTOS = require('../middleware/authenticatedArrayIdentificationApiUPTOS');
const validateStudentSCMatrix = require('../middleware/validateStudentSCMatrix');

/*sesion usuario grupos*/
/*api/session*/

// Creo un grupo socio tecnológico 
router.post('/create_group/sc', auth,
    validateStudentSCMatrix,
    authenticatedArrayIdentificationApiUPTOS,
    groupSCControllers.createGroupSC
);

// Edito un grupo SC
router.post('/edit_group/sc', auth,
    validateStudentSCMatrix,
    authenticatedArrayIdentificationApiUPTOS,
    groupSCControllers.editGroupSC
);

// Busco los grupos sc sin proyecto
router.get('/search_groups_sc/no_project', auth,
    groupSCControllers.searchGroupsWithoutProjectsSC
);

// Busco un grupo sin proyecto
router.get('/find_a_group_without_project_sc', auth,
    groupSCControllers.findAGroupWithoutAProjectSC
);

// Elimino un grupo SC 
router.get('/delete_group/sc', auth,
    groupSCControllers.deleteGroupSC
);

// Busco los grupos con proyecto sc
router.get('/search_groups_sc/project', auth,
    groupSCControllers.searchGroupsWithProjectsSC
);

// Busco los periodos SC
router.get('/option/periods/sc', auth,
    groupSCControllers.searchPeriodsSC
);

// Edito un periodo SC
router.get('/option/edit_periods/sc', auth,
    groupSCControllers.editPeriodsSC
);


module.exports = router; 