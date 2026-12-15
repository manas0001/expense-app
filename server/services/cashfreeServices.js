const { Cashfree, CFEnvironment } = require('cashfree-pg');
const { x_client_id, x_client_secret } = require('../config/config');

const cashfree = new Cashfree(CFEnvironment.SANDBOX, x_client_id, x_client_secret);

const createOrder = async (orderAmount, orderCurrency = 'INR', orderId, customerId, customerPhone) => {
  try {
    const expiryDate = new Date(Date.now() + 20 * 60 * 1000);
    const formattedExpiryDate = expiryDate.toISOString();

    const request = {
      order_amount: orderAmount,
      order_currency: orderCurrency,
      order_id: orderId,
      customer_details: {
        customer_id: customerId,
        customer_phone: customerPhone,
      },
      order_meta: {
        return_url: 'http://localhost:3000/api/payment/payment-status/{order_id}',
        payment_methods: 'cc,dc,upi',
      },
      order_expiry_time: formattedExpiryDate,
    };

    console.log(request);
    const response = await cashfree.PGCreateOrder(request);
    return response.data.payment_session_id;
  } catch (error) {
    console.error('Cashfree create order failed:', error.response?.status, error.response?.data ?? error.message);
    throw error;
  }
};

module.exports = { createOrder, cashfree };
