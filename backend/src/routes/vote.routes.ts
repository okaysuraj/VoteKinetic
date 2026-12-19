// Anonymous Voting and Cryptographic Ballot Ingestion API routes.

import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { prisma } from '../db/prisma';
import crypto from 'crypto';

import rateLimit from 'express-rate-limit';

const router = Router();

/**
 * Strict Rate Limiter for Voting endpoints.
 * Caps requests at 10 per minute per IP to prevent ballot spamming and token exhaustion attacks.
 */
const voteLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10, // 10 requests per minute
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many voting requests, please try again later.' }
});

// POST /api/vote/token (Protected (Eligible Voter))
// Step 1 of the voting protocol. Validates voter eligibility and election ACTIVE status,
router.post('/token', requireAuth, voteLimiter, async (req: AuthenticatedRequest, res) => {
  try {
    const { electionId } = req.body;
    if (!electionId) {
      return res.status(400).json({ error: 'Election ID is required' });
    }
    const userEmail = req.user!.email!;

    // Verify election is active
    const election = await prisma.election.findUnique({
      where: { id: electionId }
    });
    if (!election) {
      return res.status(404).json({ error: 'Election not found' });
    }
    if (election.status !== 'ACTIVE') {
      return res.status(400).json({ error: `Election is not active (current status: ${election.status})` });
    }

    // Verify eligibility
    const eligibility = await prisma.eligibility.findUnique({
      where: {
        electionId_email: {
          electionId,
          email: userEmail
        }
      }
    });

    if (!eligibility) {
      return res.status(403).json({ error: 'Not eligible to vote in this election' });
    }
    if (eligibility.hasVoted) {
      return res.status(403).json({ error: 'Already voted in this election' });
    }

    // Generate token
    const rawToken = crypto.randomBytes(32).toString('hex');
    const tokenHash = crypto.createHash('sha256').update(rawToken).digest('hex');
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 mins

    await prisma.$transaction(async (tx) => {
      // Invalidate any previously uncast tokens for this eligibility
      await tx.votingToken.updateMany({
        where: {
          eligibilityId: eligibility.id,
          isUsed: false
        },
        data: {
          isUsed: true
        }
      });

      // Issue fresh token tied to eligibility (eligibility.hasVoted remains false until /submit)
      await tx.votingToken.create({
        data: {
          electionId,
          eligibilityId: eligibility.id,
          tokenHash,
          expiresAt
        }
      });
    });

    // Return the raw token (only sent once to client)
    res.json({ token: rawToken, expiresAt });
  } catch (error) {
    console.error('Error generating vote token:', error);
    res.status(500).json({ error: 'Failed to generate token' });
  }
});

// POST /api/vote/submit (Public / Anonymous with valid voting token)
// Step 2 of the voting protocol (Anonymous). Verifies the single-use token against its SHA-256 hash,
router.post('/submit', voteLimiter, async (req, res) => {
  try {
    const { electionId, token, encryptedPayload } = req.body;

    if (!electionId || !token || !encryptedPayload) {
      return res.status(400).json({ error: 'Missing electionId, token, or encryptedPayload' });
    }

    // Verify election is active
    const election = await prisma.election.findUnique({
      where: { id: electionId }
    });
    if (!election || election.status !== 'ACTIVE') {
      return res.status(400).json({ error: 'Election is not currently open for voting' });
    }

    const tokenHash = crypto.createHash('sha256').update(token).digest('hex');
    const voteHash = crypto.createHash('sha256').update(encryptedPayload).digest('hex');

    // Perform atomic transaction: conditionally burn token to prevent race condition,
    // mark voter as voted, save vote, and write audit log.
    await prisma.$transaction(async (tx) => {
      // 1. Atomically consume the token ensuring it hasn't been used concurrently
      const consumeResult = await tx.votingToken.updateMany({
        where: {
          tokenHash,
          electionId,
          isUsed: false,
          expiresAt: { gt: new Date() }
        },
        data: {
          isUsed: true,
          usedAt: new Date()
        }
      });

      if (consumeResult.count !== 1) {
        throw new Error('TOKEN_INVALID_OR_ALREADY_USED');
      }

      // 2. Fetch the consumed token to retrieve eligibilityId
      const consumedToken = await tx.votingToken.findUnique({
        where: { tokenHash }
      });

      // 3. Atomically mark voter eligibility as hasVoted = true
      if (consumedToken?.eligibilityId) {
        await tx.eligibility.update({
          where: { id: consumedToken.eligibilityId },
          data: { hasVoted: true }
        });
      }

      // 4. Insert append-only encrypted vote
      await tx.encryptedVote.create({
        data: {
          electionId,
          encryptedPayload,
          voteHash
        }
      });

      // 5. Audit log entry
      await tx.auditLog.create({
        data: {
          action: 'BALLOT_CAST_ANONYMOUS',
          entityType: 'Election',
          entityId: electionId,
          details: JSON.stringify({ voteHash, timestamp: new Date() })
        }
      });
    });

    res.json({ success: true, receipt: voteHash });
  } catch (error: any) {
    if (error?.message === 'TOKEN_INVALID_OR_ALREADY_USED') {
      return res.status(403).json({ error: 'Invalid, expired, or already used voting token' });
    }
    console.error('Vote submission error:', error);
    res.status(500).json({ error: 'Failed to submit vote' });
  }
});

// GET /api/vote/verify/:receiptHash (Public / Anonymous receipt lookup)
// Confirms whether an encrypted ballot matching the given SHA-256 receipt hash exists
// without disclosing voter identity or ballot contents.
router.get('/verify/:receiptHash', voteLimiter, async (req, res) => {
  try {
    const receiptHash = String(req.params.receiptHash || '').trim().toLowerCase();
    if (!/^[a-f0-9]{64}$/.test(receiptHash)) {
      return res.status(400).json({ error: 'Receipt must be a 64-character SHA-256 hex digest.' });
    }

    const vote = await prisma.encryptedVote.findUnique({
      where: { voteHash: receiptHash },
      select: {
        id: true,
        electionId: true,
        encryptedPayload: true,
        voteHash: true,
        submittedAt: true,
        election: { select: { title: true, status: true } },
      },
    });

    if (!vote) {
      return res.status(404).json({
        found: false,
        receiptHash,
        message: 'No recorded ballot matched this receipt hash.',
      });
    }

    const recomputed = crypto.createHash('sha256').update(vote.encryptedPayload).digest('hex');
    res.json({
      found: true,
      receiptHash: vote.voteHash,
      electionId: vote.electionId,
      electionTitle: vote.election.title,
      electionStatus: vote.election.status,
      submittedAt: vote.submittedAt,
      integrityVerified: recomputed === vote.voteHash,
    });
  } catch (error) {
    console.error('Receipt verification error:', error);
    res.status(500).json({ error: 'Failed to verify receipt' });
  }
});

export default router;
