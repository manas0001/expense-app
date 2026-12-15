const express = require('express');
const router = express.Router();
const cashfreeController = require('../controller/cashfreeController');
const authenticate = require('../middleware/authMiddleware');

router.use(authenticate);

router.post('/pay', cashfreeController.processPayment);
router.get('/payment-status/:orderId', cashfreeController.getPaymentStatus);

module.exports = router;
