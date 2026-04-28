const express = require('express');
const router = express.Router();
const kabkoController = require('../controllers/kabkoController');

router.get('/', kabkoController.getAll);
router.get('/provinsi/:id_provinsi', kabkoController.getByProvinsi);
router.get('/:id', kabkoController.getById);
router.post('/', kabkoController.create);
router.put('/:id', kabkoController.update);
router.delete('/:id', kabkoController.remove);

module.exports = router;