const express = require('express');
const router = express.Router();
const controller = require('../controllers/cliente.controller');

router.post('/', controller.crearCliente);
router.get('/', controller.listarClientes);
router.put('/:id', controller.actualizarCliente);

module.exports = router;