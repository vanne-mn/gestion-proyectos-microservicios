const mongoose = require('mongoose');

const EtapaSchema = new mongoose.Schema({
  nombre: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Etapa', EtapaSchema);