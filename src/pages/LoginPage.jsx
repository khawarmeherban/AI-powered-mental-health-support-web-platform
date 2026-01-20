// Login page

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePassword } from '../utils/validationUtils';
import ErrorAlert from '../components/ErrorAlert';
import LoadingSpinner from '../components/LoadingSpinner';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, loginAnonymously, user } = useAuth();
  const navigate = useNavigate();

  // If already logged in, redirect to chat
  useEffect(() => {
    if (user) {
      navigate('/chat');
    }
  }, [user, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    if (!validatePassword(password)) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    try {
      await login(email, password);
      navigate('/chat');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAnonymousLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await loginAnonymously();
      navigate('/chat');
    } catch (err) {
      setError('Failed to sign in anonymously');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-calm-600 to-mint-500 flex items-center justify-center px-4 dark:from-calm-900 dark:to-mint-900">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">💙</div>
          <h1 className="text-4xl font-bold text-white mb-2">MindCare</h1>
          <p className="text-white/80">Your AI Mental Health Companion</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 dark:bg-gray-800">
          {/* Error alert */}
          {error && (
            <div className="mb-6">
              <ErrorAlert
                title="Login Failed"
                message={error}
                onClose={() => setError('')}
              />
            </div>
          )}

          {/* Login form */}
          <form onSubmit={handleLogin} className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-calm-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-calm-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-4 py-3 bg-gradient-to-r from-calm-500 to-mint-500 text-white rounded-lg hover:from-calm-600 hover:to-mint-600 disabled:opacity-50 disabled:cursor-not-allowed transition font-semibold dark:from-calm-700 dark:to-mint-600"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300 dark:border-gray-600"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-600 dark:bg-gray-800 dark:text-gray-400">
                or
              </span>
            </div>
          </div>

          {/* Anonymous login */}
          <button
            onClick={handleAnonymousLogin}
            disabled={loading}
            className="w-full px-4 py-3 border-2 border-calm-500 text-calm-600 rounded-lg hover:bg-calm-50 disabled:opacity-50 disabled:cursor-not-allowed transition font-semibold dark:border-calm-400 dark:text-calm-300 dark:hover:bg-calm-900/20"
          >
            Continue as Guest
          </button>

          {/* Footer */}
          <div className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
            <p className="mb-4">
              Don't have an account?{' '}
              <button
                onClick={() => navigate('/register')}
                className="text-calm-600 hover:text-calm-700 font-semibold dark:text-calm-400 dark:hover:text-calm-300"
              >
                Create one
              </button>
            </p>

            {/* Disclaimer */}
            <p className="text-xs text-gray-500 dark:text-gray-500 border-t pt-4 dark:border-gray-700">
              💙 By continuing, you agree that MindCare provides emotional support only, not medical advice. In crisis? Call 988.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
