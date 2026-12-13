const { Cashfree, CFEnvironment } = require('cashfree-pg');

const cashfree = new Cashfree(
  CFEnvironment.SANDBOX,
  'TEST430329ae80e0f32e41a393d78b923034',
  'TESTaf195616268bd6202eeb3bf8dc458956e7192a85'
);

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
