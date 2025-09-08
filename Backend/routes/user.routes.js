const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');


router.get('/', userController.getAllUsers);

router.get('/createuser', userController.createUser);




module.exports = router;
