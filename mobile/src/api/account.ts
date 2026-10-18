// Account synchronization, profiles, activity, and sessions.
import type { User } from 'firebase/auth';
import { request } from './request';

export interface SyncedUser {
  id: string;
  firebaseUid: string;
  email: string;
  displayName?: string | null;
  roles: Array<{ role: { name: string } }>;
}

export const authApi = {
  syncUser: (user: User) => request<{ user: SyncedUser; message: string }>('/users/sync', user, { method: 'POST' }),
};

export const userApi = {
  getProfile: (user: User) =>
    request('/user/profile', user),

  getActivityLogs: (user: User) =>
    request<{ activity: any[] }>('/user/activity', user),

  getSessions: (user: User) =>
    request<{ sessions: any[] }>('/user/sessions', user),

  revokeSession: (user: User, sessionId: string) =>
    request<{ success: boolean; message: string }>(`/user/sessions/${sessionId}`, user, { method: 'DELETE' }),

  updateProfile: (user: User, data: { displayName?: string; preferences?: any }) =>
    request('/user/profile', user, { method: 'PUT', body: JSON.stringify(data) }),
};
