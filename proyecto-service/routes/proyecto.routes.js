const express = require('express');
const router = express.Router();
const controller = require('../controllers/proyecto.controller');

router.post('/', controller.crearProyecto);
router.get('/', controller.listarProyectos);
router.put('/:id', controller.actualizarProyecto);

module.exports = router;