import React from 'react';

const getAQIColor = (aqi) => {
  if (aqi <= 50) return 'bg-aqi-good';
  if (aqi <= 100) return 'bg-aqi-satisfactory';
  if (aqi <= 150) return 'bg-aqi-moderatelyPolluted';
  if (aqi <= 200) return 'bg-aqi-poor';
  if (aqi <= 300) return 'bg-aqi-veryPoor';
  return 'bg-aqi-severe';
};

const getAQILabel = (aqi) => {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Satisfactory';
  if (aqi <= 150) return 'Moderately Polluted';
  if (aqi <= 200) return 'Poor';
  if (aqi <= 300) return 'Very Poor';
  return 'Severe';
};

const AQICard = ({ city, aqi, date, pollutants }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{city}</h3>
          <p className="text-sm text-gray-500">{new Date(date).toLocaleDateString()}</p>
        </div>
        <div className={`${getAQIColor(aqi)} text-white rounded-full px-4 py-2 text-center`}>
          <div className="text-2xl font-bold">{aqi}</div>
          <div className="text-xs">{getAQILabel(aqi)}</div>
        </div>
      </div>

      {pollutants && (
        <div className="bg-gray-50 rounded p-4">
          <h4 className="font-semibold text-gray-700 mb-3">Pollutants (µg/m³)</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {pollutants.pm25 !== null && (
              <div className="text-sm">
                <span className="text-gray-600">PM2.5:</span>
                <span className="font-semibold ml-1">{pollutants.pm25}</span>
              </div>
            )}
            {pollutants.pm10 !== null && (
              <div className="text-sm">
                <span className="text-gray-600">PM10:</span>
                <span className="font-semibold ml-1">{pollutants.pm10}</span>
              </div>
            )}
            {pollutants.no2 !== null && (
              <div className="text-sm">
                <span className="text-gray-600">NO₂:</span>
                <span className="font-semibold ml-1">{pollutants.no2}</span>
              </div>
            )}
            {pollutants.so2 !== null && (
              <div className="text-sm">
                <span className="text-gray-600">SO₂:</span>
                <span className="font-semibold ml-1">{pollutants.so2}</span>
              </div>
            )}
            {pollutants.co !== null && (
              <div className="text-sm">
                <span className="text-gray-600">CO:</span>
                <span className="font-semibold ml-1">{pollutants.co}</span>
              </div>
            )}
            {pollutants.o3 !== null && (
              <div className="text-sm">
                <span className="text-gray-600">O₃:</span>
                <span className="font-semibold ml-1">{pollutants.o3}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AQICard;
