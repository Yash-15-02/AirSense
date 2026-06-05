const AirQualityRepository = require('../repositories/AirQualityRepository');

const DEFAULT_SORT = { date: -1 };
const supportedSortFields = ['date', 'aqi', 'city', 'aqiBucket'];

const normalizeString = (value) => (value ? value.toString().trim() : '');

const buildFilter = ({ search, city, aqiBucket, startDate, endDate, minAqi, maxAqi }) => {
  const filter = {};

  if (search) {
    const pattern = new RegExp(normalizeString(search), 'i');
    filter.$or = [
      { city: pattern },
      { normalizedCity: pattern },
      { aqiBucket: pattern },
    ];
  }

  if (city) {
    filter.normalizedCity = normalizeString(city).toLowerCase();
  }

  if (aqiBucket) {
    filter.aqiBucket = new RegExp(`^${normalizeString(aqiBucket)}$`, 'i');
  }

  if (startDate || endDate) {
    filter.date = {};
    if (startDate) {
      filter.date.$gte = new Date(startDate);
    }
    if (endDate) {
      filter.date.$lte = new Date(endDate);
    }
  }

  if (minAqi !== undefined || maxAqi !== undefined) {
    filter.aqi = {};
    if (minAqi !== undefined) {
      filter.aqi.$gte = Number(minAqi);
    }
    if (maxAqi !== undefined) {
      filter.aqi.$lte = Number(maxAqi);
    }
  }

  return filter;
};

const buildSort = ({ sortBy, sortOrder }) => {
  const order = sortOrder === 'asc' ? 1 : -1;
  if (supportedSortFields.includes(sortBy)) {
    return { [sortBy]: order };
  }
  return DEFAULT_SORT;
};

const buildPagination = (query) => {
  const page = Math.max(1, Number(query.page) || 1);
  const limit = Math.min(100, Number(query.limit) || 20);
  const skip = (page - 1) * limit;

  return { page, limit, skip };
};

const getAirQualityList = async (query) => {
  const { page, limit, skip } = buildPagination(query);
  const filter = buildFilter(query);
  const sort = buildSort(query);

  const [records, total] = await Promise.all([
    AirQualityRepository.find(filter, { skip, limit, sort }),
    AirQualityRepository.countDocuments(filter),
  ]);

  return {
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
    records,
  };
};

const getCityDetails = async (city, query) => {
  const normalizedCity = normalizeString(city).toLowerCase();
  const { page, limit, skip } = buildPagination(query);
  const filter = buildFilter({ ...query, city: normalizedCity });
  const sort = buildSort(query);

  const [records, total] = await Promise.all([
    AirQualityRepository.find(filter, { skip, limit, sort }),
    AirQualityRepository.countDocuments(filter),
  ]);

  const [summary] = await AirQualityRepository.aggregate([
    { $match: { normalizedCity } },
    { $sort: { date: -1 } },
    {
      $group: {
        _id: '$normalizedCity',
        latestAqi: { $first: '$aqi' },
        latestDate: { $first: '$date' },
        latestRecord: { $first: '$$ROOT' },
        averageAqi: { $avg: '$aqi' },
        highestAqi: { $max: '$aqi' },
        lowestAqi: { $min: '$aqi' },
        recordCount: { $sum: 1 },
      },
    },
  ]);

  return {
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
    city: {
      name: city,
      normalizedCity,
      statistics: {
        averageAqi: summary?.averageAqi || null,
        highestAqi: summary?.highestAqi || null,
        lowestAqi: summary?.lowestAqi || null,
        latestAqi: summary?.latestAqi || null,
        latestDate: summary?.latestDate || null,
        recordCount: summary?.recordCount || 0,
      },
      latestRecord: summary?.latestRecord || null,
    },
    records,
  };
};

const filterAirQuality = async (query) => {
  return getAirQualityList(query);
};

module.exports = {
  getAirQualityList,
  getCityDetails,
  filterAirQuality,
};
