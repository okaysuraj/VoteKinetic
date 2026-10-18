// Client-side Firebase SDK configuration and initialization.

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

/** Firebase project web credentials */
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'mock',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

/** Initialized Firebase client App instance */
export const app = initializeApp(firebaseConfig);
/** Firebase Authentication client service instance */
export const auth = getAuth(app);
