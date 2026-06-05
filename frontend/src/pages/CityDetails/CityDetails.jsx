import React, { useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import SearchBar from '../../components/SearchBar/SearchBar';
import AQICard from '../../components/AQICard/AQICard';
import { LineChart } from '../../components/Charts/Charts';
import airQualityService from '../../services/airQualityService';

const CityDetails = () => {
  const [city, setCity] = useState('');
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = async (cityName) => {
    try {
      setLoading(true);
      setError('');
      setCity(cityName);
      const response = await airQualityService.getRecordsByCity(cityName);
      setRecords(response.records || []);
      setSearched(true);
    } catch (err) {
      setError('City not found or failed to load data');
      setRecords([]);
      setSearched(true);
    } finally {
      setLoading(false);
    }
  };

  const stats = records.length > 0 ? {
    avgAQI: (records.reduce((sum, r) => sum + (r.aqi || 0), 0) / records.length).toFixed(0),
    maxAQI: Math.max(...records.map(r => r.aqi || 0)),
    minAQI: Math.min(...records.map(r => r.aqi || 0)),
  } : null;

  const chartData = records.map(r => ({
    name: new Date(r.date).toLocaleDateString(),
    value: r.aqi,
  })).slice(-30);

  return (
    <div className="p-6 md:p-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">City Details</h1>

      <div className="mb-8">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold text-gray-800">Search city air quality</h2>
              <p className="mt-2 text-sm text-gray-500">Type a city name and press the search icon to load its air quality details.</p>
            </div>
            <div className="w-full md:w-96">
              <SearchBar onSearch={handleSearch} placeholder="Search city..." isLoading={loading} />
            </div>
          </div>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      {loading && (
        <div className="flex justify-center items-center min-h-screen">
          <LoadingSpinner text="Loading city data..." />
        </div>
      )}

      {searched && records.length > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-500 text-sm font-semibold mb-2">Average AQI</h3>
              <p className="text-3xl font-bold text-blue-600">{stats.avgAQI}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-500 text-sm font-semibold mb-2">Highest AQI</h3>
              <p className="text-3xl font-bold text-red-600">{stats.maxAQI}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-gray-500 text-sm font-semibold mb-2">Lowest AQI</h3>
              <p className="text-3xl font-bold text-green-600">{stats.minAQI}</p>
            </div>
          </div>

          {/* Historical Chart */}
          {chartData.length > 0 && (
            <div className="mb-8">
              <LineChart data={chartData} title={`AQI Trend for ${city}`} />
            </div>
          )}

          {/* Historical Records Table */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Historical Records</h2>
            <div className="overflow-x-auto bg-white rounded-lg shadow">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100 border-b">
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">AQI</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">PM2.5</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">PM10</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">NO₂</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">SO₂</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((record, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="px-6 py-3 text-sm">{new Date(record.date).toLocaleDateString()}</td>
                      <td className="px-6 py-3 text-sm font-semibold">{record.aqi}</td>
                      <td className="px-6 py-3 text-sm">{record.pollutants?.pm25 || 'N/A'}</td>
                      <td className="px-6 py-3 text-sm">{record.pollutants?.pm10 || 'N/A'}</td>
                      <td className="px-6 py-3 text-sm">{record.pollutants?.no2 || 'N/A'}</td>
                      <td className="px-6 py-3 text-sm">{record.pollutants?.so2 || 'N/A'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Cards View */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Records</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {records.slice(0, 6).map((record) => (
                <AQICard
                  key={record._id}
                  city={record.city}
                  aqi={record.aqi}
                  date={record.date}
                  pollutants={record.pollutants}
                />
              ))}
            </div>
          </div>
        </>
      )}

      {searched && records.length === 0 && !loading && (
        <div className="bg-blue-50 border border-blue-200 rounded p-8 text-center">
          <p className="text-gray-600">No data found for "{city}". Try a different city name.</p>
        </div>
      )}

      {!searched && (
        <div className="bg-blue-50 border border-blue-200 rounded p-8 text-center">
          <p className="text-gray-600">Enter a city name to view its air quality details.</p>
        </div>
      )}
    </div>
  );
};

export default CityDetails;
