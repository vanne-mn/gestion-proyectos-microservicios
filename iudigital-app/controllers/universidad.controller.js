const Universidad = require('../models/Universidad');

// Crear
exports.crearUniversidad = async (req, res) => {
  try {
    const nueva = new Universidad(req.body);
    await nueva.save();
    res.status(201).json(nueva);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar
exports.listarUniversidades = async (req, res) => {
  const lista = await Universidad.find();
  res.json(lista);
};

// Actualizar
exports.actualizarUniversidad = async (req, res) => {
  const actualizada = await Universidad.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(actualizada);
};