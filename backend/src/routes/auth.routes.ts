// Authentication and Identity Synchronization API routes.

import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { prisma } from '../db/prisma';

const router = Router();

// POST /api/users/sync (Protected (Requires valid Firebase Bearer token))
// Synchronizes the authenticated Firebase user with the PostgreSQL database.
router.post('/sync', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const { uid, email } = req.user!;

    // Find or create user
    const user = await prisma.user.upsert({
      where: { firebaseUid: uid },
      update: {
        email: email || '',
      },
      create: {
        firebaseUid: uid,
        email: email || '',
      },
      include: {
        roles: {
          include: {
            role: true
          }
        }
      }
    });

    let finalUser = user;
    if (user.roles.length === 0) {
      let voterRole = await prisma.role.findUnique({ where: { name: 'VOTER' } });
      if (!voterRole) {
        voterRole = await prisma.role.create({
          data: { name: 'VOTER', permissions: ['election:vote', 'election:view'] }
        });
      }
      await prisma.userRole.create({
        data: {
          userId: user.id,
          roleId: voterRole.id
        }
      });
      finalUser = (await prisma.user.findUnique({
        where: { id: user.id },
        include: {
          roles: {
            include: {
              role: true
            }
          }
        }
      })) || user;
    }

    res.json({ message: 'User synced', user: finalUser });
  } catch (error) {
    console.error('Error syncing user:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

export default router;
