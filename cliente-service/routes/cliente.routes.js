const express = require('express');
const router = express.Router();
const controller = require('../controllers/cliente.controller');

router.post('/', controller.crearCliente);
router.get('/', controller.listarClientes);
router.get('/:id', controller.obtenerCliente);
router.put('/:id', controller.actualizarCliente);
router.delete('/:id', controller.eliminarCliente);

module.exports = router;