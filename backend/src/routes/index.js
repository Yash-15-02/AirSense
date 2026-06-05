const express = require('express');
const authRoutes = require('./auth.routes');
const airQualityRoutes = require('./airQuality.routes');
const analyticsRoutes = require('./analytics.routes');
const liveAQIRoutes = require('./liveAQI.routes');
const userRoutes = require('./user.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/airquality', airQualityRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/live', liveAQIRoutes);
router.use('/users', userRoutes);

module.exports = router;
