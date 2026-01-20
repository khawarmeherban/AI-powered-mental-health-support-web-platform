// Chat page - Main AI chat interface

import React, { useState, useEffect, useRef } from 'react';
import Header from '../components/Header';
import ChatMessage from '../components/ChatMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';
import SuccessAlert from '../components/SuccessAlert';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { getGreetingMessage } from '../services/chatService';
import { validateMessage } from '../utils/validationUtils';
import { useNavigate } from 'react-router-dom';

const ChatPage = () => {
  const { user, isAuthenticated } = useAuth();
  const {
    currentConversationId,
    messages,
    setMessages,
    loading,
    error,
    sendMessage,
    startNewConversation
  } = useChat();

  const [userInput, setUserInput] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [showDisclaimer, setShowDisclaimer] = useState(true);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  // Initialize chat
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (messages.length === 0) {
      const greeting = getGreetingMessage();
      setMessages([
        {
          id: 1,
          type: 'ai',
          text: greeting,
          emotion: 'Neutral',
          stressLevel: 50,
          timestamp: new Date().toISOString()
        }
      ]);
      startNewConversation();
    }
  }, [isAuthenticated, navigate]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!validateMessage(userInput)) {
      setSuccessMessage('');
      return;
    }

    const message = userInput;
    setUserInput('');

    const result = await sendMessage(message, user.uid);

    if (result?.success) {
      setSuccessMessage('Message sent!');
      setTimeout(() => setSuccessMessage(''), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      <Header currentPage="chat" />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-6 flex flex-col">
        {/* Disclaimer */}
        {showDisclaimer && (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg dark:bg-blue-900/20 dark:border-blue-700">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-semibold text-blue-900 dark:text-blue-400 mb-2">
                  💙 About MindCare
                </h3>
                <p className="text-blue-800 dark:text-blue-300 text-sm">
                  MindCare provides emotional support conversations powered by AI. This platform
                  is <strong>NOT</strong> a replacement for medical advice or professional mental health
                  services. If you're in crisis or having thoughts of self-harm, please reach out to
                  emergency services or a crisis helpline immediately.
                </p>
              </div>
              <button
                onClick={() => setShowDisclaimer(false)}
                className="text-blue-500 hover:text-blue-700 font-bold text-lg"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Error alert */}
        {error && (
          <ErrorAlert
            title="Error"
            message={error}
            onClose={() => {}}
          />
        )}

        {/* Success message */}
        {successMessage && (
          <SuccessAlert
            message={successMessage}
            onClose={() => setSuccessMessage('')}
            autoClose={2000}
          />
        )}

        {/* Messages container */}
        <div className="flex-1 overflow-y-auto mb-6 space-y-2">
          {messages.length === 0 ? (
            <LoadingSpinner message="Starting conversation..." />
          ) : (
            messages.map(msg => <ChatMessage key={msg.id} message={msg} />)
          )}
          {loading && <LoadingSpinner message="AI is thinking..." />}
          <div ref={messagesEndRef} />
        </div>

        {/* Message input form */}
        <form onSubmit={handleSendMessage} className="space-y-3">
          <div className="flex gap-3">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Share your thoughts, feelings, or ask for support..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-calm-500 disabled:opacity-50 dark:bg-gray-800 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
              disabled={loading}
              maxLength={2000}
            />
            <button
              type="submit"
              disabled={loading || !userInput.trim()}
              className="px-6 py-3 bg-gradient-to-r from-calm-500 to-mint-500 text-white rounded-lg hover:from-calm-600 hover:to-mint-600 disabled:opacity-50 disabled:cursor-not-allowed transition font-medium dark:from-calm-700 dark:to-mint-600"
            >
              {loading ? '⏳' : '📤'}
            </button>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {userInput.length}/2000 characters
          </p>
        </form>

        {/* Footer info */}
        <div className="mt-6 p-4 bg-gray-100 rounded-lg text-center text-sm text-gray-600 dark:bg-gray-800 dark:text-gray-400">
          <p>💙 Your conversation is private and encrypted. Learn more in our privacy policy.</p>
        </div>
      </main>
    </div>
  );
};

export default ChatPage;
