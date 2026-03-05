const express = require('express');
const router = express.Router();
const controller = require('../controllers/tipoProyecto.controller');

router.post('/', controller.crearTipoProyecto);
router.get('/', controller.listarTiposProyecto);
router.get('/:id', controller.obtenerTipoProyecto);
router.put('/:id', controller.actualizarTipoProyecto);
router.delete('/:id', controller.eliminarTipoProyecto);

module.exports = router;