/*Rutas para autenticar usuarios*/
const router = require('express').Router();
const { check } = require('express-validator');
const authenticatedIdentificationApiUPTOS = require('../middleware/authenticatedIdentificationApiUPTOS');
const auth = require('../middleware/auth');
const authOperatorController = require('../controllers/authOperatorController');
const optionsControllers = require('../controllers/optionsControllers');

/*sesion usuario*/
/*api/operator*/
router.post('/session',
	[
		check('username', 'Usuario no válido').not().isEmpty().trim().escape(),
		check('password', 'El password debe ser minimo de 8 caracteres').isLength({ min: 8 }),
		check('pin', 'Cedula no valida').isLength({ min: 8 })
	],
	authenticatedIdentificationApiUPTOS,
	authOperatorController.autenticarOperator
);

// Crear usuarios
router.post('/create_user',
	[
		check('username', 'Usuario no válido').not().isEmpty().trim().escape().isLength({ min: 6 }),
		check('type', 'Tipo Usuario no válido').not().isEmpty().trim().escape(),
		check('correo', 'Correo no valido').not().isEmpty().trim().escape().isEmail(),
		check('password', 'El password debe ser minimo de 8 caracteres').isLength({ min: 8 }),
		check('pin', 'Cedula no valida').isLength({ min: 8 })
	],
	auth,
	authenticatedIdentificationApiUPTOS,
	authOperatorController.createUser
);

// Mostrar tipos de usuarios
router.get('/type_user',
	auth,
	optionsControllers.typeUser
);

// Mostrar los usuarios
router.get('/show_user',
	auth,
	authOperatorController.showUser
);

// Crear usuarios
router.post('/edit_user',
	[
		check('id', 'ID no válido').not().isEmpty(),
		check('username', 'Usuario no válido').not().isEmpty().trim().escape().isLength({ min: 6 }),
		check('correo', 'Correo no valido').not().isEmpty().trim().escape().isEmail(),
		check('type', 'Tipo Usuario no válido').not().isEmpty().trim().escape(),
		check('status', 'Estado de Usuario no válido').not().isEmpty()
	],
	auth,
	authOperatorController.editUser
);



module.exports = router;