// Civic Broadcast and Mass Announcement API routes.

import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';

const router = Router();
/** Guard permitting SuperAdmin, OrgAdmin, or ElectionAdmin */
const requireAdmin = requireRole(['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN']);

// GET /api/broadcasts (Admin only)
// Lists historical broadcasts sorted by most recently created.
router.get('/', requireAuth, requireAdmin, async (_req: AuthenticatedRequest, res) => {
  try {
    const broadcasts = await prisma.broadcast.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json({ broadcasts });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch broadcasts' });
  }
});

// GET /api/broadcasts/:id (Admin only)
// Retrieves full details and targeted delivery channels for a specific broadcast.
router.get('/:id', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const broadcast = await prisma.broadcast.findUnique({
      where: { id: req.params.id }
    });
    if (!broadcast) return res.status(404).json({ error: 'Broadcast not found' });
    res.json({ broadcast });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch broadcast' });
  }
});

// POST /api/broadcasts (Admin only)
// Creates and dispatches a new broadcast message to a targeted audience.
router.post('/', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { title, content, type, audience, electionId, orgId, channels } = req.body;

    const broadcast = await prisma.broadcast.create({
      data: {
        title,
        content,
        type: type || 'announcement',
        audience: audience || 'all',
        electionId,
        orgId,
        channels: channels || ['email', 'in-app'],
        sentBy: req.user?.uid
      }
    });

    // Delivery channels are stored here; external delivery needs a separate worker.

    res.status(201).json({ success: true, broadcast });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create broadcast' });
  }
});

export default router;
