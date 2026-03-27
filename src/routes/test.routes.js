const express = require('express');
const router = express.Router();
const testController = require('../controllers/test.controller');

// Definimos la ruta GET /api/test/
router.get('/', testController.testConnection);

module.exports = router;
