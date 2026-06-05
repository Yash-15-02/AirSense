const analyticsService = require('../services/analyticsService');

const getMonthly = async (req, res, next) => {
  try {
    const data = await analyticsService.getMonthlyTrends();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

const getTopPolluted = async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 10;
    const data = await analyticsService.getTopPollutedCities(limit);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

const getLeastPolluted = async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 10;
    const data = await analyticsService.getLeastPollutedCities(limit);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

const getPollutants = async (req, res, next) => {
  try {
    const data = await analyticsService.getPollutantSummary();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

const getCityComparison = async (req, res, next) => {
  try {
    const limit = Number(req.query.limit) || 10;
    const cities = req.query.cities ? req.query.cities.split(',').map((city) => city.trim()).filter(Boolean) : [];
    const data = await analyticsService.getCityComparison(cities, limit);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMonthly,
  getTopPolluted,
  getLeastPolluted,
  getPollutants,
  getCityComparison,
};
