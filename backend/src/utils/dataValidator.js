const { normalizeDate, normalizeAqi } = require('./dataCleaner');

const isRequiredString = (value) => typeof value === 'string' && value.trim().length > 0;

const validateDate = (value) => {
  const date = normalizeDate(value);
  return date !== null;
};

const validateAqi = (value) => {
  if (value === undefined || value === null || value.toString().trim() === '') {
    return true;
  }

  const parsed = normalizeAqi(value);
  return parsed !== null && parsed >= 0;
};

const validateRow = (row) => {
  const errors = [];

  if (!isRequiredString(row.City)) {
    errors.push('Missing city');
  }

  if (!validateDate(row.Date)) {
    errors.push('Invalid date');
  }

  if (!validateAqi(row.AQI)) {
    errors.push('Invalid AQI');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

module.exports = {
  validateRow,
  validateDate,
  validateAqi,
};
