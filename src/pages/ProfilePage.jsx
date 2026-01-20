// User profile and settings page

import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import LoadingSpinner from '../components/LoadingSpinner';
import SuccessAlert from '../components/SuccessAlert';
import ErrorAlert from '../components/ErrorAlert';
import { useAuth } from '../context/AuthContext';
import { deleteUserData, exportUserData, updateUserProfile } from '../services/firestoreService';
import { useNavigate } from 'react-router-dom';

const ProfilePage = () => {
  const { user, userProfile, isAuthenticated, logout } = useAuth();
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const handleExportData = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await exportUserData(user.uid);
      const dataStr = JSON.stringify(data, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `mindcare-data-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setSuccessMessage('Your data has been exported successfully! 📥');
      setTimeout(() => setSuccessMessage(''), 4000);
    } catch (err) {
      setError('Failed to export data. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAllData = async () => {
    setLoading(true);
    setError('');
    try {
      await deleteUserData(user.uid);
      setSuccessMessage('All your data has been permanently deleted.');
      setTimeout(async () => {
        await logout();
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError('Failed to delete data. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
      setShowDeleteConfirm(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header currentPage="profile" />

      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-6">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-6">
          ⚙️ Profile & Settings
        </h1>

        {error && (
          <div className="mb-6">
            <ErrorAlert
              title="Error"
              message={error}
              onClose={() => setError('')}
            />
          </div>
        )}

        {successMessage && (
          <SuccessAlert
            message={successMessage}
            onClose={() => setSuccessMessage('')}
          />
        )}

        {/* User Info Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-6 dark:bg-gray-800">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
            Account Information
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                Display Name
              </label>
              <p className="text-lg text-gray-800 dark:text-white">
                {user?.displayName || 'Not set'}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                Email Address
              </label>
              <p className="text-lg text-gray-800 dark:text-white">
                {user?.email || 'Anonymous user'}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                Account Type
              </label>
              <p className="text-lg text-gray-800 dark:text-white">
                {user?.isAnonymous ? 'Guest (Anonymous)' : 'Registered'}
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                Member Since
              </label>
              <p className="text-lg text-gray-800 dark:text-white">
                {userProfile?.createdAt?.toDate?.()?.toLocaleDateString?.() || 'Recently'}
              </p>
            </div>
          </div>
        </div>

        {/* Privacy & Data Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-6 dark:bg-gray-800">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
            Privacy & Data
          </h2>

          <div className="space-y-3 mb-6">
            <p className="text-gray-700 dark:text-gray-300 text-sm">
              💙 Your privacy is paramount. We never sell or share your data without explicit consent.
            </p>

            {userProfile?.privacySettings && (
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 dark:text-gray-400">
                    Share Analytics:
                  </span>
                  <span className="text-gray-800 dark:text-white font-medium">
                    {userProfile.privacySettings.shareAnalytics ? 'Yes' : 'No'}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 dark:text-gray-400">
                    Allow Research Contact:
                  </span>
                  <span className="text-gray-800 dark:text-white font-medium">
                    {userProfile.privacySettings.allowContactResearch ? 'Yes' : 'No'}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <button
              onClick={handleExportData}
              disabled={loading}
              className="w-full px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              {loading ? 'Exporting...' : '📥 Export My Data'}
            </button>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Download all your conversations, mood entries, and profile information as JSON.
            </p>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-50 rounded-lg border-2 border-red-200 p-6 dark:bg-red-900/20 dark:border-red-700">
          <h2 className="text-xl font-semibold text-red-800 dark:text-red-400 mb-4">
            ⚠️ Danger Zone
          </h2>

          <p className="text-red-700 dark:text-red-300 text-sm mb-4">
            These actions are permanent and cannot be undone.
          </p>

          <div className="space-y-3">
            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="w-full px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                🗑️ Delete All My Data
              </button>
            ) : (
              <div className="bg-red-100 dark:bg-red-900/40 p-4 rounded-lg">
                <p className="text-red-800 dark:text-red-300 font-semibold mb-4">
                  Are you absolutely sure? This will:
                </p>
                <ul className="list-disc list-inside text-red-800 dark:text-red-300 text-sm mb-4 space-y-1">
                  <li>Delete all conversations</li>
                  <li>Delete all mood entries</li>
                  <li>Delete your profile</li>
                  <li>This cannot be reversed!</li>
                </ul>

                <div className="flex gap-3">
                  <button
                    onClick={handleDeleteAllData}
                    disabled={loading}
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 transition font-semibold"
                  >
                    {loading ? 'Deleting...' : 'Yes, Delete Everything'}
                  </button>
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    className="flex-1 px-4 py-2 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* About Section */}
        <div className="bg-gray-100 rounded-lg p-6 mt-6 dark:bg-gray-800">
          <h3 className="font-semibold text-gray-800 dark:text-white mb-3">
            About MindCare
          </h3>
          <div className="text-sm text-gray-700 dark:text-gray-300 space-y-2">
            <p>
              💙 MindCare is an AI-powered mental health support platform designed to provide
              empathetic conversations and mood tracking.
            </p>
            <p>
              ⚠️ <strong>Important:</strong> This platform provides emotional support only and is
              NOT a replacement for professional mental health care or medical advice.
            </p>
            <p>
              🆘 <strong>In Crisis?</strong> Call 988 (Suicide & Crisis Lifeline) or text "HELLO"
              to 741741 (Crisis Text Line).
            </p>
            <div className="pt-4 border-t border-gray-300 dark:border-gray-600">
              <a href="/" className="text-calm-600 hover:text-calm-700 dark:text-calm-400">
                Privacy Policy
              </a>
              {' | '}
              <a href="/" className="text-calm-600 hover:text-calm-700 dark:text-calm-400">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
