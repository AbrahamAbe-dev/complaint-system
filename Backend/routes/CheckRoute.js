const express = require('express');
const router = express.Router();
const { requireSessionToken } = require('../middleware/sessionMiddleware');
const AuthController = require('../controllers/auth.controller');
const { checkAuthorization } = require('../controllers/auth.controller');
const { authorizeRole } = require('../middleware/sessionMiddleware');


// Check token by header
router.get('/dashboard', requireSessionToken, AuthController.dashboard);


router.get('/authorize', authorizeRole, checkAuthorization);


module.exports = router;
