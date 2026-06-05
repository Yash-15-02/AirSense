const registerSchema = {
  name: 'string',
  email: 'string',
  password: 'string',
};

const loginSchema = {
  email: 'string',
  password: 'string',
};

module.exports = { registerSchema, loginSchema };
