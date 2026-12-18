const express = require('express');
const { userForgotPassword, resetPassword, updatepassword } = require('../controller/passwordController');
const router = express.Router();

router.post('/userforgotpassword', userForgotPassword);
router.get('/resetpassword/:uid', resetPassword);
router.get('/updatepassword/:uid', updatepassword);

module.exports = router;
