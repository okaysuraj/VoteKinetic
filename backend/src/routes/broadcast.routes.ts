// Civic Broadcast and Mass Announcement API routes.
import { Router } from 'express';
import { z } from 'zod';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';
import { AuditService } from '../services/audit.service';

const router = Router();
const requireAdmin = requireRole(['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN']);

const createBroadcastSchema = z.object({
  title: z.string().min(2),
  content: z.string().min(2),
  type: z.enum(['announcement', 'reminder', 'alert']).optional().default('announcement'),
  audience: z.string().optional().default('all'),
  electionId: z.string().optional().nullable(),
  orgId: z.string().optional().nullable(),
  channels: z.array(z.string()).optional().default(['in-app']),
});

// GET /api/broadcasts (Admin only)
router.get('/', requireAuth, requireAdmin, async (_req: AuthenticatedRequest, res) => {
  try {
    const broadcasts = await prisma.broadcast.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json({ broadcasts });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch broadcasts' });
  }
});

// GET /api/broadcasts/:id (Admin only)
router.get('/:id', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const broadcast = await prisma.broadcast.findUnique({
      where: { id: req.params.id },
    });
    if (!broadcast) return res.status(404).json({ error: 'Broadcast not found' });
    res.json({ broadcast });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch broadcast' });
  }
});

// POST /api/broadcasts (Admin only)
// Persists the broadcast and fans out real in-app Notification rows to the targeted audience.
router.post('/', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const data = createBroadcastSchema.parse(req.body);

    // Resolve recipient user IDs from PostgreSQL based on audience scope.
    let recipientIds: string[] = [];
    if (data.electionId) {
      const eligibilities = await prisma.eligibility.findMany({
        where: { electionId: data.electionId },
        select: { email: true },
      });
      const emails = eligibilities.map(e => e.email);
      if (emails.length > 0) {
        const users = await prisma.user.findMany({
          where: { email: { in: emails }, isActive: true },
          select: { id: true },
        });
        recipientIds = users.map(u => u.id);
      }
    } else if (data.orgId) {
      const memberships = await prisma.userRole.findMany({
        where: { organizationId: data.orgId },
        select: { userId: true },
      });
      recipientIds = Array.from(new Set(memberships.map(m => m.userId)));
    } else {
      const users = await prisma.user.findMany({
        where: { isActive: true },
        select: { id: true },
      });
      recipientIds = users.map(u => u.id);
    }

    const result = await prisma.$transaction(async (tx) => {
      const broadcast = await tx.broadcast.create({
        data: {
          title: data.title,
          content: data.content,
          type: data.type,
          audience: data.audience,
          electionId: data.electionId || null,
          orgId: data.orgId || null,
          channels: data.channels,
          sentBy: req.dbUser?.id || req.user?.uid,
        },
      });

      if (recipientIds.length > 0) {
        await tx.notification.createMany({
          data: recipientIds.map(userId => ({
            userId,
            title: data.title,
            content: data.content,
            type: data.type === 'alert' ? 'security' : 'info',
          })),
        });
      }

      return { broadcast, deliveredCount: recipientIds.length };
    });

    await AuditService.log('BROADCAST_SENT', 'BROADCAST', result.broadcast.id, req.dbUser?.id, {
      audience: data.audience,
      electionId: data.electionId,
      orgId: data.orgId,
      deliveredCount: result.deliveredCount,
      channels: data.channels,
    });

    res.status(201).json({
      success: true,
      broadcast: result.broadcast,
      deliveredCount: result.deliveredCount,
    });
  } catch (error: any) {
    res.status(400).json({ error: error?.message || 'Failed to create broadcast' });
  }
});

export default router;
