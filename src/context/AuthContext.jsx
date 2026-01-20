// Authentication Context
// Manages user authentication state globally

import React, { createContext, useState, useEffect, useContext } from 'react';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInAnonymously,
  signOut,
  onAuthStateChanged,
  updateProfile
} from 'firebase/auth';
import { auth } from '../services/firebase.js';
import { createUserProfile, getUserProfile } from '../services/firestoreService.js';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Setup auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        setUser(currentUser);
        
        if (currentUser) {
          // Fetch user profile
          const profile = await getUserProfile(currentUser.uid);
          setUserProfile(profile);
        } else {
          setUserProfile(null);
        }
      } catch (err) {
        console.error('Error in auth state change:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  // Register with email and password
  const register = async (email, password, displayName) => {
    setError(null);
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      const newUser = result.user;

      // Update profile with display name
      if (displayName) {
        await updateProfile(newUser, { displayName });
      }

      // Create user profile in Firestore
      await createUserProfile(newUser.uid, email, displayName);

      setUser(newUser);
      return { success: true, user: newUser };
    } catch (err) {
      const errorMessage = err.code === 'auth/email-already-in-use'
        ? 'Email is already registered'
        : err.code === 'auth/weak-password'
        ? 'Password should be at least 6 characters'
        : err.message;
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  // Login with email and password
  const login = async (email, password) => {
    setError(null);
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      setUser(result.user);
      return { success: true, user: result.user };
    } catch (err) {
      const errorMessage = err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password'
        ? 'Invalid email or password'
        : err.message;
      setError(errorMessage);
      throw new Error(errorMessage);
    }
  };

  // Anonymous login
  const loginAnonymously = async () => {
    setError(null);
    try {
      const result = await signInAnonymously(auth);
      setUser(result.user);
      return { success: true, user: result.user };
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Logout
  const logout = async () => {
    setError(null);
    try {
      await signOut(auth);
      setUser(null);
      setUserProfile(null);
      return { success: true };
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const value = {
    user,
    userProfile,
    loading,
    error,
    register,
    login,
    loginAnonymously,
    logout,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
