// Success alert component

import React, { useEffect, useState } from 'react';

const SuccessAlert = ({ message, onClose, autoClose = 5000 }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (autoClose) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        onClose?.();
      }, autoClose);
      return () => clearTimeout(timer);
    }
  }, [autoClose, onClose]);

  if (!isVisible) return null;

  return (
    <div className="bg-green-50 border-l-4 border-green-500 p-4 rounded-r-lg dark:bg-green-900/20 dark:border-green-600 animate-slide-down">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <span className="text-green-600 dark:text-green-400 text-xl">✓</span>
          <p className="text-green-700 dark:text-green-300 text-sm">{message}</p>
        </div>
        <button
          onClick={() => {
            setIsVisible(false);
            onClose?.();
          }}
          className="text-green-500 hover:text-green-700 font-bold"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default SuccessAlert;
