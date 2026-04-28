const express = require('express');
const router = express.Router();
const provinsiController = require('../controllers/provinsiController');

router.get('/', provinsiController.getAll);
router.get('/:id', provinsiController.getById);
router.post('/', provinsiController.create);
router.put('/:id', provinsiController.update);
router.delete('/:id', provinsiController.remove);

module.exports = router;