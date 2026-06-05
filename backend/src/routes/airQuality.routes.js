const express = require('express');
const { query, param } = require('express-validator');
const airQualityController = require('../controllers/airQualityController');
const { authenticate } = require('../middlewares/auth.middleware');
const validateRequest = require('../middlewares/validateRequest.middleware');

const router = express.Router();

router.get(
  '/',
  [
    query('page').optional().isInt({ min: 1 }).toInt(),
    query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
    query('sortBy').optional().isIn(['date', 'aqi', 'city', 'aqiBucket']),
    query('sortOrder').optional().isIn(['asc', 'desc']),
    query('city').optional().isString(),
    query('aqiBucket').optional().isString(),
    query('startDate').optional().isISO8601(),
    query('endDate').optional().isISO8601(),
  ],
  validateRequest,
  authenticate,
  airQualityController.getAirQuality
);

router.get(
  '/filter',
  [
    query('page').optional().isInt({ min: 1 }).toInt(),
    query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
    query('sortBy').optional().isIn(['date', 'aqi', 'city', 'aqiBucket']),
    query('sortOrder').optional().isIn(['asc', 'desc']),
    query('search').optional().isString(),
    query('city').optional().isString(),
    query('aqiBucket').optional().isString(),
    query('startDate').optional().isISO8601(),
    query('endDate').optional().isISO8601(),
  ],
  validateRequest,
  authenticate,
  airQualityController.filterAirQuality
);

router.get(
  '/:city',
  [param('city').notEmpty().withMessage('City parameter is required')],
  validateRequest,
  authenticate,
  airQualityController.getAirQualityByCity
);

module.exports = router;
