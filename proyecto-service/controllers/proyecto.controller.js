const Proyecto = require('../models/Proyecto');

// Crear
exports.crearProyecto = async (req, res) => {
  try {
    const nuevo = new Proyecto(req.body);
    await nuevo.save();  // ← AQUÍ estaba el error
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.listarProyectos = async (req, res) => {
  const lista = await Proyecto.find();
  res.json(lista);
};

// Actualizar
exports.actualizarProyecto = async (req, res) => {
  const actualizado = await Proyecto.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(actualizado);
};