import React, { useEffect, useState } from 'react';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import { LineChart, BarChart, DoughnutChart } from '../../components/Charts/Charts';
import analyticsService from '../../services/analyticsService';

const Analytics = () => {
  const [monthly, setMonthly] = useState([]);
  const [topPolluted, setTopPolluted] = useState([]);
  const [leastPolluted, setLeastPolluted] = useState([]);
  const [pollutants, setPollutants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        setLoading(true);
        const [monthlyRes, topRes, leastRes, pollRes] = await Promise.all([
          analyticsService.getMonthlyTrend(),
          analyticsService.getTopPollutedCities(),
          analyticsService.getLeastPollutedCities(),
          analyticsService.getPollutantDistribution(),
        ]);

        setMonthly(monthlyRes || []);
        setTopPolluted(topRes || []);
        setLeastPolluted(leastRes || []);
        setPollutants(pollRes || []);
      } catch (err) {
        setError('Failed to load analytics data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner text="Loading analytics..." />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Analytics</h1>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Monthly Trend Chart */}
        <div>
          <LineChart
            data={monthly}
            title="Monthly AQI Trend"
            labels={monthly.map(m => m._id)}
          />
        </div>

        {/* Pollutant Distribution */}
        <div>
          <DoughnutChart
            data={pollutants}
            title="Pollutant Distribution"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top Polluted Cities */}
        <div>
          <BarChart
            data={topPolluted}
            title="Top 10 Most Polluted Cities"
            labels={topPolluted.map(c => c.city)}
          />
        </div>

        {/* Least Polluted Cities */}
        <div>
          <BarChart
            data={leastPolluted}
            title="Top 10 Least Polluted Cities"
            labels={leastPolluted.map(c => c.city)}
          />
        </div>
      </div>

      {/* Summary Section */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-bold mb-4">Air Quality Overview</h3>
          <div className="space-y-2 text-sm">
            <p><span className="font-semibold">Total Cities Monitored:</span> {topPolluted.length + leastPolluted.length}</p>
            <p><span className="font-semibold">Data Points:</span> {monthly.length}</p>
            <p><span className="font-semibold">Pollutants Tracked:</span> {pollutants.length}</p>
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-bold mb-4">Key Insights</h3>
          <ul className="text-sm space-y-2 list-disc list-inside">
            <li>Monitor cities with high pollution levels</li>
            <li>Track seasonal trends in air quality</li>
            <li>Compare different pollutant concentrations</li>
            <li>Make informed health decisions</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
