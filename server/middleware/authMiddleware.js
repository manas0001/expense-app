const { verifyToken } = require('../utils/tokenHelper');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader && !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        status: 'fail',
        message: 'Access token required.',
      });
    }
    console.log(authHeader.split(' '));
    const token = authHeader.split(' ')[1];
    console.log(token);
    const decoded = await verifyToken(token);
    console.log(decoded);
    req.user = decoded;
    console.log('Next----------------');
    next();
  } catch (error) {
    console.log('Error in authenticate: ', error);
    res.status(401).json({
      status: 'fail',
      message: 'Access token invalid or expired',
    });
  }
};

module.exports = authenticate;
