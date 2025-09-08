const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/auth.controller');


// Login Endpoint
router.get('/login', AuthController.login);

// Logout Endpoint
router.get('/logout',AuthController.logout);



module.exports = router;