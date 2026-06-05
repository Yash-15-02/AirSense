const titleCase = (value) => {
  return value
    .toLowerCase()
    .split(' ')
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
};

const normalizeCity = (value) => {
  if (!value) {
    return null;
  }

  const cleaned = value.toString().trim().replace(/\s+/g, ' ');
  return titleCase(cleaned);
};

const normalizePollutant = (value) => {
  if (value === undefined || value === null) {
    return null;
  }

  const cleaned = value.toString().trim();
  if (cleaned === '' || cleaned.toLowerCase() === 'na') {
    return null;
  }

  const parsed = Number(cleaned);
  if (Number.isNaN(parsed) || parsed < 0) {
    return null;
  }

  return Number(parsed.toFixed(2));
};

const normalizeAqi = (value) => {
  if (value === undefined || value === null) {
    return null;
  }

  const cleaned = value.toString().trim();
  if (cleaned === '' || cleaned.toLowerCase() === 'na') {
    return null;
  }

  const parsed = Number(cleaned);
  if (Number.isNaN(parsed) || parsed < 0) {
    return null;
  }

  return Math.round(parsed);
};

const normalizeDate = (value) => {
  if (!value) {
    return null;
  }

  const date = new Date(value.toString().trim());
  return Number.isNaN(date.getTime()) ? null : date;
};

module.exports = {
  normalizeCity,
  normalizePollutant,
  normalizeAqi,
  normalizeDate,
};
