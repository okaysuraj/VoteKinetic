// Notification inboxes, broadcasts, and election reminders.
import type { User } from 'firebase/auth';
import { request } from './request';

export interface NotificationItem {
  id: string;
  title: string;
  content: string;
  type: string;
  isRead: boolean;
  createdAt: string;
}

export const notificationApi = {
  /** Get user notifications */
  list: (user: User) =>
    request<{ notifications: NotificationItem[]; unreadCount: number }>('/notifications', user),

  /** Get single notification */
  getById: (user: User, notificationId: string) =>
    request<{ notification: NotificationItem }>(`/notifications/${notificationId}`, user),

  /** Mark single notification as read */
  markRead: (user: User, notificationId: string) =>
    request(`/notifications/${notificationId}/read`, user, { method: 'PATCH' }),

  /** Mark all as read */
  markAllRead: (user: User) =>
    request('/notifications/read-all', user, { method: 'PATCH' }),
};

export const broadcastApi = {
  list: (user: User) =>
    request<{ broadcasts: any[] }>('/broadcasts', user),

  getById: (user: User, id: string) =>
    request<{ broadcast: any }>(`/broadcasts/${id}`, user),

  create: (user: User, data: any) =>
    request<{ success: boolean; broadcast: any; deliveredCount?: number }>('/broadcasts', user, { method: 'POST', body: JSON.stringify(data) }),
};

export const reminderApi = {
  list: (user: User, electionId?: string) =>
    request<{ reminders: any[] }>(`/reminders${electionId ? `?electionId=${electionId}` : ''}`, user),

  create: (user: User, data: any) =>
    request<{ success: boolean; reminder: any }>('/reminders', user, { method: 'POST', body: JSON.stringify(data) }),

  delete: (user: User, id: string) =>
    request<{ success: boolean; message: string }>(`/reminders/${id}`, user, { method: 'DELETE' }),
};
