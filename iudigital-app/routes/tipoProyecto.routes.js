const express = require('express');
const router = express.Router();
const controller = require('../controllers/tipoProyecto.controller');

router.post('/', controller.crearTipoProyecto);
router.get('/', controller.listarTipoProyecto);
router.put('/:id', controller.actualizarTipoProyecto);

module.exports = router;