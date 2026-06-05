const airQualityService = require('../services/airQuality.service');

const getAirQuality = async (req, res, next) => {
  try {
    const result = await airQualityService.getAirQualityList(req.query);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

const getAirQualityByCity = async (req, res, next) => {
  try {
    const result = await airQualityService.getCityDetails(req.params.city, req.query);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

const filterAirQuality = async (req, res, next) => {
  try {
    const result = await airQualityService.filterAirQuality(req.query);
    res.json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAirQuality,
  getAirQualityByCity,
  filterAirQuality,
};
