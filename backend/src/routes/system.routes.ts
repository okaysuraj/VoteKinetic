// System Diagnostics, Feature Flags, Usage, Integrity Verification, and Health API routes.
import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';
import { EncryptionService } from '../services/encryption.service';
import { AuditService } from '../services/audit.service';

const router = Router();
const requireSuperAdmin = requireRole(['SUPER_ADMIN']);

// GET /api/system/feature-flags (SuperAdmin only)
router.get('/feature-flags', requireAuth, requireSuperAdmin, async (_req: AuthenticatedRequest, res) => {
  try {
    const flags = await prisma.featureFlag.findMany({
      orderBy: { key: 'asc' },
    });
    const flagsObj: Record<string, boolean> = {};
    flags.forEach(f => { flagsObj[f.key] = f.enabled; });
    res.json({ flags: flagsObj, flagDetails: flags });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch feature flags' });
  }
});

// PUT /api/system/feature-flags (SuperAdmin only)
router.put('/feature-flags', requireAuth, requireSuperAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { key, enabled, description } = req.body;
    if (!key) return res.status(400).json({ error: 'key is required' });

    const flag = await prisma.featureFlag.upsert({
      where: { key },
      update: { enabled: Boolean(enabled), ...(description !== undefined && { description }) },
      create: { key, enabled: Boolean(enabled), description },
    });

    await AuditService.log('FEATURE_FLAG_UPDATED', 'FEATURE_FLAG', flag.id, req.dbUser?.id, {
      key: flag.key,
      enabled: flag.enabled,
    });

    res.json({ success: true, flag });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update feature flags' });
  }
});

// GET /api/system/billing (SuperAdmin only)
// Live usage breakdown calculated directly from PostgreSQL records.
router.get('/billing', requireAuth, requireSuperAdmin, async (_req: AuthenticatedRequest, res) => {
  try {
    const [totalUsers, totalVotes, totalElections, activeElections, totalOrganizations, organizations] = await Promise.all([
      prisma.user.count(),
      prisma.encryptedVote.count(),
      prisma.election.count(),
      prisma.election.count({ where: { status: 'ACTIVE' } }),
      prisma.organization.count(),
      prisma.organization.findMany({
        select: {
          id: true,
          name: true,
          currency: true,
          _count: { select: { users: true, elections: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
    ]);

    res.json({
      plan: 'SELF_HOSTED_NEON',
      currentCycle: {
        activeVoters: totalUsers,
        totalVotes,
        totalElections,
        activeElections,
        totalOrganizations,
        apiRequests: totalVotes * 3,
        amountDue: 0,
        currency: 'USD',
      },
      organizations: organizations.map(org => ({
        id: org.id,
        name: org.name,
        currency: org.currency,
        members: org._count.users,
        elections: org._count.elections,
      })),
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch usage metrics' });
  }
});

// POST /api/system/blockchain/sync (SuperAdmin only)
// Cryptographically verifies every stored EncryptedVote hash against sha256(encryptedPayload).
router.post('/blockchain/sync', requireAuth, requireSuperAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const votes = await prisma.encryptedVote.findMany({
      select: { id: true, electionId: true, encryptedPayload: true, voteHash: true },
    });

    let verifiedVotes = 0;
    const mismatchedIds: string[] = [];
    for (const vote of votes) {
      const expected = EncryptionService.hashPayload(vote.encryptedPayload);
      if (expected === vote.voteHash) {
        verifiedVotes += 1;
      } else {
        mismatchedIds.push(vote.id);
      }
    }

    const integrityRate = votes.length > 0 ? Number(((verifiedVotes / votes.length) * 100).toFixed(2)) : 100;
    const verifiedAt = new Date().toISOString();

    await AuditService.log('INTEGRITY_VERIFICATION_RUN', 'SYSTEM', 'encrypted_votes', req.dbUser?.id, {
      checkedVotes: votes.length,
      verifiedVotes,
      mismatchedVotes: mismatchedIds.length,
      integrityRate,
    });

    res.json({
      success: mismatchedIds.length === 0,
      checkedVotes: votes.length,
      verifiedVotes,
      mismatchedVotes: mismatchedIds.length,
      mismatchedIds: mismatchedIds.slice(0, 20),
      integrityRate,
      verifiedAt,
      message: mismatchedIds.length === 0
        ? `All ${verifiedVotes} stored encrypted ballots matched their SHA-256 commitment hashes.`
        : `${mismatchedIds.length} ballot hash mismatch(es) detected.`,
    });
  } catch (error) {
    res.status(500).json({ error: 'Integrity verification failed' });
  }
});

// GET /api/system/health (SuperAdmin only)
router.get('/health', requireAuth, requireSuperAdmin, async (_req: AuthenticatedRequest, res) => {
  try {
    let dbConnection = 'DISCONNECTED';
    let latencyMs: number | null = null;
    const started = Date.now();
    try {
      await prisma.$queryRawUnsafe('SELECT 1');
      latencyMs = Date.now() - started;
      dbConnection = 'CONNECTED';
    } catch { /* stays DISCONNECTED */ }

    res.json({
      uptime: process.uptime(),
      dbConnection,
      dbLatencyMs: latencyMs,
      nodeVersion: process.version,
      memoryUsage: process.memoryUsage(),
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch system health' });
  }
});

export default router;
