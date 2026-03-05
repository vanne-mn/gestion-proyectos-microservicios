const express = require('express');
const router = express.Router();
const controller = require('../controllers/etapa.controller');

router.post('/', controller.crearEtapa);
router.get('/', controller.listarEtapas);
router.put('/:id', controller.actualizarEtapa);

module.exports = router;