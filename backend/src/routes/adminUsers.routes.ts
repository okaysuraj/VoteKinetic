// Administrative user accounts and voter roster imports.
import { Router } from 'express';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';
import { AuditService } from '../services/audit.service';
import { firebaseAuth } from '../config/firebase';
import { parse } from 'csv-parse/sync';
import { z } from 'zod';

const router = Router();
const requireAdmin = requireRole(['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN']);

/** Validation schema for CSV voter import */
const csvSchema = z.object({
  electionId: z.string().uuid(),
  csvData: z.string() // The clients send CSV text in a JSON body.
});

// POST /api/admin/import-voters (Admin only)
// Ingests CSV data of voter email addresses and bulk-registers voter eligibility roster.
router.post('/import-voters', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { electionId, csvData } = csvSchema.parse(req.body);

    // Parse CSV: expected format "email"
    const records = parse(csvData, {
      columns: true,
      skip_empty_lines: true
    });

    const eligibilityRecords = records.map((record: any) => ({
      electionId,
      email: record.email,
    }));

    // Bulk insert, skipping duplicates
    const result = await prisma.eligibility.createMany({
      data: eligibilityRecords,
      skipDuplicates: true
    });

    await AuditService.log('VOTERS_IMPORTED', 'ELECTION', electionId, req.dbUser?.id, { count: result.count });

    res.json({ message: `Successfully imported ${result.count} voters.` });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

/** Validation schema for single voter manual registration */
const addVoterSchema = z.object({
  electionId: z.string().uuid(),
  email: z.string().email()
});

// POST /api/admin/add-voter (Admin only)
// Manually appends an individual voter email to an election's eligibility roll.
router.post('/add-voter', requireAuth, requireAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const { electionId, email } = addVoterSchema.parse(req.body);

    await prisma.eligibility.create({
      data: {
        electionId,
        email
      }
    });

    await AuditService.log('VOTER_ADDED', 'ELECTION', electionId, req.dbUser?.id, { email });

    res.json({ message: 'Voter added successfully' });
  } catch (error: any) {
    if (error.code === 'P2002') {
      res.status(400).json({ error: 'Voter already exists in this election' });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
});

// GET /api/admin/users (Admin only)
// Retrieves registered user accounts with attached role permissions.
router.get('/users', requireAuth, requireAdmin, async (_req, res) => {
  try {
    const users = await prisma.user.findMany({ include: { roles: { include: { role: true } } } });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// POST /api/admin/users (SuperAdmin only)
// Provisions a user in Firebase Auth and persists the corresponding Prisma profile.
router.post('/users', requireAuth, requireRole(['SUPER_ADMIN']), async (req, res) => {
  try {
    const { email, displayName, password, role: roleName } = req.body;

    // Create real Firebase user
    if (!firebaseAuth) throw new Error('Firebase Admin is not configured');
    const firebaseUser = await firebaseAuth.createUser({
      email,
      password: password || `TempPass_${Date.now()}!`,
      displayName
    });

    // Create Prisma user with real Firebase UID
    const user = await prisma.user.create({
      data: {
        firebaseUid: firebaseUser.uid,
        email,
        displayName
      }
    });

    // Assign role if specified
    if (roleName) {
      const role = await prisma.role.findUnique({ where: { name: roleName } });
      if (role) {
        await prisma.userRole.create({
          data: { userId: user.id, roleId: role.id }
        });
      }
    }

    res.status(201).json(user);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Failed to create user' });
  }
});

// POST /api/admin/users/:id/block (SuperAdmin, OrgAdmin)
// Deactivates a user account, disabling voting and administrative privileges.
router.post('/users/:id/block', requireAuth, requireRole(['SUPER_ADMIN', 'ORG_ADMIN']), async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const user = await prisma.user.update({
      where: { id },
      data: { isActive: false }
    });

    if (firebaseAuth) {
      try {
        await firebaseAuth.updateUser(user.firebaseUid, { disabled: true });
        await firebaseAuth.revokeRefreshTokens(user.firebaseUid);
      } catch (fbErr) {
        console.warn('Warning: failed to disable Firebase user on block:', fbErr);
      }
    }

    await AuditService.log('USER_BLOCKED', 'USER', id, req.dbUser?.id, { reason });
    res.json({ message: 'User blocked successfully', user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to block user' });
  }
});

// POST /api/admin/users/:id/unblock (SuperAdmin, OrgAdmin)
// Reactivates a previously blocked user account in Prisma and Firebase Auth.
router.post('/users/:id/unblock', requireAuth, requireRole(['SUPER_ADMIN', 'ORG_ADMIN']), async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;

    const user = await prisma.user.update({
      where: { id },
      data: { isActive: true }
    });

    if (firebaseAuth) {
      try {
        await firebaseAuth.updateUser(user.firebaseUid, { disabled: false });
      } catch (fbErr) {
        console.warn('Warning: failed to re-enable Firebase user on unblock:', fbErr);
      }
    }

    await AuditService.log('USER_UNBLOCKED', 'USER', id, req.dbUser?.id);
    res.json({ message: 'User reactivated successfully', user });
  } catch (error) {
    res.status(500).json({ error: 'Failed to unblock user' });
  }
});

export default router;
