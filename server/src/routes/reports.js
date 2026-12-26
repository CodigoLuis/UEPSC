/*Rutas para autenticar usuarios*/
const router = require('express').Router();
const { check } = require('express-validator');
const reportsSCControllers = require('../controllers/reportsSCControllers');
const reportsSTControllers = require('../controllers/reportsSTControllers');

const auth = require('../middleware/auth');

/*sesion usuario*/
/*api/auth*/ 

// EXCEL
router.get('/formato1_st', auth,
reportsSTControllers.formato1ST
);

// PDF
router.get('/formato2_st', auth,
reportsSTControllers.formato2ST
);

// PDF
router.get('/downloader/formato2_st',
reportsSTControllers.downloader2ST
);

// EXCEL
router.get('/formato3_st', auth,
reportsSTControllers.formato3ST
);



// EXCEL
router.get('/formato4_sc', auth,
reportsSCControllers.formato4SC
);



module.exports = router;