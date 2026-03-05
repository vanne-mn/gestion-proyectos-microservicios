const mongoose = require('mongoose');

const UniversidadSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  direccion: { type: String, required: true },
  telefono: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Universidad', UniversidadSchema);