const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { auth, isAdmin } = require('../middlewares/auth');

router.post('/', auth, orderController.createOrder);  
router.get('/', auth, orderController.getUserOrders); 
router.get('/admin', auth, isAdmin, orderController.getAllOrders);

module.exports = router;
