// Administration, audit queries, platform settings, and system health.
import type { User } from 'firebase/auth';
import { request } from './request';

export interface AdminMetrics {
  totalUsers: number;
  totalElections: number;
  totalVoters: number;
  totalVotes: number;
  totalOrganizations: number;
  systemHealth: string;
  activeElections?: number;
  activeOrganizations?: number;
  activeNodes?: number;
  globalTurnout?: number;
}

export const adminApi = {
  /** Get super admin metrics */
  getMetrics: (user: User) =>
    request<AdminMetrics>('/admin/metrics', user),

  /** Get full super admin dashboard */
  getDashboard: (user: User) =>
    request<{ metrics: AdminMetrics; recentAlerts: any[] }>('/admin/dashboard', user),

  /** Get audit logs */
  getAuditLogs: (user: User, params?: { entityType?: string; limit?: number; offset?: number; userId?: string }) => {
    const searchParams = new URLSearchParams();
    if (params?.entityType) searchParams.set('entityType', params.entityType);
    if (params?.limit) searchParams.set('limit', params.limit.toString());
    if (params?.offset) searchParams.set('offset', params.offset.toString());
    if (params?.userId) searchParams.set('userId', params.userId);
    const qs = searchParams.toString();
    return request<{ logs: any[]; total: number }>(`/admin/audit-logs${qs ? '?' + qs : ''}`, user);
  },

  /** Get turnout analytics for an election */
  getTurnoutAnalytics: (user: User, electionId: string) =>
    request<{
      electionId: string;
      title: string;
      totalEligible: number;
      totalVotes: number;
      turnoutPercentage: number;
      status: string;
      timeSeries?: { time: string; count: number }[];
    }>(`/admin/analytics/turnout/${electionId}`, user),

  /** Pause election */
  pauseElection: (user: User, electionId: string) =>
    request('/admin/pause', user, { method: 'POST', body: JSON.stringify({ electionId }) }),

  /** Get abuse reports */
  getAbuseReports: (user: User) =>
    request<{ reports: any[] }>('/admin/abuse-reports', user),

  /** Resolve abuse report */
  resolveAbuseReport: (user: User, reportId: string, resolution: string) =>
    request(`/admin/abuse-reports/${reportId}`, user, { method: 'PATCH', body: JSON.stringify({ status: 'RESOLVED', resolution }) }),

  /** Import Voters from CSV */
  importVoters: (user: User, electionId: string, csvData: string) =>
    request(`/admin/import-voters`, user, { method: 'POST', body: JSON.stringify({ electionId, csvData }) }),

  /** Add single voter */
  addVoter: (user: User, electionId: string, email: string) =>
    request<{ message: string }>('/admin/add-voter', user, {
      method: 'POST',
      body: JSON.stringify({ electionId, email }),
    }),

  /** Block/deactivate a voter */
  blockVoter: (user: User, userId: string, reason: string) =>
    request<{ message: string }>(`/admin/users/${userId}/block`, user, {
      method: 'POST',
      body: JSON.stringify({ reason })
    }),

  /** Unblock/reactivate a voter */
  unblockVoter: (user: User, userId: string) =>
    request<{ message: string }>(`/admin/users/${userId}/unblock`, user, {
      method: 'POST',
    }),

  /** Add user (super admin) */
  addUser: (user: User, data: { email: string; password: string; role: string; displayName?: string; metadata?: any }) =>
    request('/admin/users', user, { method: 'POST', body: JSON.stringify(data) }),

  /** Get registered users roster */
  getUsers: (user: User) =>
    request<any[]>('/admin/users', user),
};

export interface PlatformSettingsData {
  id: string;
  maintenanceMode: boolean;
  defaultTimezone: string;
  auditLogRetention: string;
  sessionTimeoutMinutes: number;
  encryptionStrength: string;
  biometricEnforcement: boolean;
  ipWhitelisting: boolean;
  fraudDetection: boolean;
}

export const platformSettingsApi = {
  /** Get global platform settings */
  get: (user: User) =>
    request<{ settings: PlatformSettingsData }>('/platform-settings', user),

  /** Update platform settings */
  update: (user: User, data: Partial<PlatformSettingsData>) =>
    request<{ settings: PlatformSettingsData }>('/platform-settings', user, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),
};

export const systemApi = {
  getFeatureFlags: (user: User) =>
    request<{ flags: Record<string, boolean>; flagDetails: any[] }>('/system/feature-flags', user),

  updateFeatureFlag: (user: User, data: { key: string; enabled: boolean; description?: string }) =>
    request<{ success: boolean; flag: any }>('/system/feature-flags', user, { method: 'PUT', body: JSON.stringify(data) }),

  getBilling: (user: User) =>
    request<{
      plan: string;
      currentCycle: {
        activeVoters: number;
        totalVotes: number;
        totalElections: number;
        activeElections: number;
        totalOrganizations: number;
        apiRequests: number;
        amountDue: number;
        currency: string;
      };
      organizations: Array<{ id: string; name: string; currency: string; members: number; elections: number }>;
    }>('/system/billing', user),

  verifyIntegrity: (user: User) =>
    request<{
      success: boolean;
      checkedVotes: number;
      verifiedVotes: number;
      mismatchedVotes: number;
      mismatchedIds: string[];
      integrityRate: number;
      verifiedAt: string;
      message: string;
    }>('/system/blockchain/sync', user, { method: 'POST' }),

  getHealth: (user: User) =>
    request<{ uptime: number; dbConnection: string; dbLatencyMs?: number | null; nodeVersion: string; memoryUsage: any; timestamp?: string }>('/system/health', user),
};
