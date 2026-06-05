const mongoose = require('mongoose');

const airQualitySchema = new mongoose.Schema(
  {
    city: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    normalizedCity: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    date: {
      type: Date,
      required: true,
      index: true,
    },
    pollutants: {
      pm25: { type: Number, default: null },
      pm10: { type: Number, default: null },
      no: { type: Number, default: null },
      no2: { type: Number, default: null },
      nox: { type: Number, default: null },
      nh3: { type: Number, default: null },
      co: { type: Number, default: null },
      so2: { type: Number, default: null },
      o3: { type: Number, default: null },
      benzene: { type: Number, default: null },
      toluene: { type: Number, default: null },
      xylene: { type: Number, default: null },
    },
    aqi: {
      type: Number,
      default: null,
      index: true,
    },
    aqiBucket: {
      type: String,
      trim: true,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

airQualitySchema.index({ city: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('AirQuality', airQualitySchema);
