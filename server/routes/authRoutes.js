const express = require('express');
const userController = require('../controller/authController');
const router = express.Router();

router.post('/signup', userController.addUser);
router.post('/login', userController.loginUser);

module.exports = router;
