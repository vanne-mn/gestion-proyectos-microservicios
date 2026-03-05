const Etapa = require('../models/Etapa');

// Crear
exports.crearEtapa = async (req, res) => {
  try {
    const nueva = new Etapa(req.body);
    await nueva.save();
    res.status(201).json(nueva);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar
exports.listarEtapas = async (req, res) => {
  const lista = await Etapa.find();
  res.json(lista);
};

// Actualizar
exports.actualizarEtapa = async (req, res) => {
  const actualizada = await Etapa.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(actualizada);
};