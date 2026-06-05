const AirQualityRepository = require('../repositories/AirQualityRepository');

const getMonthlyTrends = async () => {
  const pipeline = [
    {
      $match: {
        date: { $exists: true },
        aqi: { $exists: true, $ne: null },
      },
    },
    {
      $project: {
        year: { $year: '$date' },
        month: { $month: '$date' },
        aqi: '$aqi',
      },
    },
    {
      $group: {
        _id: { year: '$year', month: '$month' },
        averageAqi: { $avg: '$aqi' },
        count: { $sum: 1 },
      },
    },
    {
      $sort: {
        '_id.year': 1,
        '_id.month': 1,
      },
    },
  ];

  return AirQualityRepository.aggregate(pipeline);
};

const getTopPollutedCities = async (limit = 10) => {
  const pipeline = [
    {
      $match: {
        aqi: { $exists: true, $ne: null },
      },
    },
    {
      $group: {
        _id: '$city',
        averageAqi: { $avg: '$aqi' },
        count: { $sum: 1 },
      },
    },
    {
      $sort: { averageAqi: -1 },
    },
    {
      $limit: limit,
    },
  ];

  return AirQualityRepository.aggregate(pipeline);
};

const getLeastPollutedCities = async (limit = 10) => {
  const pipeline = [
    {
      $match: {
        aqi: { $exists: true, $ne: null },
      },
    },
    {
      $group: {
        _id: '$city',
        averageAqi: { $avg: '$aqi' },
        count: { $sum: 1 },
      },
    },
    {
      $sort: { averageAqi: 1 },
    },
    {
      $limit: limit,
    },
  ];

  return AirQualityRepository.aggregate(pipeline);
};

const getPollutantSummary = async () => {
  const pipeline = [
    {
      $group: {
        _id: null,
        avgPm25: { $avg: '$pollutants.pm25' },
        avgPm10: { $avg: '$pollutants.pm10' },
        avgNo2: { $avg: '$pollutants.no2' },
        avgSo2: { $avg: '$pollutants.so2' },
        avgCo: { $avg: '$pollutants.co' },
        avgO3: { $avg: '$pollutants.o3' },
      },
    },
  ];

  const [result] = await AirQualityRepository.aggregate(pipeline);
  return result || {};
};

const getCityComparison = async (cities = [], limit = 10) => {
  const match = { aqi: { $exists: true, $ne: null } };
  if (Array.isArray(cities) && cities.length > 0) {
    match.city = { $in: cities.map((city) => city.toString().trim()) };
  }

  const pipeline = [
    { $match: match },
    {
      $group: {
        _id: '$city',
        averageAqi: { $avg: '$aqi' },
        averagePm25: { $avg: '$pollutants.pm25' },
        averagePm10: { $avg: '$pollutants.pm10' },
        averageNo2: { $avg: '$pollutants.no2' },
        averageSo2: { $avg: '$pollutants.so2' },
        averageCo: { $avg: '$pollutants.co' },
        averageO3: { $avg: '$pollutants.o3' },
      },
    },
    { $sort: { averageAqi: -1 } },
    { $limit: limit },
  ];

  return AirQualityRepository.aggregate(pipeline);
};

module.exports = {
  getMonthlyTrends,
  getTopPollutedCities,
  getLeastPollutedCities,
  getPollutantSummary,
  getCityComparison,
};
