import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';
import { EncryptionService } from '../services/encryption.service';
import { z } from 'zod';

const router = Router();
const requireAdmin = requireRole(['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN']);

const tallySchema = z.object({
  electionId: z.string().uuid()
});

router.post('/', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { electionId } = tallySchema.parse(req.body);

    const election = await prisma.election.findUnique({
      where: { id: electionId },
      include: {
        candidates: true,
        votes: true
      }
    });

    if (!election) {
      return res.status(404).json({ error: 'Election not found' });
    }

    if (election.status !== 'CLOSED') {
      return res.status(400).json({ error: 'Election must be CLOSED before tallying' });
    }

    if (!election.encryptedPrivateKey) {
      return res.status(500).json({ error: 'Encrypted private key not found for this election' });
    }

    const privateKey = EncryptionService.decryptPrivateKey(election.encryptedPrivateKey);

    // Initialize results map
    const results: Record<string, number> = {};
    election.candidates.forEach(c => {
      results[c.id] = 0;
    });

    // Decrypt and tally
    let validVotes = 0;
    for (const vote of election.votes) {
      try {
        const decryptedPayload = EncryptionService.decryptVote(vote.encryptedPayload, privateKey);
        
        // Expected format: { "candidateId": "..." }
        const payloadObj = JSON.parse(decryptedPayload);
        
        if (payloadObj.candidateId && results[payloadObj.candidateId] !== undefined) {
          results[payloadObj.candidateId]++;
          validVotes++;
        }
      } catch (err) {
        console.error(`Failed to decrypt or parse vote ${vote.id}`, err);
      }
    }

    res.json({
      electionId: election.id,
      totalVotes: election.votes.length,
      validVotes: validVotes,
      tally: results
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to tally votes' });
  }
});

// Export Results — real data from decrypted tally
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

    if (election.status !== 'CLOSED') {
      return res.status(400).json({ error: 'Election must be CLOSED to export results' });
    }

    if (!election.encryptedPrivateKey) {
      return res.status(500).json({ error: 'Encrypted private key not found for this election' });
    }

    const privateKey = EncryptionService.decryptPrivateKey(election.encryptedPrivateKey);

    // Tally votes
    const results: Record<string, number> = {};
    election.candidates.forEach(c => { results[c.id] = 0; });

    let validVotes = 0;
    for (const vote of election.votes) {
      try {
        const decryptedPayload = EncryptionService.decryptVote(vote.encryptedPayload, privateKey);
        const payloadObj = JSON.parse(decryptedPayload);
        if (payloadObj.candidateId && results[payloadObj.candidateId] !== undefined) {
          results[payloadObj.candidateId]++;
          validVotes++;
        }
      } catch (err) {
        // Skip invalid/corrupted votes
      }
    }

    // Build export with candidate names
    const candidateResults = election.candidates.map(c => ({
      name: c.name,
      votes: results[c.id] || 0,
      percentage: validVotes > 0 ? parseFloat(((results[c.id] / validVotes) * 100).toFixed(1)) : 0
    })).sort((a, b) => b.votes - a.votes);

    const exportData = {
      electionId: id,
      title: election.title,
      generatedAt: new Date().toISOString(),
      reportType: 'OFFICIAL_TALLY',
      verifiedBy: 'VoteKinetic Core System',
      data: {
        totalVotes: election.votes.length,
        validVotes,
        invalidVotes: election.votes.length - validVotes,
        candidates: candidateResults
      }
    };

    res.json({ success: true, export: exportData, message: 'Export generated successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate export' });
  }
});

export default router;
