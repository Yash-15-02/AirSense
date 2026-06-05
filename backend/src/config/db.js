const mongoose = require('mongoose');

function connectDatabase() {
  const uri = process.env.MONGO_URI;

  mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
}

module.exports = { connectDatabase };
