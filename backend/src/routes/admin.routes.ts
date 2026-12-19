// System and Election Administration API routes.

import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';
import { AuditService } from '../services/audit.service';
import adminUsersRoutes from './adminUsers.routes';
import { z } from 'zod';

const router = Router();

/** Access guard permitting SuperAdmin, OrgAdmin, or ElectionAdmin */
const requireAdmin = requireRole(['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN']);

/** Validation schema for emergency pausing an election */
const pauseElectionSchema = z.object({
  electionId: z.string().uuid()
});

// POST /api/admin/pause (Admin only)
// Emergency circuit breaker to halt voting on an active election and record an audit log.
router.post('/pause', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { electionId } = pauseElectionSchema.parse(req.body);

    const election = await prisma.election.update({
      where: { id: electionId },
      data: { status: 'PAUSED' }
    });

    await AuditService.log('ELECTION_PAUSED', 'ELECTION', electionId, req.dbUser?.id);
    res.json({ message: 'Election paused securely', election });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// GET /api/admin/abuse-reports (SuperAdmin only)
// Lists reported security and abuse incidents.
router.get('/abuse-reports', requireAuth, requireRole(['SUPER_ADMIN']), async (_req, res) => {
  try {
    const reports = await prisma.abuseReport.findMany({
      orderBy: { createdAt: 'desc' },
      take: 50,
      include: {
        user: { select: { email: true, displayName: true } },
        election: { select: { id: true, title: true } }
      }
    });
    res.json({ reports });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch abuse reports' });
  }
});

// PATCH /api/admin/abuse-reports/:id (SuperAdmin only)
// Updates status or records resolution actions for a security abuse ticket.
router.patch('/abuse-reports/:id', requireAuth, requireRole(['SUPER_ADMIN']), async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;
    const { status, resolution } = req.body;

    const report = await prisma.abuseReport.update({
      where: { id },
      data: {
        status: status || 'RESOLVED',
        resolution,
        resolvedAt: new Date(),
        resolvedBy: req.user?.uid
      }
    });

    await AuditService.log('ABUSE_REPORT_RESOLVED', 'ABUSE_REPORT', id, req.dbUser?.id, { status, resolution });
    res.json({ report });
  } catch (error) {
    res.status(500).json({ error: 'Failed to resolve abuse report' });
  }
});

// GET /api/admin/metrics (SuperAdmin only)
// Aggregates platform-level counts for users, elections, ballots, and organizations.
router.get('/metrics', requireAuth, requireRole(['SUPER_ADMIN']), async (_req: AuthenticatedRequest, res) => {
  try {
    const [totalUsers, totalElections, totalVotes, totalOrganizations] = await Promise.all([
      prisma.user.count(),
      prisma.election.count(),
      prisma.encryptedVote.count(),
      prisma.organization.count(),
    ]);

    const activeElections = await prisma.election.count({ where: { status: 'ACTIVE' } });
    const activeOrganizations = await prisma.organization.count({
      where: { elections: { some: { status: 'ACTIVE' } } }
    });

    res.json({
      totalUsers,
      totalElections,
      totalVotes,
      totalOrganizations,
      activeElections,
      activeOrganizations,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch metrics' });
  }
});

// GET /api/admin/dashboard (Admin, Observer, Auditor, SuperAdmin)
// Consolidates role-appropriate KPI counts and recent security alerts.
const requireDashboardViewer = requireRole(['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN', 'OBSERVER', 'AUDITOR']);
router.get('/dashboard', requireAuth, requireDashboardViewer, async (req: AuthenticatedRequest, res) => {
  try {
    const dbUser = req.dbUser as { roles?: Array<{ role: { name: string }; organizationId?: string | null }> } | undefined;
    const roleNames = dbUser?.roles?.map(r => r.role.name) ?? [];
    const isSuperAdmin = roleNames.includes('SUPER_ADMIN');
    const isObserverOnly = !isSuperAdmin && !roleNames.some(r => r === 'ORG_ADMIN' || r === 'ELECTION_ADMIN');
    const orgIds = dbUser?.roles
      ?.filter(r => (r.role.name === 'ORG_ADMIN' || r.role.name === 'ELECTION_ADMIN') && r.organizationId)
      .map(r => r.organizationId!) ?? [];
    const electionScope = !isSuperAdmin && !isObserverOnly && orgIds.length > 0
      ? { organizationId: { in: orgIds } }
      : {};
    const voteScope = Object.keys(electionScope).length > 0 ? { election: electionScope } : {};

    const [totalUsers, totalElections, activeElections, totalVotes, totalOrganizations, totalVoters] = await Promise.all([
      prisma.user.count(),
      prisma.election.count({ where: electionScope }),
      prisma.election.count({ where: { ...electionScope, status: 'ACTIVE' } }),
      prisma.encryptedVote.count({ where: voteScope }),
      isSuperAdmin ? prisma.organization.count() : Promise.resolve(orgIds.length),
      prisma.eligibility.count({ where: voteScope }),
    ]);

    const activeOrganizations = isSuperAdmin
      ? await prisma.organization.count({
          where: { elections: { some: { status: 'ACTIVE' } } }
        })
      : activeElections > 0 ? Math.max(orgIds.length, 1) : 0;

    // Only SuperAdmins receive security-alert audit details on the overview endpoint
    const recentAlerts = isSuperAdmin
      ? await prisma.auditLog.findMany({
          where: {
            action: {
              in: ['LOGIN_FAILED', 'BRUTE_FORCE_DETECTED', 'SUSPICIOUS_ACTIVITY', 'VOTER_ADDED', 'ELECTION_PAUSED']
            }
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
          include: {
            user: { select: { email: true, displayName: true } }
          }
        })
      : [];

    res.json({
      metrics: {
        totalUsers,
        totalElections,
        activeElections,
        totalVoters,
        totalVotes,
        totalOrganizations,
        activeOrganizations,
      },
      recentAlerts,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
});

// GET /api/admin/audit-logs (Protected)
// Paginated audit log retrieval. Regular voters only see their own actions;
router.get('/audit-logs', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const { entityType, limit = '20', offset = '0', userId: filterUserId } = req.query;

    const user = await prisma.user.findUnique({
      where: { firebaseUid: req.user!.uid },
      include: { roles: { include: { role: true } } }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const canReadGlobalLogs = user.roles.some(r =>
      ['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN', 'OBSERVER', 'AUDITOR'].includes(r.role.name)
    );

    // Build where clause
    const where: any = {};

    if (!canReadGlobalLogs) {
      // Non-privileged voters can only see their own logs
      where.userId = user.id;
    } else if (filterUserId && typeof filterUserId === 'string') {
      where.userId = filterUserId;
    }

    if (entityType && typeof entityType === 'string') {
      where.entityType = entityType;
    }

    const logs = await prisma.auditLog.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      take: parseInt(limit as string),
      skip: parseInt(offset as string),
      include: {
        user: { select: { email: true, displayName: true } }
      }
    });

    const total = await prisma.auditLog.count({ where });

    res.json({ logs, total });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch audit logs' });
  }
});

// GET /api/admin/analytics/turnout/:electionId (Admin only)
// Computes voter turnout rate and hourly ballot submission time-series distributions.
router.get('/analytics/turnout/:electionId', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { electionId } = req.params;

    const election = await prisma.election.findUnique({
      where: { id: electionId },
      include: {
        _count: { select: { votes: true, eligibility: true } },
        eligibility: {
          select: { hasVoted: true }
        },
        votes: {
          select: { submittedAt: true }
        }
      }
    });

    if (!election) {
      return res.status(404).json({ error: 'Election not found' });
    }

    const totalEligible = election._count.eligibility;
    const totalVotes = election._count.votes;
    const turnoutPercentage = totalEligible > 0 ? ((totalVotes / totalEligible) * 100).toFixed(1) : '0';

    // Group votes by hour for time-series data
    const hourlyTurnout: Record<string, number> = {};
    election.votes.forEach((vote: any) => {
      // Group by date + hour string (e.g. "2024-11-05T08:00:00Z")
      const d = new Date(vote.submittedAt);
      d.setMinutes(0, 0, 0); // truncate to hour
      const hourKey = d.toISOString();
      if (!hourlyTurnout[hourKey]) {
        hourlyTurnout[hourKey] = 0;
      }
      hourlyTurnout[hourKey]++;
    });

    // Format for frontend
    const timeSeries = Object.entries(hourlyTurnout)
      .map(([time, count]) => ({ time, count }))
      .sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());

    res.json({
      electionId,
      title: election.title,
      totalEligible,
      totalVotes,
      turnoutPercentage: parseFloat(turnoutPercentage),
      status: election.status,
      timeSeries
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch turnout analytics' });
  }
});

// GET /api/admin/metrics/live (SuperAdmin only)
// Server-Sent Events (SSE) stream pushing realtime platform KPIs every 5 seconds.
router.get('/metrics/live', requireAuth, requireRole(['SUPER_ADMIN']), (req: AuthenticatedRequest, res) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders(); // flush the headers to establish SSE

  const sendMetrics = async () => {
    try {
      const [totalUsers, totalElections, totalVotes] = await Promise.all([
        prisma.user.count(),
        prisma.election.count(),
        prisma.encryptedVote.count()
      ]);
      const data = JSON.stringify({ totalUsers, totalElections, totalVotes });
      res.write(`data: ${data}\n\n`);
    } catch (error) {
      console.error('SSE Metrics Error:', error);
    }
  };

  // Send initial metrics
  sendMetrics();

  // Send updates every 5 seconds
  const intervalId = setInterval(sendMetrics, 5000);

  req.on('close', () => {
    clearInterval(intervalId);
    res.end();
  });
});

router.use(adminUsersRoutes);

export default router;
