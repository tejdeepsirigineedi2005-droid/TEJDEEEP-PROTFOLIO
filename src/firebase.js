// Firebase Configuration Template for Tejdeep Sirigineedi's Portfolio
// Follow these instructions to enable Firebase Firestore backend for the Contact Form:
// 1. Go to https://console.firebase.google.com/
// 2. Create a new project named "tejdeep-portfolio"
// 3. Add a Web App to get your Firebase configuration keys
// 4. Create a .env.local file in the root folder with:
//    VITE_FIREBASE_API_KEY=your_api_key
//    VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
//    VITE_FIREBASE_PROJECT_ID=your_project_id
//    VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
//    VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
//    VITE_FIREBASE_APP_ID=your_app_id

import { initializeApp, getApps } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: import.meta.env?.VITE_FIREBASE_API_KEY || "AIzaSyDemoConfigKeyForTejdeepPortfolio2026",
  authDomain: import.meta.env?.VITE_FIREBASE_AUTH_DOMAIN || "tejdeep-portfolio.firebaseapp.com",
  projectId: import.meta.env?.VITE_FIREBASE_PROJECT_ID || "tejdeep-portfolio",
  storageBucket: import.meta.env?.VITE_FIREBASE_STORAGE_BUCKET || "tejdeep-portfolio.appspot.com",
  messagingSenderId: import.meta.env?.VITE_FIREBASE_MESSAGING_SENDER_ID || "123456789012",
  appId: import.meta.env?.VITE_FIREBASE_APP_ID || "1:123456789012:web:abc123def4567890"
};

// Check if Firebase is configured with real credentials
export const isFirebaseConfigured = Boolean(
  import.meta.env?.VITE_FIREBASE_API_KEY && 
  import.meta.env?.VITE_FIREBASE_PROJECT_ID
);

let app;
let db = null;

try {
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApps()[0];
  }
  if (isFirebaseConfigured) {
    db = getFirestore(app);
  }
} catch (error) {
  console.warn("Firebase initialization notice:", error.message);
}

/**
 * Submit message to Firebase Firestore (or fallback local simulation if Firebase env vars not configured)
 * @param {Object} messageData { name, email, subject, message }
 */
export const sendContactMessage = async (messageData) => {
  if (db && isFirebaseConfigured) {
    try {
      const docRef = await addDoc(collection(db, "messages"), {
        ...messageData,
        createdAt: serverTimestamp()
      });
      return { success: true, id: docRef.id, mode: 'firebase' };
    } catch (err) {
      console.error("Error writing to Firestore:", err);
      throw err;
    }
  } else {
    // Fallback simulation mode for instant working demo
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Store message in localStorage for demonstration review
    const existingLogs = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
    const newEntry = {
      id: 'demo_' + Date.now(),
      ...messageData,
      createdAt: new Date().toISOString()
    };
    existingLogs.push(newEntry);
    localStorage.setItem('portfolio_messages', JSON.stringify(existingLogs));

    return { 
      success: true, 
      id: newEntry.id, 
      mode: 'simulation',
      note: 'Message saved in demo mode. Configure .env.local with Firebase keys for production database persistence.' 
    };
  }
};

export { app, db };
