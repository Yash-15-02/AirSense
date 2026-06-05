import React, { useState } from 'react';

const CompareCities = () => {
  const [city1, setCity1] = useState('Mumbai');
  const [city2, setCity2] = useState('Delhi');
  const [comparison, setComparison] = useState(null);

  const handleCompare = () => {
    // Sample comparison data
    setComparison({
      city1: {
        name: city1,
        aqi: 85,
        pm25: 15.5,
        pm10: 45.2,
        no2: 22.3,
        so2: 12.1,
        co: 0.8,
      },
      city2: {
        name: city2,
        aqi: 120,
        pm25: 35.2,
        pm10: 72.1,
        no2: 48.5,
        so2: 28.3,
        co: 1.5,
      },
    });
  };

  const metrics = [
    { label: 'AQI', key: 'aqi' },
    { label: 'PM2.5 (µg/m³)', key: 'pm25' },
    { label: 'PM10 (µg/m³)', key: 'pm10' },
    { label: 'NO₂ (ppb)', key: 'no2' },
    { label: 'SO₂ (ppb)', key: 'so2' },
    { label: 'CO (ppm)', key: 'co' },
  ];

  return (
    <div className="p-6 md:p-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Compare Cities</h1>

      {/* Input Section */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h2 className="text-2xl font-bold mb-6">Select Cities to Compare</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">City 1</label>
            <input
              type="text"
              value={city1}
              onChange={(e) => setCity1(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter city name"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">City 2</label>
            <input
              type="text"
              value={city2}
              onChange={(e) => setCity2(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter city name"
            />
          </div>
        </div>
        <button
          onClick={handleCompare}
          className="bg-blue-600 text-white px-8 py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
        >
          Compare
        </button>
      </div>

      {/* Comparison Results */}
      {comparison && (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">{comparison.city1.name}</h3>
              <div className="space-y-3">
                {metrics.map((metric) => (
                  <div key={metric.key} className="flex justify-between">
                    <span className="text-gray-700">{metric.label}:</span>
                    <span className="font-semibold">{comparison.city1[metric.key]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-2xl font-bold text-blue-600 mb-4">{comparison.city2.name}</h3>
              <div className="space-y-3">
                {metrics.map((metric) => (
                  <div key={metric.key} className="flex justify-between">
                    <span className="text-gray-700">{metric.label}:</span>
                    <span className="font-semibold">{comparison.city2[metric.key]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Comparison Chart */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold mb-4">Metric Comparison</h2>
            <div className="space-y-4">
              {metrics.map((metric) => {
                const val1 = comparison.city1[metric.key];
                const val2 = comparison.city2[metric.key];
                const max = Math.max(val1, val2);
                const percent1 = (val1 / max) * 100;
                const percent2 = (val2 / max) * 100;

                return (
                  <div key={metric.key}>
                    <p className="text-sm font-semibold mb-2">{metric.label}</p>
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <div className="bg-gray-200 rounded h-8 overflow-hidden">
                          <div
                            className="bg-blue-500 h-full flex items-center justify-end pr-2 text-white text-sm font-semibold"
                            style={{ width: `${percent1}%` }}
                          >
                            {percent1 > 50 ? val1 : ''}
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">{comparison.city1.name}: {val1}</p>
                      </div>
                      <div className="flex-1">
                        <div className="bg-gray-200 rounded h-8 overflow-hidden">
                          <div
                            className="bg-red-500 h-full flex items-center justify-end pr-2 text-white text-sm font-semibold"
                            style={{ width: `${percent2}%` }}
                          >
                            {percent2 > 50 ? val2 : ''}
                          </div>
                        </div>
                        <p className="text-xs text-gray-600 mt-1">{comparison.city2.name}: {val2}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {!comparison && (
        <div className="bg-blue-50 border border-blue-200 rounded p-8 text-center">
          <p className="text-gray-600">Enter two cities and click "Compare" to view their air quality metrics.</p>
        </div>
      )}
    </div>
  );
};

export default CompareCities;
