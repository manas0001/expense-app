const sequelize = require('../config/db-connection');
const { DataTypes } = require('sequelize');

const Payment = sequelize.define('Payment', {
  orderId: {
    type: DataTypes.STRING,
    primaryKey: true,
  },
  orderAmount: {
    type: DataTypes.STRING,
  },
  paymentSessionId: {
    type: DataTypes.STRING,
  },
  orderCurrency: {
    type: DataTypes.STRING,
  },
  paymentStatus: {
    type: DataTypes.STRING,
    defaultValue: 'Pending',
  },
});

module.exports = { Payment };
