/*Rutas para autenticar usuarios*/
const router = require('express').Router();
const { check } = require('express-validator');
const authController = require('../controllers/authController');

const auth = require('../middleware/auth');

/*sesion usuario*/
/*api/auth*/ 
router.post('/auth/session',
	[
		check('username', 'Usuario no válido').not().isEmpty().trim().escape().isLength({ min: 6 }),
		check('password', 'El password debe ser minimo de 8 caracteres').isLength({ min: 8 })
	],
	authController.authenticateUser
);

router.get('/session/user', auth,
	authController.confirmUserAuthentication
);

module.exports = router;