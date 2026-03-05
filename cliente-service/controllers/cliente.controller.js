const Cliente = require('../models/cliente');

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

// Obtener por ID
exports.obtenerCliente = async (req, res) => {
  const cliente = await Cliente.findById(req.params.id);
  res.json(cliente);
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

// Eliminar
exports.eliminarCliente = async (req, res) => {
  await Cliente.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Cliente eliminado" });
};