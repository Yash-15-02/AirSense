const path = require('path');
const dotenv = require('dotenv');
const { connectDatabase } = require('../config/db');
const { importDataset } = require('../services/datasetImportService');

dotenv.config({ path: path.resolve(__dirname, '..', '..', '.env') });

const datasetPath = process.argv[2]
  || path.resolve(__dirname, '..', '..', '..', '..', 'city_day.csv', 'city_day.csv');

const run = async () => {
  try {
    connectDatabase();

    console.log(`Importing dataset from ${datasetPath}`);
    const stats = await importDataset(datasetPath);

    console.log('Dataset import completed.');
    console.log(`Total rows: ${stats.totalRows}`);
    console.log(`Imported rows: ${stats.importedRows}`);
    console.log(`Skipped rows: ${stats.skippedRows}`);
    console.log(`Duplicate rows: ${stats.duplicateRows}`);
    process.exit(0);
  } catch (error) {
    console.error('Dataset import failed:', error.message || error);
    process.exit(1);
  }
};

run();
