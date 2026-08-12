import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';

const router = Router();
const requireAdmin = requireRole(['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN']);

// List broadcasts
router.get('/', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const broadcasts = await prisma.broadcast.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json({ broadcasts });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch broadcasts' });
  }
});

// Get a specific broadcast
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

// Create and send a broadcast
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

    // Mock sending process
    console.log(`[BROADCAST] Sending "${title}" to ${audience} via ${channels.join(', ')}`);

    res.status(201).json({ success: true, broadcast });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create broadcast' });
  }
});

export default router;
