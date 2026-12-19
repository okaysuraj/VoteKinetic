// Candidate creation, editing, removal, and ballot ordering.
import { Router } from 'express';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';

const router = Router();
const requireAdmin = requireRole(['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN']);

// POST /api/elections/:id/candidates (Admin only)
// Adds a candidate to an election ballot.
router.post('/:id/candidates', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;
    const { name, bio, imageUrl, order } = req.body;

    const candidate = await prisma.candidate.create({
      data: {
        electionId: id,
        name,
        bio,
        imageUrl,
        order: order || 0
      }
    });

    res.status(201).json(candidate);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create candidate' });
  }
});

// PATCH /api/elections/:id/candidates/:candidateId (Admin only)
// Updates candidate bio, name, or headshot URL.
router.patch('/:id/candidates/:candidateId', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { id, candidateId } = req.params;
    const { name, bio, imageUrl } = req.body;

    const candidate = await prisma.candidate.update({
      where: { id: candidateId, electionId: id },
      data: {
        ...(name && { name }),
        ...(bio !== undefined && { bio }),
        ...(imageUrl && { imageUrl })
      }
    });

    res.json(candidate);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update candidate' });
  }
});

// DELETE /api/elections/:id/candidates/:candidateId (Admin only)
// Removes a candidate from an election ballot.
router.delete('/:id/candidates/:candidateId', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { id, candidateId } = req.params;

    await prisma.candidate.delete({
      where: { id: candidateId, electionId: id }
    });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete candidate' });
  }
});

// POST /api/elections/:id/candidates/reorder (Admin only)
// Updates display sorting orders of candidates within an election.
router.post('/:id/candidates/reorder', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;
    const { orders } = req.body; // Array of { id: string, order: number }

    if (!Array.isArray(orders)) {
      return res.status(400).json({ error: 'orders must be an array' });
    }

    // Update orders in a transaction
    await prisma.$transaction(
      orders.map((item) =>
        prisma.candidate.update({
          where: { id: item.id },
          data: { order: item.order }
        })
      )
    );

    res.json({ success: true, message: 'Candidates reordered successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to reorder candidates' });
  }
});

export default router;
