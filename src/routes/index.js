const express = require('express');
const userRoutes = require('./user.routes');
const authRoutes = require('./auth.routes');
const healthCheckRoutes = require('./healtCheck.routes');
const router = express.Router();

router.use('/auth', authRoutes);
router.use('/user', userRoutes);
router.use('/health', healthCheckRoutes);

module.exports = router;