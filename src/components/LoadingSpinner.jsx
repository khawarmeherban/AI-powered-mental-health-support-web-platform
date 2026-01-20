// Loading spinner component

import React from 'react';

const LoadingSpinner = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-8">
      <div className="relative w-12 h-12 mb-4">
        <div className="absolute inset-0 rounded-full border-4 border-calm-200 dark:border-calm-700"></div>
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-calm-500 dark:border-t-calm-400 animate-spin"></div>
      </div>
      <p className="text-calm-600 dark:text-calm-400 text-sm font-medium">{message}</p>
    </div>
  );
};

export default LoadingSpinner;
