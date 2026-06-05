const userRepository = require('../repositories/user.repository');

const getProfile = async (userId) => {
  return userRepository.findById(userId);
};

module.exports = { getProfile };
