// Mood tracking page

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import LoadingSpinner from '../components/LoadingSpinner';
import SuccessAlert from '../components/SuccessAlert';
import ErrorAlert from '../components/ErrorAlert';
import { useAuth } from '../context/AuthContext';
import { saveMoodEntry } from '../services/firestoreService';
import { getEmotionEmoji, getEmotionColor } from '../services/emotionEngine';
import { useNavigate } from 'react-router-dom';

const MoodPage = () => {
  const { user, isAuthenticated } = useAuth();
  const [selectedEmotion, setSelectedEmotion] = useState(null);
  const [stressLevel, setStressLevel] = useState(50);
  const [notes, setNotes] = useState('');
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const emotions = ['Happy', 'Sad', 'Angry', 'Anxious', 'Neutral'];

  const activityOptions = [
    'Exercise',
    'Meditation',
    'Reading',
    'Socializing',
    'Work/Study',
    'Hobby',
    'Rest',
    'Music',
    'Therapy'
  ];

  const toggleActivity = (activity) => {
    setActivities(prev =>
      prev.includes(activity)
        ? prev.filter(a => a !== activity)
        : [...prev, activity]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedEmotion) {
      setError('Please select an emotion');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await saveMoodEntry(user.uid, {
        emotion: selectedEmotion,
        stressLevel: parseInt(stressLevel),
        notes,
        activities
      });

      setSuccessMessage('Mood entry saved! Keep taking care of yourself. 💙');
      setSelectedEmotion(null);
      setStressLevel(50);
      setNotes('');
      setActivities([]);

      setTimeout(() => setSuccessMessage(''), 4000);
    } catch (err) {
      setError('Failed to save mood entry. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header currentPage="mood" />

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
          📊 Track Your Mood
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Understanding your emotions helps you take better care of yourself.
        </p>

        {error && (
          <ErrorAlert
            title="Error"
            message={error}
            onClose={() => setError('')}
          />
        )}

        {successMessage && (
          <SuccessAlert message={successMessage} onClose={() => setSuccessMessage('')} />
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Emotion selection */}
          <div>
            <label className="block text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
              How are you feeling?
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {emotions.map(emotion => (
                <button
                  key={emotion}
                  type="button"
                  onClick={() => setSelectedEmotion(emotion)}
                  className={`p-4 rounded-lg border-2 transition ${
                    selectedEmotion === emotion
                      ? 'border-calm-500 bg-calm-50 dark:border-calm-400 dark:bg-calm-900/30'
                      : 'border-gray-200 hover:border-calm-300 dark:border-gray-700 dark:hover:border-calm-600'
                  }`}
                >
                  <div className="text-2xl mb-1">{getEmotionEmoji(emotion)}</div>
                  <div className="text-sm font-medium">{emotion}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Stress level slider */}
          <div>
            <label className="block text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
              Stress Level: {stressLevel}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={stressLevel}
              onChange={(e) => setStressLevel(e.target.value)}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
              <span>Low</span>
              <span>Medium</span>
              <span>High</span>
            </div>
          </div>

          {/* Activities */}
          <div>
            <label className="block text-lg font-semibold text-gray-700 dark:text-gray-300 mb-4">
              What did you do today? (Optional)
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {activityOptions.map(activity => (
                <button
                  key={activity}
                  type="button"
                  onClick={() => toggleActivity(activity)}
                  className={`px-3 py-2 rounded-lg border text-sm transition ${
                    activities.includes(activity)
                      ? 'border-mint-500 bg-mint-50 text-mint-700 dark:border-mint-400 dark:bg-mint-900/30 dark:text-mint-300'
                      : 'border-gray-300 text-gray-700 hover:border-mint-300 dark:border-gray-600 dark:text-gray-300 dark:hover:border-mint-600'
                  }`}
                >
                  {activity}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Additional Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share any thoughts or details about your mood..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-calm-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
              rows={4}
              maxLength={500}
            />
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              {notes.length}/500 characters
            </p>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading || !selectedEmotion}
            className="w-full px-6 py-3 bg-gradient-to-r from-mint-500 to-calm-500 text-white rounded-lg hover:from-mint-600 hover:to-calm-600 disabled:opacity-50 disabled:cursor-not-allowed transition font-semibold dark:from-mint-700 dark:to-calm-700"
          >
            {loading ? 'Saving...' : '💾 Save Mood Entry'}
          </button>
        </form>

        {/* Tips section */}
        <div className="mt-12 p-6 bg-blue-50 rounded-lg dark:bg-blue-900/20">
          <h3 className="font-semibold text-blue-900 dark:text-blue-400 mb-3">
            💡 Tracking Tips
          </h3>
          <ul className="space-y-2 text-blue-800 dark:text-blue-300 text-sm">
            <li>✓ Track your mood regularly to identify patterns</li>
            <li>✓ Notice what activities help improve your mood</li>
            <li>✓ Use stress levels to track your emotional health</li>
            <li>✓ Review your mood history to celebrate progress</li>
          </ul>
        </div>
      </main>
    </div>
  );
};

export default MoodPage;
