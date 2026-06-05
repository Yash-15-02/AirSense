const LiveAQICache = require('../models/LiveAQICache');

class LiveAQIRepository {
  static async findByCity(normalizedCity) {
    return LiveAQICache.findOne({ normalizedCity });
  }

  static async findAll() {
    return LiveAQICache.find({}).sort({ fetchedAt: -1 });
  }

  static async upsertCache(city, normalizedCity, data, ttlMs = 600000) {
    const expiresAt = new Date(Date.now() + ttlMs);
    return LiveAQICache.findOneAndUpdate(
      { normalizedCity },
      {
        city,
        normalizedCity,
        data,
        fetchedAt: new Date(),
        expiresAt,
        source: 'openaq',
      },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      }
    );
  }
}

module.exports = LiveAQIRepository;
