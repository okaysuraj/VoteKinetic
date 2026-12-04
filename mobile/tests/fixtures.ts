import { generateKeyPairSync, privateDecrypt, constants } from 'node:crypto';
import type { Page } from '@playwright/test';

export const draft = {
  title: 'Community council election', description: 'Choose the people who will represent your community.', organizationId: 'preview-org', type: 'RANKED',
  startDate: new Date(Date.now() + 86400000).toISOString(), endDate: new Date(Date.now() + 172800000).toISOString(),
};

/** All accounts and API responses below are local test fixtures. No real votes are sent. */
export async function mockServices(page: Page, role = 'SUPER_ADMIN') {
  const now = Date.now();
  const keys = generateKeyPairSync('rsa', { modulusLength: 2048, publicKeyEncoding: { type: 'spki', format: 'pem' }, privateKeyEncoding: { type: 'pkcs8', format: 'pem' } });
  const base = { id: 'active', title: 'Student Council Election', description: 'Help shape the year ahead.', status: 'ACTIVE', type: 'SINGLE_CHOICE', startDate: new Date(now - 86400000).toISOString(), endDate: new Date(now + 86400000).toISOString(), publicKey: keys.publicKey,
    organization: { id: 'preview-org', name: 'Riverside University' }, candidates: [{ id: 'alex', name: 'Alex Morgan', bio: 'A more connected community.' }, { id: 'jordan', name: 'Jordan Lee', bio: 'More opportunities for every student.' }], _count: { votes: 62, eligibility: 100 }, createdAt: new Date(now - 86400000).toISOString() };
  const elections = [base, { ...base, id: 'ranked', title: 'Community Priorities', type: 'RANKED' }, { ...base, id: 'closed', status: 'CLOSED', title: 'Board Election Results', endDate: new Date(now - 1000).toISOString() }, { ...base, id: 'upcoming', title: 'Campus Sustainability Vote', status: 'DRAFT', startDate: new Date(now + 86400000).toISOString(), endDate: new Date(now + 172800000).toISOString() }];
  const org: any = { id: 'preview-org', name: 'Riverside University', domain: 'riverside.example', timezone: 'Asia/Kolkata', currency: 'INR', createdAt: new Date(now - 86400000).toISOString(), _count: { users: 12, elections: 4 }, elections };
  const members: any[] = [{ id: 'member', user: { displayName: 'Sam Rivera', email: 'sam@example.com' }, role: { name: 'VOTER' } }];
  const settings: any = { maintenanceMode: false, biometricEnforcement: true, ipWhitelisting: false, fraudDetection: true, defaultTimezone: 'UTC', auditLogRetention: '365 days', sessionTimeoutMinutes: 30, encryptionStrength: 'RSA-4096' };
  const flags: Record<string, boolean> = { offlineQueue: true, biometric: false };
  const broadcasts: any[] = [{ id: 'broadcast', title: 'Voting opens tomorrow', content: 'Take a moment to review your candidates.', createdAt: new Date(now).toISOString() }];
  const reminders: any[] = [{ id: 'reminder', title: 'Remember to vote', scheduledFor: new Date(now + 86400000).toISOString() }];
  const logs = [{ id: 'event', action: 'ELECTION_CREATED', entityType: 'Election', entityId: 'active', details: { electionId: 'active', title: base.title }, user: { email: 'sam@example.com' }, createdAt: new Date(now).toISOString() }];
  const state = { mutations: [] as { path: string; body: any }[], decrypted: [] as any[], failures: new Set<string>(), missingFixtures: [] as string[] };
  const token = () => Buffer.from('{"alg":"RS256","typ":"JWT"}').toString('base64url') + '.' + Buffer.from(JSON.stringify({ sub: 'preview-user', user_id: 'preview-user', aud: 'preview', iss: 'https://securetoken.google.com/preview', auth_time: Math.floor(now / 1000), iat: Math.floor(now / 1000), exp: Math.floor(now / 1000) + 86400, email: 'preview@example.com' })).toString('base64url') + '.preview';
  await page.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    const path = url.pathname;
    if (request.resourceType() === 'document' && ['localhost', '127.0.0.1'].includes(url.hostname)) return route.continue();
    const body = request.postData() ? (() => { try { return request.postDataJSON(); } catch { return {}; } })() : {};
    const reply = (value: unknown, status = 200) => route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(value) });
    if (/identitytoolkit|securetoken/.test(url.hostname)) {
      if (path.includes('signInWithPassword')) return reply({ kind: 'identitytoolkit#VerifyPasswordResponse', localId: 'preview-user', email: 'preview@example.com', displayName: 'Sam Rivera', idToken: token(), refreshToken: 'preview-refresh', expiresIn: '86400', registered: true });
      if (path.includes('lookup')) return reply({ users: [{ localId: 'preview-user', email: 'preview@example.com', displayName: 'Sam Rivera', emailVerified: true }] });
      return reply({ id_token: token(), refresh_token: 'preview-refresh', expires_in: '86400', user_id: 'preview-user' });
    }
    if (state.failures.has(path)) return reply({ error: 'Please try again when your connection is restored.' }, 503);
    if (path.includes('/api/') && request.method() !== 'GET') state.mutations.push({ path, body });
    if (path.endsWith('/users/sync')) return reply({ user: { id: 'preview-user', roles: [{ role: { name: role } }] } });
    if (path.endsWith('/elections') && request.method() === 'POST') {
      const created = { ...base, ...body, id: 'created', candidates: [], status: 'DRAFT' };
      elections.push(created);
      return reply({ election: created });
    }
    if (/\/elections(?:\/all|\/my)?$/.test(path)) return reply({ elections });
    const election = elections.find(item => path.endsWith('/elections/' + item.id));
    if (election) return reply({ election, isEligible: true, hasVoted: false });
    if (/\/elections\/[^/]+\/candidates(?:\/reorder)?$/.test(path)) return reply({ success: true });
    if (path.endsWith('/organizations') && request.method() === 'GET') return reply({ organizations: [org] });
    if (path.endsWith('/organizations/preview-org/members')) {
      if (request.method() === 'POST') members.push({ id: 'added', user: { displayName: 'New member', email: body.email }, role: { name: body.roleName } });
      return reply({ members });
    }
    if (path.endsWith('/organizations/preview-org')) { if (request.method() === 'PATCH') Object.assign(org, body); return reply({ organization: org, totalVotes: 62 }); }
    if (path.endsWith('/user/profile')) return reply({ user: { displayName: body.displayName || 'Sam Rivera', email: 'preview@example.com', createdAt: org.createdAt } });
    if (path.endsWith('/user/sessions')) return reply({ sessions: [{ id: 'device', device: 'iPhone', os: 'iOS', isCurrent: true, lastActive: new Date(now).toISOString() }] });
    if (path.endsWith('/user/activity')) return reply({ activity: logs });
    if (path.endsWith('/notifications')) return reply({ notifications: [{ id: 'notice', title: 'Voting opens tomorrow', content: 'Review your candidates before voting begins.', type: 'ballot', isRead: false, createdAt: new Date(now).toISOString() }], unreadCount: 1 });
    if (path.endsWith('/notifications/notice')) return reply({ notification: { id: 'notice', title: 'Voting opens tomorrow', content: 'Review your candidates before voting begins.', type: 'ballot', isRead: false, createdAt: new Date(now).toISOString() } });
    if (/\/notifications\/.*read/.test(path)) return reply({ success: true });
    const metrics = { totalOrganizations: 4, totalElections: 12, totalUsers: 1280, totalVoters: 1248, totalVotes: 847, activeElections: 3, systemHealth: 'HEALTHY' };
    if (path.endsWith('/admin/dashboard')) return reply({ metrics, recentAlerts: [] });
    if (path.endsWith('/admin/metrics')) return reply(metrics);
    if (path.endsWith('/admin/audit-logs')) return reply({ logs, total: 1 });
    if (path.endsWith('/admin/users')) return reply([{ id: 'voter', displayName: 'Sam Rivera', email: 'sam@example.com', isActive: true, createdAt: org.createdAt }]);
    if (path.endsWith('/admin/import-voters') || path.endsWith('/admin/add-voter')) return reply({ message: 'Voters added.' });
    if (path.includes('/admin/analytics/turnout/')) return reply({ title: base.title, totalVotes: 62, totalEligible: 100, turnoutPercentage: 62, status: 'ACTIVE' });
    if (path.endsWith('/admin/abuse-reports')) return reply({ reports: [{ id: 'report', reason: 'Repeated unsuccessful sign-ins', status: 'OPEN', createdAt: new Date(now).toISOString() }] });
    if (path.includes('/admin/abuse-reports/')) return reply({ success: true });
    if (path.endsWith('/platform-settings')) { if (request.method() === 'PATCH') Object.assign(settings, body); return reply({ settings }); }
    if (path.endsWith('/system/feature-flags')) { if (request.method() === 'PUT') flags[body.key] = body.enabled; return reply({ flags, flagDetails: Object.keys(flags).map(key => ({ key, enabled: flags[key], description: 'Configured platform feature' })) }); }
    if (path.endsWith('/system/health')) return reply({ dbConnection: 'CONNECTED', uptime: 7600, nodeVersion: 'v24', memoryUsage: { heapUsed: 40000000 } });
    if (path.endsWith('/broadcasts')) { if (request.method() === 'POST') broadcasts.push({ id: 'sent', ...body, createdAt: new Date(now).toISOString() }); return reply({ broadcasts }); }
    if (path.endsWith('/reminders')) { if (request.method() === 'POST') reminders.push({ id: 'scheduled', ...body }); return reply({ reminders }); }
    if (path.endsWith('/vote/token')) return reply({ token: 'preview-token', expiresAt: new Date(now + 3600000).toISOString() });
    if (path.endsWith('/vote/submit')) {
      const raw = privateDecrypt({ key: keys.privateKey, padding: constants.RSA_NO_PADDING }, Buffer.from(body.encryptedPayload, 'base64'));
      state.decrypted.push(JSON.parse(raw.subarray(raw.indexOf(0, 2) + 1).toString()));
      return reply({ success: true, receipt: 'preview-receipt-6a0e9bce932fb8a64d26' });
    }
    if (path.endsWith('/tally')) return reply({ totalVotes: 62, validVotes: 62, tally: { alex: 37, jordan: 25 } });
    if (/\/tally\/[^/]+\/export$/.test(path)) return reply({ success: true, export: { title: 'Board Election Results', generatedAt: new Date(now).toISOString(), data: { totalVotes: 62, validVotes: 62, candidates: [{ name: 'Alex Morgan', votes: 37, percentage: 59.7 }, { name: 'Jordan Lee', votes: 25, percentage: 40.3 }] } } });
    if (path.endsWith('/health')) return reply({ status: 'ok' });
    if (path.includes('/api/')) { state.missingFixtures.push(path); return reply({ error: 'Missing fixture: ' + path }, 404); }
    if (!['localhost', '127.0.0.1'].includes(url.hostname)) return route.abort();
    return route.continue();
  });
  return state;
}

export async function signIn(page: Page, heading = 'Platform overview') {
  await page.goto('/login', { waitUntil: 'domcontentloaded', timeout: 180000 });
  await page.getByLabel('Email address', { exact: true }).fill('preview@example.com');
  await page.getByLabel('Password', { exact: true }).fill('preview-password');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.getByRole('heading', { name: heading, exact: true }).waitFor({ timeout: 30000 });
}
