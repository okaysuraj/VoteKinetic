// Election Lifecycle and Ballot Configuration API routes.

import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';
import { EncryptionService } from '../services/encryption.service';
import { z } from 'zod';
import candidateRoutes from './candidate.routes';

const router = Router();
/** Access guard requiring SuperAdmin or OrgAdmin privileges for destructive/provisioning ops */
const requireAdmin = requireRole(['SUPER_ADMIN', 'ORG_ADMIN']);
/** Access guard permitting ElectionAdmin as well for day-to-day election management */
const requireElectionManager = requireRole(['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN']);

/** Remove encrypted private key material before sending election records to clients. */
function omitPrivateKey<T extends { encryptedPrivateKey?: string | null }>(election: T): Omit<T, 'encryptedPrivateKey'> {
  const { encryptedPrivateKey: _secret, ...safe } = election;
  return safe;
}

// GET /api/elections/my (Protected (Voter))
// Retrieves elections in which the current authenticated voter is registered and eligible to vote.
router.get('/my', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { firebaseUid: req.user!.uid } });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const eligibilities = await prisma.eligibility.findMany({
      where: { email: user.email },
      include: {
        election: {
          select: {
            id: true, title: true, description: true, startDate: true, endDate: true, status: true, type: true
          }
        }
      }
    });

    const elections = eligibilities.map(e => e.election);
    res.json({ elections });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch my elections' });
  }
});

// GET /api/elections (Protected)
// Lists publicly discoverable elections currently in ACTIVE voting status.
router.get('/', requireAuth, async (_req: AuthenticatedRequest, res) => {
  try {
    const elections = await prisma.election.findMany({
      where: { status: 'ACTIVE' },
      select: {
        id: true,
        title: true,
        description: true,
        startDate: true,
        endDate: true,
        status: true,
        type: true,
        publicKey: true
      }
    });

    res.json({ elections });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch elections' });
  }
});

// GET /api/elections/all (Admin only)
// Comprehensive election inventory across all statuses including turnout counts.
router.get('/all', requireAuth, requireElectionManager, async (_req: AuthenticatedRequest, res) => {
  try {
    const elections = await prisma.election.findMany({
      include: {
        organization: true,
        _count: {
          select: { votes: true, eligibility: true }
        }
      }
    });
    res.json({ elections: elections.map(omitPrivateKey) });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch all elections' });
  }
});

// GET /api/elections/:id (Protected)
// Retrieves detailed metadata, candidate roster, and caller's specific eligibility & voting status.
router.get('/:id', requireAuth, async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;

    const election = await prisma.election.findUnique({
      where: { id },
      include: {
        organization: { select: { id: true, name: true } },
        candidates: true,
        _count: {
          select: { votes: true, eligibility: true }
        }
      }
    });

    if (!election) {
      return res.status(404).json({ error: 'Election not found' });
    }

    // Check if current user is eligible
    let userEligibility = null;
    if (req.user?.email) {
      userEligibility = await prisma.eligibility.findUnique({
        where: {
          electionId_email: {
            electionId: id,
            email: req.user.email
          }
        }
      });
    }

    res.json({
      election: omitPrivateKey(election),
      isEligible: !!userEligibility,
      hasVoted: userEligibility?.hasVoted || false
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch election details' });
  }
});

/** Validation schema for creating a new election */
const createElectionSchema = z.object({
  organizationId: z.string().optional(),
  title: z.string().min(3),
  description: z.string().optional(),
  type: z.enum(['SINGLE_CHOICE', 'MULTI_CHOICE', 'RANKED']).optional().default('SINGLE_CHOICE'),
  startDate: z.string(),
  endDate: z.string(),
  candidates: z.array(z.object({
    name: z.string(),
    bio: z.string().optional()
  })).optional().default([])
});

// POST /api/elections (Admin only)
// Provisions a new election, generates RSA asymmetric keys, seals private key,
router.post('/', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const data = createElectionSchema.parse(req.body);

    let orgId = data.organizationId;
    if (!orgId) {
      const firstOrg = await prisma.organization.findFirst();
      if (!firstOrg) {
        const createdOrg = await prisma.organization.create({
          data: { name: 'Default Organization' }
        });
        orgId = createdOrg.id;
      } else {
        orgId = firstOrg.id;
      }
    }

    // Generate RSA key pair for this election
    const { publicKey, privateKey } = EncryptionService.generateKeyPair();

    // Encrypt private key using local KMS equivalent
    const encryptedPrivateKey = EncryptionService.encryptPrivateKey(privateKey);

    const election = await prisma.election.create({
      data: {
        organizationId: orgId,
        title: data.title,
        description: data.description,
        type: data.type,
        startDate: new Date(data.startDate),
        endDate: new Date(data.endDate),
        publicKey: publicKey,
        encryptedPrivateKey: encryptedPrivateKey,
        ...(data.candidates && data.candidates.length > 0 && {
          candidates: {
            create: data.candidates
          }
        })
      },
      include: {
        candidates: true
      }
    });

    res.json({ election: omitPrivateKey(election) });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// DELETE /api/elections/:id (Admin only)
// Permanently deletes an election record and cascade-deletes associated candidates/votes.
router.delete('/:id', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;
    await prisma.$transaction([
      prisma.votingToken.deleteMany({ where: { electionId: id } }),
      prisma.encryptedVote.deleteMany({ where: { electionId: id } }),
      prisma.eligibility.deleteMany({ where: { electionId: id } }),
      prisma.candidate.deleteMany({ where: { electionId: id } }),
      prisma.reminder.deleteMany({ where: { electionId: id } }),
      prisma.abuseReport.updateMany({ where: { electionId: id }, data: { electionId: null } }),
      prisma.userRole.deleteMany({ where: { electionId: id } }),
      prisma.election.delete({ where: { id } }),
    ]);
    res.json({ success: true });
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to delete election' });
  }
});

/** Validation schema for updating mutable election fields */
const updateElectionSchema = z.object({
  title: z.string().min(3).optional(),
  description: z.string().optional(),
  type: z.enum(['SINGLE_CHOICE', 'MULTI_CHOICE', 'RANKED']).optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

// PATCH /api/elections/:id (Admin only)
// Modifies election metadata; prohibited if election is CLOSED or ARCHIVED.
router.patch('/:id', requireAuth, requireElectionManager, async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;
    const data = updateElectionSchema.parse(req.body);

    const existing = await prisma.election.findUnique({ where: { id } });
    if (!existing) return res.status(404).json({ error: 'Election not found' });
    if (existing.status === 'CLOSED' || existing.status === 'ARCHIVED') {
       return res.status(403).json({ error: 'Cannot modify election details in closed or archived status' });
    }

    const election = await prisma.election.update({
      where: { id },
      data: {
        ...(data.title && { title: data.title }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.type && { type: data.type }),
        ...(data.startDate && { startDate: new Date(data.startDate) }),
        ...(data.endDate && { endDate: new Date(data.endDate) }),
      }
    });

    res.json({ election: omitPrivateKey(election) });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

/** Validation schema for transitioning election lifecycle status */
const updateStatusSchema = z.object({
  status: z.enum(['DRAFT', 'SCHEDULED', 'ACTIVE', 'PAUSED', 'CLOSED', 'ARCHIVED'])
});

// PATCH /api/elections/:id/status (Admin only)
// Updates election lifecycle stage (e.g. DRAFT to ACTIVE, ACTIVE to CLOSED).
router.patch('/:id/status', requireAuth, requireElectionManager, async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;
    const { status } = updateStatusSchema.parse(req.body);

    const election = await prisma.election.update({
      where: { id },
      data: { status }
    });

    res.json({ election: omitPrivateKey(election) });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

// POST /api/elections/:id/clone (Admin only)
// Duplicates an election template, generating fresh RSA keys and copying candidates into a DRAFT.
router.post('/:id/clone', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;

    const sourceElection = await prisma.election.findUnique({
      where: { id },
      include: { candidates: true }
    });

    if (!sourceElection) {
      return res.status(404).json({ error: 'Election not found' });
    }

    // Generate new keys for the cloned election
    const keyPair = EncryptionService.generateElectionKeyPair();

    const clonedElection = await prisma.election.create({
      data: {
        title: `Copy of ${sourceElection.title}`,
        description: sourceElection.description,
        type: sourceElection.type,
        status: 'DRAFT',
        organizationId: sourceElection.organizationId,
        publicKey: keyPair.publicKey,
        encryptedPrivateKey: keyPair.encryptedPrivateKey,
        // Keep dates null or same? Usually drafts need new dates
        startDate: new Date(Date.now() + 86400000), // Tomorrow
        endDate: new Date(Date.now() + 86400000 * 3), // +3 days
        candidates: {
          create: sourceElection.candidates.map(c => ({
            name: c.name,
            bio: c.bio,
            imageUrl: c.imageUrl,
            order: c.order
          }))
        }
      }
    });

    res.status(201).json({ message: 'Election cloned successfully', election: omitPrivateKey(clonedElection) });
  } catch (error) {
    res.status(500).json({ error: 'Failed to clone election' });
  }
});

router.use(candidateRoutes);

export default router;
