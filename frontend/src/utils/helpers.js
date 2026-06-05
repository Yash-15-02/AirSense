export const getAQIColor = (aqi) => {
  if (aqi <= 50) return '#31a354';
  if (aqi <= 100) return '#ffb84d';
  if (aqi <= 150) return '#ff7f50';
  if (aqi <= 200) return '#e74c3c';
  if (aqi <= 300) return '#8b0000';
  return '#660000';
};

export const getAQILabel = (aqi) => {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Satisfactory';
  if (aqi <= 150) return 'Moderately Polluted';
  if (aqi <= 200) return 'Poor';
  if (aqi <= 300) return 'Very Poor';
  return 'Severe';
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const formatDateTime = (date) => {
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};
