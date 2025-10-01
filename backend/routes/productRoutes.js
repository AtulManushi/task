const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { auth, isAdmin } = require('../middlewares/auth');
const upload = require('../middlewares/upload');

router.post('/', auth, isAdmin, upload.array('image', 5), productController.createProduct);
router.put('/:id', auth, isAdmin, upload.array('image', 5), productController.updateProduct);
router.get('/', auth, productController.getProducts);
router.get('/:id', auth, productController.getProduct);
router.delete('/:id', auth, isAdmin, productController.deleteProduct);

module.exports = router;
