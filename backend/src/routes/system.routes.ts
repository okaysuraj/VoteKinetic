import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';
import { redisClient } from '../config/redis';

const router = Router();
const requireSuperAdmin = requireRole(['SUPER_ADMIN']);

// Feature Flags — real data from FeatureFlag table
router.get('/feature-flags', requireAuth, requireSuperAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const flags = await prisma.featureFlag.findMany({
      orderBy: { key: 'asc' }
    });

    // Convert array to object for backward compat
    const flagsObj: Record<string, boolean> = {};
    flags.forEach(f => { flagsObj[f.key] = f.enabled; });

    res.json({ flags: flagsObj, flagDetails: flags });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch feature flags' });
  }
});

router.put('/feature-flags', requireAuth, requireSuperAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { key, enabled, description } = req.body;

    if (!key) {
      return res.status(400).json({ error: 'key is required' });
    }

    const flag = await prisma.featureFlag.upsert({
      where: { key },
      update: { enabled, ...(description !== undefined && { description }) },
      create: { key, enabled: enabled || false, description }
    });

    res.json({ success: true, flag });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update feature flags' });
  }
});

// Billing/Usage API — placeholder until Stripe integration
router.get('/billing', requireAuth, requireSuperAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    // Real metrics from the DB to give meaningful data
    const [totalUsers, totalVotes] = await Promise.all([
      prisma.user.count(),
      prisma.encryptedVote.count(),
    ]);

    res.json({
      isPlaceholder: true,
      currentCycle: {
        activeVoters: totalUsers,
        apiRequests: totalVotes * 3, // rough estimate: token + submit + receipt
        amountDue: 0,
        currency: 'USD'
      },
      plan: 'SELF_HOSTED',
      message: 'Billing integration not yet configured. Connect a Stripe account for real billing.'
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch billing info' });
  }
});

// Blockchain Sync API — placeholder for future integration
router.post('/blockchain/sync', requireAuth, requireSuperAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    res.json({
      isPlaceholder: true,
      success: true,
      message: 'Blockchain sync is a planned feature. No distributed ledger is currently configured.',
      nodesVerified: 0
    });
  } catch (error) {
    res.status(500).json({ error: 'Blockchain sync failed' });
  }
});

// System Health — real checks
router.get('/health', requireAuth, requireSuperAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    // Test DB connection
    let dbConnection = 'DISCONNECTED';
    try {
      await prisma.$queryRawUnsafe('SELECT 1');
      dbConnection = 'CONNECTED';
    } catch { /* stays DISCONNECTED */ }

    // Test Redis connection
    let redisConnection = 'DISCONNECTED';
    try {
      await redisClient.ping();
      redisConnection = 'CONNECTED';
    } catch { /* stays DISCONNECTED */ }

    res.json({
      uptime: process.uptime(),
      dbConnection,
      redisConnection,
      nodeVersion: process.version,
      memoryUsage: process.memoryUsage(),
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch system health' });
  }
});

export default router;
