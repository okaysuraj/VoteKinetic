// Scheduled Voter Turnout Reminder API routes.

import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';

const router = Router();
/** Guard permitting SuperAdmin, OrgAdmin, or ElectionAdmin */
const requireAdmin = requireRole(['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN']);

// GET /api/reminders (Admin only)
// Lists scheduled reminders, optionally filtered by electionId query parameter.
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

// POST /api/reminders (Admin only)
// Schedules a turnout push notification or email reminder for an election.
router.post('/', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { electionId, scheduledAt, scheduledFor, type, message, title } = req.body;
    const finalSchedule = scheduledAt || scheduledFor;
    const finalMessage = message || title;

    if (!electionId || !finalSchedule) {
      return res.status(400).json({ error: 'electionId and scheduledAt/scheduledFor are required' });
    }

    const reminder = await prisma.reminder.create({
      data: {
        electionId,
        scheduledAt: new Date(finalSchedule),
        type: type || 'email',
        message: finalMessage || 'Election reminder'
      }
    });

    res.status(201).json({ success: true, reminder });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create reminder' });
  }
});

// DELETE /api/reminders/:id (Admin only)
// Cancels and deletes a scheduled turnout reminder before dispatch.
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
