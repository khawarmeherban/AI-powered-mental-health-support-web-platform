// Firestore database service
// Handles all database operations for users, conversations, and moods

import {
  collection,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  getDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp
} from 'firebase/firestore';
import { db } from './firebase.js';

// ==================== USER PROFILE ====================

export const createUserProfile = async (userId, email, displayName = null) => {
  try {
    await updateDoc(doc(db, 'users', userId), {
      email,
      displayName,
      createdAt: Timestamp.now(),
      lastLogin: Timestamp.now(),
      preferences: {
        darkMode: false,
        notifications: true,
        dataConsent: false
      },
      privacySettings: {
        shareAnalytics: false,
        allowContactResearch: false,
        deleteDataOnRequest: true
      }
    });
    return { success: true };
  } catch (error) {
    console.error('Error creating user profile:', error);
    throw error;
  }
};

export const getUserProfile = async (userId) => {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (userDoc.exists()) {
      return { id: userDoc.id, ...userDoc.data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting user profile:', error);
    throw error;
  }
};

export const updateUserProfile = async (userId, updates) => {
  try {
    await updateDoc(doc(db, 'users', userId), {
      ...updates,
      updatedAt: Timestamp.now()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
};

// ==================== CHAT CONVERSATIONS ====================

export const saveConversation = async (userId, messages) => {
  try {
    const docRef = await addDoc(collection(db, 'conversations'), {
      userId,
      messages,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error saving conversation:', error);
    throw error;
  }
};

export const addMessageToConversation = async (conversationId, message) => {
  try {
    const conversationRef = doc(db, 'conversations', conversationId);
    const conversationSnap = await getDoc(conversationRef);
    
    if (!conversationSnap.exists()) {
      throw new Error('Conversation not found');
    }

    const existingMessages = conversationSnap.data().messages || [];
    const newMessages = [...existingMessages, message];

    await updateDoc(conversationRef, {
      messages: newMessages,
      updatedAt: Timestamp.now()
    });

    return { success: true, messageCount: newMessages.length };
  } catch (error) {
    console.error('Error adding message:', error);
    throw error;
  }
};

export const getUserConversations = async (userId, limitCount = 50) => {
  try {
    const q = query(
      collection(db, 'conversations'),
      where('userId', '==', userId),
      orderBy('updatedAt', 'desc'),
      limit(limitCount)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error getting conversations:', error);
    throw error;
  }
};

export const getConversation = async (conversationId) => {
  try {
    const conversationSnap = await getDoc(doc(db, 'conversations', conversationId));
    if (conversationSnap.exists()) {
      return { id: conversationSnap.id, ...conversationSnap.data() };
    }
    return null;
  } catch (error) {
    console.error('Error getting conversation:', error);
    throw error;
  }
};

// ==================== MOOD TRACKING ====================

export const saveMoodEntry = async (userId, moodData) => {
  try {
    const docRef = await addDoc(collection(db, 'moods'), {
      userId,
      emotion: moodData.emotion,
      stressLevel: moodData.stressLevel,
      notes: moodData.notes || '',
      activities: moodData.activities || [],
      timestamp: Timestamp.now(),
      date: new Date().toISOString().split('T')[0]
    });
    return { id: docRef.id, success: true };
  } catch (error) {
    console.error('Error saving mood entry:', error);
    throw error;
  }
};

export const getUserMoods = async (userId, days = 30) => {
  try {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const q = query(
      collection(db, 'moods'),
      where('userId', '==', userId),
      where('timestamp', '>=', Timestamp.fromDate(startDate)),
      orderBy('timestamp', 'desc')
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error getting moods:', error);
    throw error;
  }
};

export const getMoodStats = async (userId, days = 30) => {
  try {
    const moods = await getUserMoods(userId, days);

    if (moods.length === 0) {
      return {
        avgStressLevel: 0,
        emotionCounts: {},
        dailyData: []
      };
    }

    // Calculate average stress
    const avgStressLevel = Math.round(
      moods.reduce((sum, mood) => sum + mood.stressLevel, 0) / moods.length
    );

    // Count emotions
    const emotionCounts = {};
    moods.forEach(mood => {
      emotionCounts[mood.emotion] = (emotionCounts[mood.emotion] || 0) + 1;
    });

    // Group by date for daily data
    const dailyData = {};
    moods.forEach(mood => {
      const date = mood.date;
      if (!dailyData[date]) {
        dailyData[date] = {
          date,
          avgStress: 0,
          emotion: mood.emotion,
          count: 0
        };
      }
      dailyData[date].avgStress += mood.stressLevel;
      dailyData[date].count += 1;
    });

    // Calculate daily averages
    Object.keys(dailyData).forEach(date => {
      dailyData[date].avgStress = Math.round(
        dailyData[date].avgStress / dailyData[date].count
      );
    });

    return {
      avgStressLevel,
      emotionCounts,
      dailyData: Object.values(dailyData).sort((a, b) => 
        new Date(a.date) - new Date(b.date)
      ),
      totalEntries: moods.length
    };
  } catch (error) {
    console.error('Error getting mood stats:', error);
    throw error;
  }
};

// ==================== DATA MANAGEMENT ====================

export const deleteUserData = async (userId) => {
  try {
    // Delete all conversations
    const conversationsSnapshot = await getDocs(
      query(collection(db, 'conversations'), where('userId', '==', userId))
    );
    for (const doc of conversationsSnapshot.docs) {
      await deleteDoc(doc.ref);
    }

    // Delete all moods
    const moodsSnapshot = await getDocs(
      query(collection(db, 'moods'), where('userId', '==', userId))
    );
    for (const doc of moodsSnapshot.docs) {
      await deleteDoc(doc.ref);
    }

    // Delete user profile
    await deleteDoc(doc(db, 'users', userId));

    return { success: true, message: 'All user data has been deleted.' };
  } catch (error) {
    console.error('Error deleting user data:', error);
    throw error;
  }
};

export const exportUserData = async (userId) => {
  try {
    const profile = await getUserProfile(userId);
    const conversations = await getUserConversations(userId, 1000);
    const moods = await getUserMoods(userId, 365);

    return {
      profile,
      conversations,
      moods,
      exportedAt: new Date().toISOString()
    };
  } catch (error) {
    console.error('Error exporting user data:', error);
    throw error;
  }
};
