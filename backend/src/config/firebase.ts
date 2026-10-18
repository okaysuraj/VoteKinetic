// Firebase Admin SDK initialization for VoteKinetic backend.

import * as admin from 'firebase-admin';
import dotenv from 'dotenv';

dotenv.config();

/** Singleton Firebase Admin App instance */
let firebaseApp: admin.app.App | null = null;

try {
  // Verify mandatory Firebase Service Account credentials in environment
  if (process.env.FIREBASE_PROJECT_ID && process.env.FIREBASE_PRIVATE_KEY && process.env.FIREBASE_CLIENT_EMAIL) {
    const serviceAccount = {
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      // Replace escaped newlines with actual newline characters in private key
      privateKey: process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n'),
    };

    firebaseApp = admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } else {
    console.warn('⚠️ FIREBASE_PROJECT_ID, FIREBASE_PRIVATE_KEY, or FIREBASE_CLIENT_EMAIL not found in environment. Firebase Admin is NOT initialized.');
  }
} catch (error) {
  console.error('❌ Failed to initialize Firebase Admin:', error);
}

export { firebaseApp, admin };
