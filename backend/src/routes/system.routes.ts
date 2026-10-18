// System Diagnostics, Feature Flags, and Health Telemetry API routes.

import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';

const router = Router();
/** Guard ensuring only SuperAdmin can inspect system telemetry and mutate feature flags */
const requireSuperAdmin = requireRole(['SUPER_ADMIN']);

// GET /api/system/feature-flags (SuperAdmin only)
// Retrieves key-value boolean map and metadata list of all active feature flags.
router.get('/feature-flags', requireAuth, requireSuperAdmin, async (_req: AuthenticatedRequest, res) => {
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

// PUT /api/system/feature-flags (SuperAdmin only)
// Upserts a feature flag toggle state and description.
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

// GET /api/system/billing (SuperAdmin only)
// Retrieves current tenant platform usage counters (active voters, estimated API calls).
router.get('/billing', requireAuth, requireSuperAdmin, async (_req: AuthenticatedRequest, res) => {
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

// POST /api/system/blockchain/sync (SuperAdmin only)
// Placeholder endpoint verifying distributed ledger synchronization status.
router.post('/blockchain/sync', requireAuth, requireSuperAdmin, async (_req: AuthenticatedRequest, res) => {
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

// GET /api/system/health (SuperAdmin only)
// Deep system health probe testing live PostgreSQL connectivity, process uptime, and memory usage.
router.get('/health', requireAuth, requireSuperAdmin, async (_req: AuthenticatedRequest, res) => {
  try {
    // Test DB connection
    let dbConnection = 'DISCONNECTED';
    try {
      await prisma.$queryRawUnsafe('SELECT 1');
      dbConnection = 'CONNECTED';
    } catch { /* stays DISCONNECTED */ }

    res.json({
      uptime: process.uptime(),
      dbConnection,
      nodeVersion: process.version,
      memoryUsage: process.memoryUsage(),
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch system health' });
  }
});

export default router;
