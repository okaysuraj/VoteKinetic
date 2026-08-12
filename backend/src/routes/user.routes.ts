import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { prisma } from '../db/prisma';
import { z } from 'zod';

const router = Router();

// Get current user profile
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

const updateProfileSchema = z.object({
  displayName: z.string().optional(),
  preferences: z.record(z.any()).optional(),
});

// Update current user profile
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

// Get active sessions — real data from UserSession table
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

// Revoke session — real deletion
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

// Get user activity logs — real data from AuditLog table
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
