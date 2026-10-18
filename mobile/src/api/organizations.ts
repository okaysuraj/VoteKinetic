// Organization details and member roles.
import type { User } from 'firebase/auth';
import { request } from './request';

export interface OrganizationSummary {
  id: string;
  name: string;
  type?: string;
  domain?: string;
  timezone: string;
  currency: string;
  logoUrl?: string;
  settings?: any;
  createdAt: string;
  _count?: { users: number; elections: number };
}

export const organizationApi = {
  /** List orgs the current user has access to */
  list: (user: User) =>
    request<{ organizations: OrganizationSummary[] }>('/organizations', user),

  /** Get single org with stats */
  getById: (user: User, orgId: string) =>
    request<{ organization: any; totalVotes: number }>(`/organizations/${orgId}`, user),

  /** Update org */
  update: (user: User, orgId: string, data: Partial<OrganizationSummary>) =>
    request(`/organizations/${orgId}`, user, { method: 'PATCH', body: JSON.stringify(data) }),

  /** Create org (super admin) */
  create: (user: User, data: { name: string; domain?: string; timezone?: string; currency?: string }) =>
    request('/organizations', user, { method: 'POST', body: JSON.stringify(data) }),

  // ---- MEMBERS ----

  /** List members of an org */
  listMembers: (user: User, orgId: string) =>
    request<{ members: any[] }>(`/organizations/${orgId}/members`, user),

  /** Add member */
  addMember: (user: User, orgId: string, data: { email: string; roleName: string }) =>
    request(`/organizations/${orgId}/members`, user, { method: 'POST', body: JSON.stringify(data) }),

  /** Update member role */
  updateMember: (user: User, orgId: string, memberId: string, data: { roleName: string }) =>
    request(`/organizations/${orgId}/members/${memberId}`, user, { method: 'PATCH', body: JSON.stringify(data) }),

  /** Remove member */
  removeMember: (user: User, orgId: string, memberId: string) =>
    request(`/organizations/${orgId}/members/${memberId}`, user, { method: 'DELETE' }),

};
