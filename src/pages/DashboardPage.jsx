// Dashboard/Analytics page

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { getMoodStats } from '../services/firestoreService';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { getEmotionEmoji, getEmotionColor } from '../services/emotionEngine';
import { useNavigate } from 'react-router-dom';

const DashboardPage = () => {
  const { user, isAuthenticated } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState(30);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchStats = async () => {
      try {
        setLoading(true);
        const data = await getMoodStats(user.uid, timeRange);
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user, isAuthenticated, timeRange, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Header currentPage="dashboard" />
        <div className="flex-1 flex items-center justify-center">
          <LoadingSpinner message="Loading your insights..." />
        </div>
      </div>
    );
  }

  if (!stats || stats.totalEntries === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <Header currentPage="dashboard" />
        <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
            📈 Your Insights
          </h1>

          <div className="bg-white rounded-lg shadow p-8 text-center dark:bg-gray-800">
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">
              No mood entries yet. Start tracking to see your insights! 📊
            </p>
            <button
              onClick={() => navigate('/mood')}
              className="px-6 py-3 bg-calm-500 text-white rounded-lg hover:bg-calm-600 transition"
            >
              Log Your First Mood
            </button>
          </div>
        </main>
      </div>
    );
  }

  // Prepare pie chart data
  const pieData = Object.entries(stats.emotionCounts).map(([emotion, count]) => ({
    name: emotion,
    value: count,
    fill: getEmotionColor(emotion)
  }));

  // Get stress level assessment
  const getStressAssessment = (level) => {
    if (level <= 30) return { label: 'Low Stress', color: 'text-green-600' };
    if (level <= 50) return { label: 'Moderate Stress', color: 'text-amber-600' };
    return { label: 'High Stress', color: 'text-red-600' };
  };

  const stressAssessment = getStressAssessment(stats.avgStressLevel);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header currentPage="dashboard" />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
            📈 Your Mental Health Insights
          </h1>

          {/* Time range selector */}
          <div className="flex gap-2 flex-wrap">
            {[7, 14, 30, 60, 90].map(days => (
              <button
                key={days}
                onClick={() => setTimeRange(days)}
                className={`px-4 py-2 rounded-lg transition ${
                  timeRange === days
                    ? 'bg-calm-500 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-calm-400 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600'
                }`}
              >
                {days}d
              </button>
            ))}
          </div>
        </div>

        {/* Stats cards */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          {/* Average stress card */}
          <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
            <h3 className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-2">
              Average Stress Level
            </h3>
            <div className="flex items-end justify-between">
              <div className="text-4xl font-bold text-calm-600">{stats.avgStressLevel}%</div>
              <div className={`text-sm font-medium ${stressAssessment.color}`}>
                {stressAssessment.label}
              </div>
            </div>
          </div>

          {/* Most common emotion */}
          <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
            <h3 className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-2">
              Most Common Emotion
            </h3>
            <div className="flex items-end justify-between">
              <div className="text-2xl">
                {getEmotionEmoji(
                  Object.entries(stats.emotionCounts).sort(([, a], [, b]) => b - a)[0]?.[0]
                )}
              </div>
              <div className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                {Object.entries(stats.emotionCounts).sort(([, a], [, b]) => b - a)[0]?.[0]}
              </div>
            </div>
          </div>

          {/* Total entries */}
          <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
            <h3 className="text-gray-600 dark:text-gray-400 text-sm font-semibold mb-2">
              Entries Logged
            </h3>
            <div className="text-4xl font-bold text-mint-600">{stats.totalEntries}</div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Great tracking habit! 💪
            </p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Stress trend chart */}
          <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-4">
              Stress Level Trend
            </h3>
            {stats.dailyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={stats.dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 12 }}
                    tickFormatter={date => date.slice(5)}
                  />
                  <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1f2937',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="avgStress"
                    stroke="#0ea5e9"
                    dot={{ fill: '#0ea5e9' }}
                    name="Stress Level"
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-8">Not enough data yet</p>
            )}
          </div>

          {/* Emotion distribution chart */}
          <div className="bg-white rounded-lg shadow p-6 dark:bg-gray-800">
            <h3 className="font-semibold text-gray-800 dark:text-white mb-4">
              Emotion Distribution
            </h3>
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name} (${value})`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-gray-500 text-center py-8">Not enough data yet</p>
            )}
          </div>
        </div>

        {/* Recommendations */}
        <div className="bg-green-50 rounded-lg shadow p-6 dark:bg-green-900/20">
          <h3 className="font-semibold text-green-900 dark:text-green-400 mb-4">
            🌿 Wellness Recommendations
          </h3>
          <ul className="space-y-2 text-green-800 dark:text-green-300">
            <li>✓ Continue tracking your mood daily for better self-awareness</li>
            <li>✓ When stress is high, try deep breathing or meditation</li>
            <li>✓ Engage in activities that correlate with positive moods</li>
            <li>✓ Remember: This app supports emotional awareness, not medical treatment</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
