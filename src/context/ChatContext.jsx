// Chat Context
// Manages chat state and current conversation globally

import React, { createContext, useState, useContext, useCallback } from 'react';
import { generateAIResponse } from '../services/chatService.js';
import { addMessageToConversation } from '../services/firestoreService.js';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const [currentConversationId, setCurrentConversationId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Send a message and get AI response
  const sendMessage = useCallback(async (userMessage, userId) => {
    if (!userMessage.trim() || !userId) {
      setError('Invalid message or user');
      return null;
    }

    setLoading(true);
    setError(null);

    try {
      // Create user message object
      const userMsg = {
        id: Date.now(),
        type: 'user',
        text: userMessage,
        timestamp: new Date().toISOString()
      };

      // Generate AI response
      const aiAnalysis = generateAIResponse(userMessage);
      const aiMsg = {
        id: Date.now() + 1,
        type: 'ai',
        text: aiAnalysis.response,
        emotion: aiAnalysis.emotion,
        stressLevel: aiAnalysis.stressLevel,
        riskDetected: aiAnalysis.riskDetected,
        riskFlags: aiAnalysis.riskFlags,
        timestamp: new Date().toISOString()
      };

      // Update local messages
      setMessages(prev => [...prev, userMsg, aiMsg]);

      // Save to Firestore if conversation exists
      if (currentConversationId) {
        await addMessageToConversation(currentConversationId, userMsg);
        await addMessageToConversation(currentConversationId, aiMsg);
      }

      return {
        success: true,
        userMessage: userMsg,
        aiMessage: aiMsg,
        analysis: aiAnalysis
      };
    } catch (err) {
      console.error('Error sending message:', err);
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  }, [currentConversationId]);

  // Start new conversation
  const startNewConversation = useCallback((conversationId = null, initialMessages = []) => {
    setCurrentConversationId(conversationId || null);
    setMessages(initialMessages);
    setError(null);
  }, []);

  // Clear messages
  const clearMessages = useCallback(() => {
    setMessages([]);
    setCurrentConversationId(null);
  }, []);

  const value = {
    currentConversationId,
    setCurrentConversationId,
    messages,
    setMessages,
    loading,
    error,
    sendMessage,
    startNewConversation,
    clearMessages
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};
