const express = require('express');
const router = express.Router();
const controller = require('../controllers/universidad.controller');

router.post('/', controller.crearUniversidad);
router.get('/', controller.listarUniversidades);
router.put('/:id', controller.actualizarUniversidad);

module.exports = router;
