// Chat message component

import React from 'react';
import { getRelativeTime } from '../utils/dateUtils';
import { emotionColors } from '../utils/colorUtils';
import { getEmotionEmoji } from '../services/emotionEngine';

const ChatMessage = ({ message }) => {
  const isUser = message.type === 'user';
  const isAI = message.type === 'ai';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4 animate-fade-in`}>
      <div
        className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-lg break-words ${
          isUser
            ? 'bg-calm-500 text-white rounded-br-none shadow-md'
            : 'bg-gray-100 text-gray-800 rounded-bl-none shadow-md dark:bg-gray-700 dark:text-gray-100'
        }`}
      >
        <p className="text-sm leading-relaxed">{message.text}</p>

        {/* Emotion indicator for AI messages */}
        {isAI && message.emotion && (
          <div className="mt-2 flex items-center gap-2 text-xs opacity-75">
            <span>{getEmotionEmoji(message.emotion)}</span>
            <span>{message.emotion}</span>
            {message.stressLevel !== undefined && (
              <>
                <span>•</span>
                <span>Stress: {message.stressLevel}%</span>
              </>
            )}
          </div>
        )}

        {/* Risk alert for AI messages */}
        {isAI && message.riskDetected && (
          <div className="mt-2 p-2 bg-red-100 text-red-800 rounded text-xs dark:bg-red-900/30 dark:text-red-200">
            ⚠️ Crisis resources are available. Please reach out for help.
          </div>
        )}

        {/* Timestamp */}
        <div className={`mt-2 text-xs opacity-60`}>
          {getRelativeTime(message.timestamp)}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
