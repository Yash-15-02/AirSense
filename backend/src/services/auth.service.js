const bcrypt = require('bcryptjs');
const authRepository = require('../repositories/user.repository');
const AppError = require('../utils/appError');

const register = async (payload) => {
  const existingUser = await authRepository.findByEmail(payload.email);
  if (existingUser) {
    throw new AppError('Email already registered', 409);
  }

  const hashedPassword = await bcrypt.hash(payload.password, 12);
  return authRepository.create({
    name: payload.name,
    email: payload.email,
    password: hashedPassword,
    role: payload.role || 'user',
  });
};

const login = async (payload) => {
  return authRepository.findByEmail(payload.email);
};

module.exports = { register, login };
