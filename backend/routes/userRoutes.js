const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { auth, isAdmin } = require('../middlewares/auth');

// Only admin can perform CRUD on users
router.post('/create', auth, isAdmin, userController.createUser);
router.get('/getUsers', auth, isAdmin, userController.getUsers);
router.get('/getUser/:id', auth, isAdmin, userController.getUser);
router.put('/updateUser/:id', auth, isAdmin, userController.updateUser);
router.delete('/deleteUser/:id', auth, isAdmin, userController.deleteUser);

module.exports = router;
