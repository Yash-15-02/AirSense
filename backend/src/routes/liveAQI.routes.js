const express = require('express');
const { param } = require('express-validator');
const liveAQIController = require('../controllers/liveAQIController');
const { authenticate } = require('../middlewares/auth.middleware');
const validateRequest = require('../middlewares/validateRequest.middleware');

const router = express.Router();

router.get('/all', authenticate, liveAQIController.getLiveAll);
router.get(
  '/:city',
  [param('city').notEmpty().withMessage('City parameter is required')],
  validateRequest,
  authenticate,
  liveAQIController.getLiveByCity
);

module.exports = router;
