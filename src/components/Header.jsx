// Header component with navigation

import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';

const Header = ({ onMoodClick, onDashboardClick, currentPage = 'chat' }) => {
  const { user, logout } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-calm-600 to-mint-500 text-white shadow-lg dark:from-calm-800 dark:to-mint-700">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div
          onClick={() => navigate('/')}
          className="flex items-center gap-2 cursor-pointer hover:opacity-90 transition"
        >
          <div className="text-2xl">💙</div>
          <h1 className="text-2xl font-bold">MindCare</h1>
        </div>

        {/* Navigation buttons */}
        <nav className="hidden md:flex items-center gap-2">
          <button
            onClick={() => navigate('/chat')}
            className={`px-4 py-2 rounded-lg transition ${
              currentPage === 'chat'
                ? 'bg-white text-calm-600'
                : 'hover:bg-white/20'
            }`}
          >
            💬 Chat
          </button>
          <button
            onClick={() => navigate('/mood')}
            className={`px-4 py-2 rounded-lg transition ${
              currentPage === 'mood'
                ? 'bg-white text-calm-600'
                : 'hover:bg-white/20'
            }`}
          >
            📊 Mood
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            className={`px-4 py-2 rounded-lg transition ${
              currentPage === 'dashboard'
                ? 'bg-white text-calm-600'
                : 'hover:bg-white/20'
            }`}
          >
            📈 Dashboard
          </button>
          <button
            onClick={() => navigate('/profile')}
            className={`px-4 py-2 rounded-lg transition ${
              currentPage === 'profile'
                ? 'bg-white text-calm-600'
                : 'hover:bg-white/20'
            }`}
          >
            ⚙️ Profile
          </button>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-white/20 rounded-lg transition"
            title={isDarkMode ? 'Light mode' : 'Dark mode'}
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>

          {/* User info and logout */}
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-sm truncate max-w-xs">
              {user?.displayName || user?.email || 'Guest'}
            </span>
            <button
              onClick={handleLogout}
              className="px-3 py-2 bg-white/20 hover:bg-white/30 rounded-lg transition text-sm"
            >
              Logout
            </button>
          </div>

          {/* Mobile logout */}
          <button
            onClick={handleLogout}
            className="sm:hidden px-2 py-2 hover:bg-white/20 rounded-lg transition"
            title="Logout"
          >
            🚪
          </button>
        </div>
      </div>

      {/* Mobile menu indicator */}
      <div className="md:hidden px-4 py-2 text-xs opacity-75">
        Mobile navigation: Use menu or bottom tabs
      </div>
    </header>
  );
};

export default Header;
