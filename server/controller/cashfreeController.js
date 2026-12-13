const path = require('path');

const { createOrder, cashfree } = require('../services/cashfreeServices');
const { Payment } = require('../models/paymentModel');

const getPaymentPage = (req, res) => {
  res.sendFile(path.join(__dirname, '../views/index.html'));
};

const processPayment = async (req, res) => {
  const orderId = 'ORDER' + Date.now();
  const orderAmount = 2000;
  const orderCurrency = 'INR';
  const customerId = '1';
  const customerPhone = '9999999999';

  try {
    const paymentSessionId = await createOrder(orderAmount, orderCurrency, orderId, customerId, customerPhone);

    await Payment.create({
      orderId,
      paymentSessionId,
      orderAmount,
      orderCurrency,
      paymentStatus: 'Pending',
    });

    res.json({ paymentSessionId, orderId });
  } catch (error) {
    console.log('Error in processPayment: ', error.message);
    res.status(500).json({ status: 'fail', message: error.message });
  }
};

const getPaymentStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    console.log(req.params);
    console.log(orderId);

    const response = await cashfree.PGOrderFetchPayments(orderId);
    let getOrderResponse = response.data;
    let orderStatus;
    if (getOrderResponse.filter(transaction => transaction.payment_status === 'SUCCESS').length > 0) {
      orderStatus = 'Success';
    } else if (getOrderResponse.filter(transaction => transaction.payment_status === 'PENDING').length > 0) {
      orderStatus = 'Pending';
    } else {
      orderStatus = 'Failure';
    }
    console.log('Payment status: ', orderStatus);
    res.status(200).json({ orderStatus });
  } catch (error) {
    console.error('getPaymentStatus failed:', error.response?.status, error.response?.data ?? error.message);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPaymentPage,
  processPayment,
  getPaymentStatus,
};
