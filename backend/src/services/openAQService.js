const axios = require('axios');
const LiveAQIRepository = require('../repositories/liveAQI.repository');
const AppError = require('../utils/appError');

const OPENAQ_URL = 'https://api.openaq.org/v2/latest';
const CACHE_TTL_MS = 10 * 60 * 1000;

const buildHeaders = () => {
  if (process.env.OPENAQ_API_KEY) {
    return { Authorization: `Bearer ${process.env.OPENAQ_API_KEY}` };
  }
  return {};
};

const normalizeCity = (city) => city.toString().trim();

const parseOpenAQPayload = (result) => {
  const measurements = (result.measurements || []).map((measurement) => ({
    parameter: measurement.parameter,
    value: measurement.value,
    unit: measurement.unit,
    lastUpdated: measurement.lastUpdated,
    sourceName: measurement.sourceName,
  }));

  return {
    city: result.city,
    location: result.location,
    country: result.country,
    measurements,
    fetchedAt: new Date().toISOString(),
    source: 'openaq',
  };
};

const fetchLiveData = async (city) => {
  const response = await axios.get(OPENAQ_URL, {
    params: {
      city: normalizeCity(city),
      limit: 1,
      page: 1,
      offset: 0,
      sort: 'desc',
      order_by: 'lastUpdated',
    },
    headers: buildHeaders(),
    timeout: 15000,
  });

  const result = response.data?.results?.[0];
  if (!result) {
    throw new AppError(`No live AQI data available for ${city}`, 404);
  }

  return parseOpenAQPayload(result);
};

const getLatestAQIByCity = async (city) => {
  if (!city) {
    throw new AppError('City parameter is required', 400);
  }

  const normalizedCity = normalizeCity(city).toLowerCase();
  const cached = await LiveAQIRepository.findByCity(normalizedCity);
  const now = new Date();

  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  const liveData = await fetchLiveData(city);
  await LiveAQIRepository.upsertCache(city, normalizedCity, liveData, CACHE_TTL_MS);
  return liveData;
};

const getAllCachedAQI = async () => {
  return LiveAQIRepository.findAll();
};

module.exports = {
  getLatestAQIByCity,
  getAllCachedAQI,
};
