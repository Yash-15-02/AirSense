import React, { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import AQICard from '../../components/AQICard/AQICard';
import airQualityService from '../../services/airQualityService';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await airQualityService.getAllRecords(1, 10);
        setData(response.records || []);
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const records = Array.isArray(data) ? data : [];
  const totalRecords = records.length;
  const avgAQI = records.length > 0 
    ? (records.reduce((sum, r) => sum + (r.aqi || 0), 0) / records.length).toFixed(0)
    : 0;

  const worstCity = records.length > 0
    ? records.reduce((max, r) => (r.aqi > max.aqi ? r : max))
    : null;

  const bestCity = records.length > 0
    ? records.reduce((min, r) => (r.aqi < min.aqi ? r : min))
    : null;

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner text="Loading dashboard..." />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Dashboard</h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-semibold mb-2">Total Records</h3>
          <p className="text-3xl font-bold text-blue-600">{totalRecords}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-semibold mb-2">Average AQI</h3>
          <p className="text-3xl font-bold text-green-600">{avgAQI}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-semibold mb-2">Worst AQI City</h3>
          <p className="text-2xl font-bold text-red-600">{worstCity?.city || 'N/A'}</p>
          <p className="text-sm text-gray-500">AQI: {worstCity?.aqi || 0}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-gray-500 text-sm font-semibold mb-2">Best AQI City</h3>
          <p className="text-2xl font-bold text-green-600">{bestCity?.city || 'N/A'}</p>
          <p className="text-sm text-gray-500">AQI: {bestCity?.aqi || 0}</p>
        </div>
      </div>

      {/* Recent Records */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent AQI Records</h2>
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

      {records.length === 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded p-8 text-center">
          <p className="text-gray-600">No data available. Please try again later.</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
