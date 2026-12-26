const router = require('express').Router();
const optionsControllers = require('../controllers/optionsControllers');
const auth = require('../middleware/auth');

/*/api/options*/
// Muestro los municipios
router.get('/municipalities',
optionsControllers.municipalities
);

// Muestro las parroquias
router.get('/parishes',
optionsControllers.parishes
);

// Muestro los tipos de proyectos
router.get('/type_projects',
	optionsControllers.typeProjects
);

// Muestro las lineas de investigacion
router.get('/line_research',
	optionsControllers.lineOfResearch
);

// Crear una comunidad
router.get('/create_community', auth,
	optionsControllers.createCommunity
);

// Muestro las comunidad
router.get('/community', 
	optionsControllers.community
);

// Editar una comunidad
router.get('/edit_community', auth,
	optionsControllers.editCommunity
);

// Crear un consejo comunal
router.get('/create_communal_council', auth,
	optionsControllers.createCommunalCouncil
);

// Muestro los consejos comunales
router.get('/communal_council',
	optionsControllers.communalCouncil
);

// editar un consejo comunal
router.get('/edit_communal_council', auth,
	optionsControllers.editCommunalCouncil
);

// Crear una metodologia
router.get('/create_methodology', auth,
	optionsControllers.createMethodology
);

// Mostrar las metodologia
router.get('/methodology',
	optionsControllers.methodology
);

// editar una metodologia
router.get('/edit_methodology', auth,
	optionsControllers.editMethodology
);





module.exports = router;