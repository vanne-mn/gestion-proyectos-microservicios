const mongoose = require('mongoose');

const UniversidadSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  ciudad: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Universidad', UniversidadSchema);