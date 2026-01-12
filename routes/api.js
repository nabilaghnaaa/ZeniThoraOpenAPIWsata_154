const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const wisataController = require('../controllers/wisataController');
const { authenticateToken } = require('../middlewares/authMiddleware');
const { isAdmin } = require('../middlewares/adminMiddleware');

router.post('/register', authController.register);
router.post('/login', authController.login);

router.get('/profile', authenticateToken, authController.getProfile);
router.patch('/profile/regenerate-key', authenticateToken, authController.regenerateApiKey);
router.get('/search', authenticateToken, wisataController.getWisataByCity);

router.get('/admin/users', authenticateToken, isAdmin, authController.getAllUsers);
router.put('/admin/users/:id', authenticateToken, isAdmin, authController.updateUser);
router.delete('/admin/users/:id', authenticateToken, isAdmin, authController.deleteUser);

module.exports = router;