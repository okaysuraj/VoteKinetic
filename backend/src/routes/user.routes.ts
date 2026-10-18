// Voter and User Account API routes.

import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { prisma } from '../db/prisma';
import { z } from 'zod';

const router = Router();

// GET /api/user/profile (Protected (Voter/Any authenticated user))
// Retrieves current authenticated user's profile, assigned organizational roles, and preferences.
router.get('/profile', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { firebaseUid: req.user!.uid },
      include: {
        roles: {
          include: { role: true, organization: true }
        }
      }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

/** Schema validating user profile update payload */
const updateProfileSchema = z.object({
  displayName: z.string().optional(),
  preferences: z.record(z.any()).optional(),
});

// PUT /api/user/profile (Protected)
// Updates mutable profile attributes (display name and arbitrary preference flags).
router.put('/profile', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const data = updateProfileSchema.parse(req.body);

    const user = await prisma.user.update({
      where: { firebaseUid: req.user!.uid },
      data: {
        displayName: data.displayName !== undefined ? data.displayName : undefined,
        preferences: data.preferences !== undefined ? data.preferences : undefined
      }
    });

    res.json({ user });
  } catch (error: any) {
    res.status(400).json({ error: error.message || 'Failed to update profile' });
  }
});

// GET /api/user/sessions (Protected)
// Retrieves all active device sessions associated with the user.
router.get('/sessions', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { firebaseUid: req.user!.uid } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const sessions = await prisma.userSession.findMany({
      where: { userId: user.id },
      orderBy: { lastActive: 'desc' }
    });

    res.json({ sessions });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch sessions' });
  }
});

// DELETE /api/user/sessions/:id (Protected)
// Revokes and terminates a specific device session owned by the authenticated user.
router.delete('/sessions/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({ where: { firebaseUid: req.user!.uid } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    // Ensure the session belongs to the current user
    const session = await prisma.userSession.findFirst({
      where: { id, userId: user.id }
    });

    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    await prisma.userSession.delete({ where: { id } });

    res.json({ success: true, message: `Session ${id} revoked` });
  } catch (error) {
    res.status(500).json({ error: 'Failed to revoke session' });
  }
});

// GET /api/user/activity (Protected)
// Fetches chronological immutable audit trail records triggered by the user.
router.get('/activity', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { firebaseUid: req.user!.uid } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const activity = await prisma.auditLog.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
      take: 50
    });

    res.json({ activity });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch activity logs' });
  }
});

export default router;
