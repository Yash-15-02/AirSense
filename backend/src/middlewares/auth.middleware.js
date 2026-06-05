const jwt = require('jsonwebtoken');
const AppError = require('../utils/appError');
const userRepository = require('../repositories/user.repository');
const { jwtSecret } = require('../config');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('Authorization header missing or malformed', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, jwtSecret);
    const user = await userRepository.findById(decoded.id);
    if (!user) {
      throw new AppError('User not found', 401);
    }

    req.user = { id: user._id, email: user.email, role: user.role };
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return next(new AppError('Invalid or expired token', 401));
    }
    next(error);
  }
};

const authorize = (...allowedRoles) => (req, res, next) => {
  if (!req.user) {
    return next(new AppError('User not authenticated', 401));
  }

  if (!allowedRoles.includes(req.user.role)) {
    return next(new AppError('Unauthorized access', 403));
  }

  next();
};

module.exports = { authenticate, authorize };
