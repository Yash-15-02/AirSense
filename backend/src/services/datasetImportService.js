const fs = require('fs');
const path = require('path');
const csvParser = require('csv-parser');
const AirQualityRepository = require('../repositories/AirQualityRepository');
const { normalizeCity, normalizePollutant, normalizeAqi, normalizeDate } = require('../utils/dataCleaner');
const { validateRow } = require('../utils/dataValidator');

const DEFAULT_BATCH_SIZE = 1000;

const buildDocument = (row) => {
  const city = normalizeCity(row.City);
  const date = normalizeDate(row.Date);

  return {
    city,
    normalizedCity: city ? city.toLowerCase() : null,
    date,
    pollutants: {
      pm25: normalizePollutant(row['PM2.5']),
      pm10: normalizePollutant(row.PM10),
      no: normalizePollutant(row.NO),
      no2: normalizePollutant(row.NO2),
      nox: normalizePollutant(row.NOx),
      nh3: normalizePollutant(row.NH3),
      co: normalizePollutant(row.CO),
      so2: normalizePollutant(row.SO2),
      o3: normalizePollutant(row.O3),
      benzene: normalizePollutant(row.Benzene),
      toluene: normalizePollutant(row.Toluene),
      xylene: normalizePollutant(row.Xylene),
    },
    aqi: normalizeAqi(row.AQI),
    aqiBucket: row.AQI_Bucket ? row.AQI_Bucket.toString().trim() : null,
  };
};

const importDataset = async (filePath, batchSize = DEFAULT_BATCH_SIZE) => {
  const sourcePath = path.resolve(filePath);
  const stats = {
    totalRows: 0,
    importedRows: 0,
    skippedRows: 0,
    duplicateRows: 0,
  };
  const seenKeys = new Set();
  const batch = [];

  const commitBatch = async () => {
    if (batch.length === 0) {
      return;
    }

    const inserted = await AirQualityRepository.insertMany(batch, batchSize);
    stats.importedRows += inserted;
    batch.length = 0;
  };

  return new Promise((resolve, reject) => {
    const parser = csvParser();
    const stream = fs.createReadStream(sourcePath).pipe(parser);

    parser.on('data', async (row) => {
      parser.pause();

      stats.totalRows += 1;
      const key = `${row.City?.trim().toLowerCase() || ''}:${row.Date?.trim() || ''}`;

      if (seenKeys.has(key)) {
        stats.duplicateRows += 1;
        parser.resume();
        return;
      }

      const validation = validateRow(row);
      if (!validation.isValid) {
        stats.skippedRows += 1;
        console.warn(`Skipping invalid row ${stats.totalRows}: ${validation.errors.join(', ')}`);
        parser.resume();
        return;
      }

      seenKeys.add(key);
      const document = buildDocument(row);
      batch.push(document);

      if (batch.length >= batchSize) {
        try {
          await commitBatch();
        } catch (error) {
          return reject(error);
        }
      }

      parser.resume();
    });

    parser.on('end', async () => {
      try {
        await commitBatch();
        resolve(stats);
      } catch (error) {
        reject(error);
      }
    });

    stream.on('error', (error) => reject(error));
    parser.on('error', (error) => reject(error));
  });
};

module.exports = { importDataset };
