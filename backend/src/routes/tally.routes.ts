// Vote Tallying and Official Report Export API routes.

import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';

import { z } from 'zod';
import { TallyService } from '../services/tally.service';

const router = Router();
/** Guard ensuring only Election, Organization, or Super Admins can trigger tallying */
const requireAdmin = requireRole(['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN']);

/** Validation schema for triggering election tally */
const tallySchema = z.object({
  electionId: z.string()
});

// POST /api/tally (Admin only)
// Decrypts and tallies votes for a closed election.
router.post('/', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { electionId } = tallySchema.parse(req.body);
    const result = await TallyService.tallyElection(electionId);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message || 'Failed to tally votes' });
  }
});

// GET /api/tally/:id/export (Admin only)
// Generates a certified export report containing candidate percentages, valid/invalid vote counts,
router.get('/:id/export', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;

    const election = await prisma.election.findUnique({
      where: { id },
      include: {
        candidates: true,
        votes: true
      }
    });

    if (!election) {
      return res.status(404).json({ error: 'Election not found' });
    }

    const tallyResult = await TallyService.tallyElection(id);

    // Build export with candidate names
    const candidateResults = election.candidates.map(c => ({
      id: c.id,
      name: c.name,
      votes: tallyResult.tally[c.id] || 0,
      percentage: tallyResult.validVotes > 0 ? parseFloat((( (tallyResult.tally[c.id] || 0) / tallyResult.validVotes) * 100).toFixed(1)) : 0
    })).sort((a, b) => b.votes - a.votes);

    const exportData = {
      electionId: id,
      title: election.title,
      type: election.type,
      generatedAt: new Date().toISOString(),
      reportType: 'OFFICIAL_TALLY',
      verifiedBy: 'VoteKinetic Core System',
      data: {
        totalVotes: tallyResult.totalVotes,
        validVotes: tallyResult.validVotes,
        invalidVotes: tallyResult.totalVotes - tallyResult.validVotes,
        candidates: candidateResults,
        winnerId: tallyResult.winnerId,
        rankedRounds: tallyResult.rankedRounds
      }
    };

    res.json({ success: true, export: exportData, message: 'Export generated successfully.' });
  } catch (error: any) {
    res.status(400).json({ error: error.message || 'Failed to generate export' });
  }
});

export default router;
