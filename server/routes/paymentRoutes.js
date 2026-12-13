const express = require('express');
const router = express.Router();
const cashfreeController = require('../controller/cashfreeController');

router.get('/', cashfreeController.getPaymentPage);
router.post('/pay', cashfreeController.processPayment);
router.get('/payment-status/:orderId', cashfreeController.getPaymentStatus);

module.exports = router;
