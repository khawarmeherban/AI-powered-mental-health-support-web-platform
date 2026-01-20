// Error alert component

import React from 'react';

const ErrorAlert = ({ title = 'Error', message, onClose }) => {
  return (
    <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg dark:bg-red-900/20 dark:border-red-600">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-red-800 dark:text-red-400">{title}</h3>
          <p className="text-red-700 dark:text-red-300 text-sm mt-1">{message}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="text-red-500 hover:text-red-700 font-bold"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorAlert;
