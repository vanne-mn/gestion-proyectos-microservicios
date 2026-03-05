const express = require('express');
const router = express.Router();
const controller = require('../controllers/universidad.controller');

router.post('/', controller.crearUniversidad);
router.get('/', controller.listarUniversidades);
router.get('/:id', controller.obtenerUniversidad);
router.put('/:id', controller.actualizarUniversidad);
router.delete('/:id', controller.eliminarUniversidad);

module.exports = router;