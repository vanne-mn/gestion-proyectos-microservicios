const mongoose = require('mongoose');

const EtapaSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  descripcion: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Etapa', EtapaSchema);