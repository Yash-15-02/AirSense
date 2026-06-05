const express = require('express');
const { query } = require('express-validator');
const analyticsController = require('../controllers/analyticsController');
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const validateRequest = require('../middlewares/validateRequest.middleware');

const router = express.Router();

const adminAccess = [authenticate, authorize('admin', 'analyst')];

router.get(
  '/monthly',
  [query('limit').optional().isInt({ min: 1 }).toInt()],
  validateRequest,
  adminAccess,
  analyticsController.getMonthly
);

router.get(
  '/top-polluted',
  [query('limit').optional().isInt({ min: 1 }).toInt()],
  validateRequest,
  adminAccess,
  analyticsController.getTopPolluted
);

router.get(
  '/least-polluted',
  [query('limit').optional().isInt({ min: 1 }).toInt()],
  validateRequest,
  adminAccess,
  analyticsController.getLeastPolluted
);

router.get('/pollutants', adminAccess, analyticsController.getPollutants);
router.get(
  '/city-comparison',
  [
    query('cities').optional().isString(),
    query('limit').optional().isInt({ min: 1 }).toInt(),
  ],
  validateRequest,
  adminAccess,
  analyticsController.getCityComparison
);

module.exports = router;
