// Election setup, candidate management, ballot submission, and results.
import type { User } from 'firebase/auth';
import { request } from './request';

export interface ElectionSummary {
  id: string;
  title: string;
  description?: string;
  startDate: string;
  endDate: string;
  status: string;
  type: string;
  publicKey: string;
}

export interface ElectionDetail extends ElectionSummary {
  organization: { id: string; name: string };
  candidates: Array<{ id: string; name: string; bio?: string; imageUrl?: string }>;
  _count: { votes: number; eligibility: number };
}

export const electionApi = {
  /** List active elections for voters */
  listActive: (user: User) =>
    request<{ elections: ElectionSummary[] }>('/elections', user),

  /** List my eligible elections */
  listMyElections: (user: User) =>
    request<{ elections: ElectionSummary[] }>('/elections/my', user),

  /** List ALL elections (admin) */
  listAll: (user: User) =>
    request<{ elections: any[] }>('/elections/all', user),

  /** Get single election with candidates */
  getById: (user: User, electionId: string) =>
    request<{ election: ElectionDetail; isEligible: boolean; hasVoted: boolean }>(
      `/elections/${electionId}`, user
    ),

  /** Create election (admin) */
  create: (user: User, data: any) =>
    request('/elections', user, { method: 'POST', body: JSON.stringify(data) }),

  /** Clone/duplicate election (admin) */
  clone: (user: User, electionId: string) =>
    request(`/elections/${electionId}/clone`, user, { method: 'POST' }),

  /** Update election (admin) */
  update: (user: User, electionId: string, data: any) =>
    request(`/elections/${electionId}`, user, { method: 'PATCH', body: JSON.stringify(data) }),

  /** Delete election (admin) */
  delete: (user: User, electionId: string) =>
    request(`/elections/${electionId}`, user, { method: 'DELETE' }),

  /** Add Candidate (admin) */
  addCandidate: (user: User, electionId: string, data: { name: string; bio: string; imageUrl?: string }) =>
    request(`/elections/${electionId}/candidates`, user, { method: 'POST', body: JSON.stringify(data) }),

  /** Update Candidate (admin) */
  updateCandidate: (user: User, electionId: string, candidateId: string, data: { name?: string; bio?: string; imageUrl?: string }) =>
    request(`/elections/${electionId}/candidates/${candidateId}`, user, { method: 'PATCH', body: JSON.stringify(data) }),

  /** Delete Candidate (admin) */
  deleteCandidate: (user: User, electionId: string, candidateId: string) =>
    request(`/elections/${electionId}/candidates/${candidateId}`, user, { method: 'DELETE' }),

  /** Reorder Candidates (admin) */
  reorderCandidates: (user: User, electionId: string, orders: Array<{ id: string; order: number }>) =>
    request(`/elections/${electionId}/candidates/reorder`, user, { method: 'POST', body: JSON.stringify({ orders }) }),

  /** Update election status (admin) */
  updateStatus: (user: User, electionId: string, status: string) =>
    request(`/elections/${electionId}/status`, user, { method: 'PATCH', body: JSON.stringify({ status }) }),
};

export const tallyApi = {
  /** Compute official tally (admin, closed election only) */
  computeTally: (user: User, electionId: string) =>
    request<{ electionId: string; totalVotes: number; validVotes: number; tally: Record<string, number> }>('/tally', user, {
      method: 'POST',
      body: JSON.stringify({ electionId })
    }),

  /** Export official results (admin, closed election only) */
  exportResults: (user: User, electionId: string) =>
    request<{ success: boolean; export: any; message: string }>(`/tally/${electionId}/export`, user),

  /** Public official results for any authenticated user once election is CLOSED or ARCHIVED */
  getPublicResults: (user: User, electionId: string) =>
    request<{
      electionId: string;
      title: string;
      type: string;
      status: string;
      totalVotes: number;
      validVotes: number;
      invalidVotes: number;
      candidates: Array<{ id: string; name: string; bio?: string | null; votes: number; percentage: number }>;
      winnerId?: string | null;
      rankedRounds?: any;
      tally: Record<string, number>;
    }>(`/tally/${electionId}/public`, user),
};

export const voteApi = {
  /** Request a one-time voting token */
  requestToken: (user: User, electionId: string) =>
    request<{ token: string; expiresAt: string }>(
      '/vote/token', user, { method: 'POST', body: JSON.stringify({ electionId }) }
    ),

  /** Submit encrypted vote */
  submit: (electionId: string, token: string, encryptedPayload: string) =>
    request<{ success: boolean; receipt: string }>(
      '/vote/submit', null, {
        method: 'POST',
        body: JSON.stringify({ electionId, token, encryptedPayload })
      }
    ),

  /** Anonymous SHA-256 receipt lookup */
  verifyReceipt: (receiptHash: string) =>
    request<{
      found: boolean;
      receiptHash: string;
      electionId?: string;
      electionTitle?: string;
      electionStatus?: string;
      submittedAt?: string;
      integrityVerified?: boolean;
      message?: string;
    }>(`/vote/verify/${encodeURIComponent(receiptHash.trim())}`, null),
};
