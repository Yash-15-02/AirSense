const User = require('../models/User');

const create = async (data) => {
  const user = new User(data);
  return user.save();
};

const findByEmail = async (email) => {
  return User.findOne({ email });
};

const findById = async (id) => {
  return User.findById(id);
};

module.exports = { create, findByEmail, findById };
