const AirQuality = require('../models/AirQuality');

class AirQualityRepository {
  static async create(document) {
    return AirQuality.create(document);
  }

  static async find(filter = {}, options = {}) {
    const query = AirQuality.find(filter);

    if (options.sort) {
      query.sort(options.sort);
    }

    if (options.skip !== undefined) {
      query.skip(options.skip);
    }

    if (options.limit !== undefined) {
      query.limit(options.limit);
    }

    return query.lean();
  }

  static async insertMany(records, batchSize = 1000) {
    if (!Array.isArray(records) || records.length === 0) {
      return 0;
    }

    let inserted = 0;

    for (let i = 0; i < records.length; i += batchSize) {
      const batch = records.slice(i, i + batchSize);
      const result = await AirQuality.insertMany(batch, { ordered: false });
      inserted += result.length;
    }

    return inserted;
  }

  static async bulkWrite(operations, batchSize = 1000) {
    if (!Array.isArray(operations) || operations.length === 0) {
      return 0;
    }

    let executed = 0;

    for (let i = 0; i < operations.length; i += batchSize) {
      const batch = operations.slice(i, i + batchSize);
      const result = await AirQuality.bulkWrite(batch, { ordered: false });
      executed += result.nUpserted + result.nModified;
    }

    return executed;
  }

  static async findByCityAndDate(city, date) {
    return AirQuality.findOne({ city, date });
  }

  static async aggregate(pipeline = []) {
    return AirQuality.aggregate(pipeline);
  }

  static async countDocuments(query = {}) {
    return AirQuality.countDocuments(query);
  }
}

module.exports = AirQualityRepository;
