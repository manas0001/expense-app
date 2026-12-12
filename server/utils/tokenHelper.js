const jwt = require('jsonwebtoken');
const { jwt_secret_key } = require('../config/config');

const createToken = async payload => {
  return jwt.sign(payload, jwt_secret_key, {
    expiresIn: '24h',
  });
};

const verifyToken = async token => {
  return jwt.verify(token, jwt_secret_key);
};

module.exports = { createToken, verifyToken };
