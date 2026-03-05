const TipoProyecto = require('../models/TipoProyecto');

// Crear
exports.crearTipoProyecto = async (req, res) => {
  try {
    const nuevo = new TipoProyecto(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar
exports.listarTiposProyecto = async (req, res) => {
  const lista = await TipoProyecto.find();
  res.json(lista);
};

// Obtener por ID
exports.obtenerTipoProyecto = async (req, res) => {
  const tipo = await TipoProyecto.findById(req.params.id);
  res.json(tipo);
};

// Actualizar
exports.actualizarTipoProyecto = async (req, res) => {
  const actualizado = await TipoProyecto.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(actualizado);
};

// Eliminar
exports.eliminarTipoProyecto = async (req, res) => {
  await TipoProyecto.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Tipo de proyecto eliminado" });
};