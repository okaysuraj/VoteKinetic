// Organization and Multi-Tenancy Management API routes.

import { Router } from 'express';
import { requireAuth, AuthenticatedRequest } from '../middleware/auth.middleware';
import { requireRole } from '../middleware/rbac.middleware';
import { prisma } from '../db/prisma';
import { AuditService } from '../services/audit.service';
import { z } from 'zod';

const router = Router();

/** Enforces SUPER_ADMIN access level */
const requireSuperAdmin = requireRole(['SUPER_ADMIN']);
/** Enforces SUPER_ADMIN or ORG_ADMIN access level */
const requireOrgAdminOrSuper = requireRole(['SUPER_ADMIN', 'ORG_ADMIN']);

/** Verifies an ORG_ADMIN belongs to the target organization; SUPER_ADMIN always passes. */
function canAccessOrg(req: AuthenticatedRequest, orgId: string): boolean {
  const user = req.dbUser as { roles?: Array<{ role: { name: string }; organizationId?: string | null }> } | undefined;
  const roles = user?.roles ?? [];
  if (roles.some(r => r.role.name === 'SUPER_ADMIN')) return true;
  return roles.some(r => r.role.name === 'ORG_ADMIN' && r.organizationId === orgId);
}

/** Validation schema for creating a new organization */
const createOrgSchema = z.object({
  name: z.string().min(2),
  domain: z.string().optional(),
  timezone: z.string().optional(),
  currency: z.string().optional(),
});

// POST /api/organizations (SuperAdmin only)
// Creates a new tenant organization in the platform.
router.post('/', requireAuth, requireSuperAdmin, async (req: AuthenticatedRequest, res) => {
  try {
    const data = createOrgSchema.parse(req.body);

    const org = await prisma.organization.create({
      data: {
        name: data.name,
        domain: data.domain,
        timezone: data.timezone,
        currency: data.currency,
      }
    });

    await AuditService.log('ORGANIZATION_CREATED', 'ORGANIZATION', org.id, req.dbUser?.id);
    res.json({ organization: org });
  } catch (error: any) {
    res.status(400).json({ error: error.message || 'Failed to create organization' });
  }
});

// GET /api/organizations (SuperAdmin, OrgAdmin)
// Lists organizations. SuperAdmins receive all platform organizations;
router.get('/', requireAuth, requireOrgAdminOrSuper, async (req: AuthenticatedRequest, res) => {
  try {
    const user = req.dbUser as any;
    const isSuperAdmin = user?.roles?.some((r: any) => r.role.name === 'SUPER_ADMIN');

    let orgs;
    if (isSuperAdmin) {
      orgs = await prisma.organization.findMany({
        include: {
          _count: {
            select: { users: true, elections: true }
          }
        }
      });
    } else {
      const orgIds = user?.roles
        ?.filter((r: any) => r.role.name === 'ORG_ADMIN' && r.organizationId)
        .map((r: any) => r.organizationId) || [];

      orgs = await prisma.organization.findMany({
        where: { id: { in: orgIds } },
        include: {
          _count: {
            select: { users: true, elections: true }
          }
        }
      });
    }

    res.json({ organizations: orgs });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch organizations' });
  }
});

// GET /api/organizations/:id (SuperAdmin, OrgAdmin)
// Retrieves metadata, aggregate vote count, and recent elections for an organization.
router.get('/:id', requireAuth, requireOrgAdminOrSuper, async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;
    if (!canAccessOrg(req, id)) {
      return res.status(403).json({ error: 'Forbidden: No access to this organization' });
    }

    const org = await prisma.organization.findUnique({
      where: { id },
      include: {
        _count: {
          select: { users: true, elections: true }
        },
        elections: {
          select: {
            id: true,
            title: true,
            status: true,
            startDate: true,
            endDate: true,
            _count: { select: { votes: true, eligibility: true } }
          },
          orderBy: { createdAt: 'desc' },
          take: 10
        }
      }
    });

    if (!org) {
      return res.status(404).json({ error: 'Organization not found' });
    }

    // Get total votes across all elections in this org
    const totalVotes = await prisma.encryptedVote.count({
      where: {
        election: { organizationId: id }
      }
    });

    res.json({ organization: org, totalVotes });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch organization' });
  }
});

/** Validation schema for updating organization metadata */
const updateOrgSchema = z.object({
  name: z.string().min(2).optional(),
  domain: z.string().optional(),
  timezone: z.string().optional(),
  currency: z.string().optional(),
  settings: z.record(z.any()).optional(),
});

// PATCH /api/organizations/:id (SuperAdmin, OrgAdmin)
// Updates organization details, timezone, domain, or settings json.
router.patch('/:id', requireAuth, requireOrgAdminOrSuper, async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;
    if (!canAccessOrg(req, id)) {
      return res.status(403).json({ error: 'Forbidden: No access to this organization' });
    }
    const data = updateOrgSchema.parse(req.body);

    const org = await prisma.organization.update({
      where: { id },
      data
    });

    await AuditService.log('ORGANIZATION_UPDATED', 'ORGANIZATION', id, req.dbUser?.id, data);
    res.json({ organization: org });
  } catch (error: any) {
    res.status(400).json({ error: error.message || 'Failed to update organization' });
  }
});

// ---- MEMBER MANAGEMENT ----

// GET /api/organizations/:id/members (SuperAdmin, OrgAdmin)
// Lists all users enrolled in the specified organization and their roles.
router.get('/:id/members', requireAuth, requireOrgAdminOrSuper, async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;
    if (!canAccessOrg(req, id)) {
      return res.status(403).json({ error: 'Forbidden: No access to this organization' });
    }

    const members = await prisma.userRole.findMany({
      where: { organizationId: id },
      include: {
        user: {
          select: { id: true, email: true, displayName: true, isActive: true, createdAt: true }
        },
        role: {
          select: { id: true, name: true }
        }
      }
    });

    res.json({ members });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch members' });
  }
});

/** Validation schema for adding a member to an organization */
const addMemberSchema = z.object({
  email: z.string().email(),
  roleName: z.string() // e.g. ORG_ADMIN, VOTER, AUDITOR, OBSERVER
});

// POST /api/organizations/:id/members (SuperAdmin, OrgAdmin)
// Assigns a user to an organization with a specific role.
router.post('/:id/members', requireAuth, requireOrgAdminOrSuper, async (req: AuthenticatedRequest, res) => {
  try {
    const { id } = req.params;
    if (!canAccessOrg(req, id)) {
      return res.status(403).json({ error: 'Forbidden: No access to this organization' });
    }
    const { email, roleName } = addMemberSchema.parse(req.body);

    // Find or validate user
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(404).json({ error: 'User not found. They must register first.' });
    }

    // Find role
    const role = await prisma.role.findUnique({ where: { name: roleName } });
    if (!role) {
      return res.status(400).json({ error: `Role '${roleName}' does not exist` });
    }

    // Create the membership
    const membership = await prisma.userRole.create({
      data: {
        userId: user.id,
        roleId: role.id,
        organizationId: id,
      },
      include: {
        user: { select: { id: true, email: true, displayName: true } },
        role: { select: { id: true, name: true } }
      }
    });

    await AuditService.log('MEMBER_ADDED', 'ORGANIZATION', id, req.dbUser?.id, { email, roleName });
    res.json({ member: membership });
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(400).json({ error: 'User already has this role in this organization' });
    }
    res.status(400).json({ error: error.message || 'Failed to add member' });
  }
});

/** Validation schema for updating member role assignment */
const updateMemberSchema = z.object({
  roleName: z.string().optional(),
});

// PATCH /api/organizations/:id/members/:memberId (SuperAdmin, OrgAdmin)
// Updates an organization member's assigned role.
router.patch('/:id/members/:memberId', requireAuth, requireOrgAdminOrSuper, async (req: AuthenticatedRequest, res) => {
  try {
    const { id, memberId } = req.params;
    if (!canAccessOrg(req, id)) {
      return res.status(403).json({ error: 'Forbidden: No access to this organization' });
    }
    const { roleName } = updateMemberSchema.parse(req.body);

    if (roleName) {
      const role = await prisma.role.findUnique({ where: { name: roleName } });
      if (!role) {
        return res.status(400).json({ error: `Role '${roleName}' does not exist` });
      }

      await prisma.userRole.updateMany({
        where: { id: memberId, organizationId: id },
        data: { roleId: role.id }
      });
    }

    await AuditService.log('MEMBER_UPDATED', 'ORGANIZATION', id, req.dbUser?.id, { memberId, roleName });
    res.json({ success: true });
  } catch (error: any) {
    res.status(400).json({ error: error.message || 'Failed to update member' });
  }
});

// DELETE /api/organizations/:id/members/:memberId (SuperAdmin, OrgAdmin)
// Revokes a user's membership and associated role from an organization.
router.delete('/:id/members/:memberId', requireAuth, requireOrgAdminOrSuper, async (req: AuthenticatedRequest, res) => {
  try {
    const { id, memberId } = req.params;
    if (!canAccessOrg(req, id)) {
      return res.status(403).json({ error: 'Forbidden: No access to this organization' });
    }

    await prisma.userRole.deleteMany({
      where: { id: memberId, organizationId: id }
    });

    await AuditService.log('MEMBER_REMOVED', 'ORGANIZATION', id, req.dbUser?.id, { memberId });
    res.json({ success: true });
  } catch (error: any) {
    res.status(400).json({ error: error.message || 'Failed to remove member' });
  }
});

export default router;
