const validate = (schema) => (req, res, next) => {
  req.body = req.body || {};
  next();
};

module.exports = { validate };
