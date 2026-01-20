// Firebase configuration
// Get these from Firebase Console: https://console.firebase.google.com/

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAg2rPv08CdTAbUEDcZtbBSgySlKarVPtg",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "ai-mental-health-web-platform.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "ai-mental-health-web-platform",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "ai-mental-health-web-platform.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "922042328916",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:922042328916:web:7e4e277829ca7fef610ac1",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-5RWTSH01PP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Cloud Storage and get a reference to the service
export const storage = getStorage(app);

export default app;
