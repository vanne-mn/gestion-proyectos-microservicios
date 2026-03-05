const Cliente = require('../models/Cliente');

// Crear
exports.crearCliente = async (req, res) => {
  try {
    const nuevo = new Cliente(req.body);
    await nuevo.save();
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar
exports.listarClientes = async (req, res) => {
  const lista = await Cliente.find();
  res.json(lista);
};

// Actualizar
exports.actualizarCliente = async (req, res) => {
  const actualizado = await Cliente.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(actualizado);
};