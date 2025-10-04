const express = require('express');
const userController = require('../controllers/user.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');
const router = express.Router();

router.get('/', authenticateToken, userController.getAllUsers);
router.get('/root', authenticateToken, userController.getRootUsers);
router.get('/:id', authenticateToken, userController.getUserById);
router.get('/parent/:parentId/children', authenticateToken, userController.getUsersByParentId);
router.post('/', userController.createUser); // Keep public for registration
router.put('/:id', authenticateToken, userController.updateUser);
router.delete('/:id', authenticateToken, userController.deleteUser);

module.exports = router;