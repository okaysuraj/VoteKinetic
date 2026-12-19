// Authentication middleware for VoteKinetic API.

import { Request, Response, NextFunction } from 'express';
import { firebaseAuth } from '../config/firebase';
import type { User } from '../generated/prisma/client';

/**
 * Extended Express Request interface carrying authenticated Firebase identity
 * and optional associated Prisma database user entity.
 */
export interface AuthenticatedRequest extends Request {
  /** Verified Firebase authentication payload */
  user?: {
    uid: string;
    email?: string;
  };
  /** Hydrated Prisma database record matching the authenticated user */
  dbUser?: User;
}

/**
 * Express Middleware: requireAuth
 * Extracts Bearer token from the HTTP Authorization header or query parameter,
 * verifies its signature via Firebase Admin Auth, and rejects unauthenticated requests.
 *
 * @param req - AuthenticatedRequest carrying HTTP headers and optional token query
 * @param res - Express Response object for returning 401/403/500 errors
 * @param next - Express NextFunction to proceed to downstream handlers
 */
export const requireAuth = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  let token = '';

  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.split('Bearer ')[1];
  } else if (req.query.token && typeof req.query.token === 'string') {
    token = req.query.token;
  }

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: No token provided' });
  }

  if (!firebaseAuth) {
    console.error('Firebase Admin not initialized');
    return res.status(500).json({ error: 'Internal Server Error' });
  }

  try {
    const decodedToken = await firebaseAuth.verifyIdToken(token);
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email,
    };
    next();
  } catch (error) {
    console.error('Error verifying Firebase token:', error);
    return res.status(403).json({ error: 'Forbidden: Invalid token' });
  }
};
