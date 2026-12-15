const express = require('express');
const userController = require('../controller/authController');
const authenticate = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/signup', userController.addUser);
router.post('/login', userController.loginUser);
router.get('/ispremium', authenticate, userController.isPremium);

module.exports = router;
