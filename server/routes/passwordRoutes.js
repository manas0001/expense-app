const express = require('express');
const { userForgotPassword } = require('../controller/passwordController');
const router = express.Router();

router.post('/userforgotpassword', userForgotPassword);

module.exports = router;
