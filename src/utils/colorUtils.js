// Color and styling utilities

export const emotionColors = {
  'Happy': {
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-700',
    hex: '#22c55e',
    darkBg: 'dark:bg-green-900/30',
    darkText: 'dark:text-green-400'
  },
  'Sad': {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-700',
    hex: '#3b82f6',
    darkBg: 'dark:bg-blue-900/30',
    darkText: 'dark:text-blue-400'
  },
  'Angry': {
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-700',
    hex: '#ef4444',
    darkBg: 'dark:bg-red-900/30',
    darkText: 'dark:text-red-400'
  },
  'Anxious': {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-700',
    hex: '#f59e0b',
    darkBg: 'dark:bg-amber-900/30',
    darkText: 'dark:text-amber-400'
  },
  'Neutral': {
    bg: 'bg-gray-50',
    border: 'border-gray-200',
    text: 'text-gray-700',
    hex: '#6b7280',
    darkBg: 'dark:bg-gray-800',
    darkText: 'dark:text-gray-400'
  }
};

export const getStressLevelColor = (level) => {
  if (level <= 20) return '#22c55e'; // Green - Low
  if (level <= 40) return '#84cc16'; // Lime - Low-Medium
  if (level <= 60) return '#f59e0b'; // Amber - Medium
  if (level <= 80) return '#fb923c'; // Orange - Medium-High
  return '#ef4444'; // Red - High
};

export const getStressLevelLabel = (level) => {
  if (level <= 20) return 'Very Low';
  if (level <= 40) return 'Low';
  if (level <= 60) return 'Moderate';
  if (level <= 80) return 'High';
  return 'Very High';
};

export const getGradientClass = (emotion) => {
  const gradients = {
    'Happy': 'from-green-400 to-emerald-500',
    'Sad': 'from-blue-400 to-cyan-500',
    'Angry': 'from-red-400 to-orange-500',
    'Anxious': 'from-amber-400 to-yellow-500',
    'Neutral': 'from-gray-400 to-gray-500'
  };
  return gradients[emotion] || gradients['Neutral'];
};

export const hexToRgb = (hex) => {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

export const rgbToString = (r, g, b, alpha = 1) => {
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};
