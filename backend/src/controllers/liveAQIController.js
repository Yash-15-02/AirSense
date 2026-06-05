const openAQService = require('../services/openAQService');

const getLiveByCity = async (req, res, next) => {
  try {
    const data = await openAQService.getLatestAQIByCity(req.params.city);
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

const getLiveAll = async (req, res, next) => {
  try {
    const data = await openAQService.getAllCachedAQI();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getLiveByCity,
  getLiveAll,
};
