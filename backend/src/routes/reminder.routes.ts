import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';

const router = Router();
const requireAdmin = requireRole(['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN']);

// List reminders
router.get('/', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { electionId } = req.query;
    
    const reminders = await prisma.reminder.findMany({
      where: electionId ? { electionId: String(electionId) } : {},
      orderBy: { scheduledAt: 'asc' }
    });
    
    res.json({ reminders });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reminders' });
  }
});

// Create a reminder
router.post('/', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { electionId, scheduledAt, type, message } = req.body;
    
    if (!electionId || !scheduledAt) {
      return res.status(400).json({ error: 'electionId and scheduledAt are required' });
    }

    const reminder = await prisma.reminder.create({
      data: {
        electionId,
        scheduledAt: new Date(scheduledAt),
        type: type || 'email',
        message
      }
    });

    res.status(201).json({ success: true, reminder });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create reminder' });
  }
});

// Delete a reminder
router.delete('/:id', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;
    await prisma.reminder.delete({ where: { id } });
    res.json({ success: true, message: 'Reminder deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete reminder' });
  }
});

export default router;
