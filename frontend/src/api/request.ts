// Send JSON requests and expose failures as normal Error objects with an HTTP status.
import type { User } from 'firebase/auth';
import { API_URL } from '../config/api';

export class ApiError extends Error {
  readonly error: string;

  constructor(readonly status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.error = message;
  }
}

const REQUEST_TIMEOUT_MS = 20_000;

export async function request<T = any>(
  endpoint: string,
  user: User | null,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set('Content-Type', 'application/json');
  if (user && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${await user.getIdToken()}`);
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  let response: Response;
  try {
    response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
      signal: options.signal ?? controller.signal,
    });
  } catch (error: any) {
    if (error?.name === 'AbortError') {
      throw new ApiError(408, 'The request timed out. Check your connection and try again.');
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
  if (response.ok && response.status === 204) return undefined as T;

  let data: T & { error?: string; message?: string };
  try {
    data = await response.json();
  } catch {
    throw new ApiError(response.status, 'The server returned an invalid response.');
  }

  if (!response.ok) {
    throw new ApiError(response.status, data?.error || data?.message || `Request failed (${response.status})`);
  }

  return data;
}
