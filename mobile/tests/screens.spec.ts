import { test, expect, type Page } from '@playwright/test';
import { mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { draft, mockServices, signIn } from './fixtures';

type ScreenCase = [name: string, heading: string, params?: Record<string, string>];
const organization = { organizationId: 'preview-org' };
const election = { electionId: 'active' };
const setup = { electionData: JSON.stringify(draft) };
const publicScreens: ScreenCase[] = [
  ['Welcome', 'Your voice. Your choice.'], ['Splash', 'Your voice. Your choice.'], ['Login', 'Welcome back.'],
  ['SignUp', 'Make it count.'], ['ForgotPassword', 'Forgot your password?'], ['ResetPassword', 'Choose a new password.'],
  ['EmailVerification', 'Let’s confirm your email.'],
];
const accountScreens: ScreenCase[] = [
  ['VoterDashboard', 'Hello, Sam.'], ['ElectionsList', 'Elections'], ['ElectionDetails', 'Student Council Election', election],
  ['Ballot', 'Make your choice.', election], ['RankedChoiceBallot', 'Rank your choices.', { electionId: 'ranked' }],
  ['VoteReview', 'Review your vote.'], ['VoteReceipt', 'Your vote is in.'], ['VoterProfile', 'Profile'],
  ['VoterActivityLogs', 'Your account activity'], ['VoteLifecycleTraceAnonymous', 'About your receipt', { receipt: 'preview-receipt' }],
  ['IdentityVerified', 'Your verified account'], ['VerificationStatus', 'Verification status'], ['EligibilityStatus', 'Can you take part?', election],
  ['ElectionCountdown', 'A decision worth waiting for.', { electionId: 'upcoming' }], ['ElectionClosed', 'This voting window has ended.', { electionId: 'closed' }],
  ['ElectionResultsOverview', 'Election results', { electionId: 'closed' }], ['ElectionStatusHistory', 'Election history', election],
  ['LiveTurnout', 'Every voice adds up.', election], ['ResultExport', 'Keep a copy of the results.', { electionId: 'closed' }], ['ResultVerificationInfo', 'About results & receipts', election],
  ['BiometricSetup', 'A familiar way to unlock.'], ['BiometricUnlock', 'Welcome back.'], ['ProfileOverview', 'Account details'],
  ['SecuritySessionManagement', 'Security'], ['AccessibilityLanguage', 'Make yourself at home.'],
  ['NotificationsInbox', 'Notifications'], ['NotificationDetails', 'Voting opens tomorrow', { notificationId: 'notice' }],
  ['SyncStatus', 'Offline ballots'], ['SystemMaintenance', 'A little maintenance.'], ['AccessDenied', 'This page needs permission.'],
  ['AccountDisabled', 'Your account is on hold.'], ['AlreadyVoted', 'You’ve already taken part.', election],
  ['ElectionAdminDashboard', 'Election workspace'], ['CreateElectionBasicInfo', 'A new decision.', organization],
  ['CreateElectionSchedule', 'Make time to vote.', setup], ['CreateElectionVotingType', 'How will people choose?', setup],
  ['CreateElectionEligibilityRules', 'Invite the right people.', setup], ['CreateElectionSecuritySettings', 'Protected by default.', setup],
  ['CreateElectionPreview', 'Ready for your next decision.', setup], ['EditElection', 'Election details', election],
  ['CandidateList', 'The people on your ballot.', election], ['AddCandidate', 'Meet the next candidate.', election], ['CandidateOrdering', 'A place for everyone.', election],
  ['VoterRegistry', 'Voter registry'], ['VoterImport', 'Make room for every voice.', election], ['Broadcast', 'Keep people in the loop.'],
  ['ReminderScheduling', 'A timely nudge.', election], ['TurnoutAnalytics', 'Participation, at a glance.', election],
  ['OrganizationSelection', 'Your organizations'], ['OrganizationOverview', 'Riverside University', organization],
  ['OrganizationSettings', 'Organization settings', organization], ['OrganizationMembers', 'The people in your workspace.', organization],
  ['SuperAdminDashboard', 'Platform overview'], ['PlatformSettings', 'Platform settings'], ['PlatformSystemHealth', 'System health'],
  ['FeatureFlags', 'Feature controls'], ['GlobalMetrics', 'Your platform, by the numbers.'], ['AbuseDetection', 'Incident review'],
  ['OrganizationListSuperAdmin', 'Organizations'], ['OrganizationDetailsSuperAdmin', 'Riverside University', organization],
  ['InstitutionalIntegritySystem', 'Election integrity'], ['AdminActionLogs', 'Administrative activity'],
  ['ObserverDashboard', 'Election oversight'], ['AuditLedger', 'Election ledger'], ['AuditLogsOverview', 'Audit logs'],
];
const pathFor = (name: string, params?: Record<string, string>) => '/' + name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase() + (params ? '?' + new URLSearchParams(params) : '');
const gallery = join(process.cwd(), 'test-results', 'screens');
mkdirSync(gallery, { recursive: true });

async function open(page: Page, name: string, params?: Record<string, string>) {
  if (name === 'VoteReview' || name === 'VoteReceipt') {
    await page.goto(pathFor('Ballot', election));
    await page.getByRole('radio', { name: 'Alex Morgan', exact: true }).click();
    await page.getByRole('button', { name: 'Review selection', exact: true }).click();
    if (name === 'VoteReceipt') await page.getByRole('button', { name: 'Confirm & cast vote', exact: true }).click();
  } else await page.goto(pathFor(name, params), { waitUntil: 'domcontentloaded', timeout: 180000 });
}

async function checkScreen(page: Page, [name, heading, params]: ScreenCase) {
  const errors: string[] = [];
  const capture = (error: Error) => errors.push(error.message);
  page.on('pageerror', capture);
  await open(page, name, params);
  await expect(page.getByRole('heading', { name: heading, exact: true }).filter({ visible: true }).first()).toBeVisible({ timeout: 60000 });
  await page.waitForLoadState('networkidle');
  await expect(page.getByText('Couldn’t load this page', { exact: true })).not.toBeVisible();
  await expect(page.getByText('Couldn’t load this list', { exact: true })).not.toBeVisible();
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    const overflowingControls = await page.evaluate(() => Array.from(document.querySelectorAll('input,textarea,[role="button"],[role="tab"]')).filter(element => {
      const box = element.getBoundingClientRect();
      return element.checkVisibility() && box.width > 0 && !element.closest('[aria-hidden="true"]') && (box.right > innerWidth + 2 || box.left < -2);
    }).map(element => element.getAttribute('aria-label') || element.textContent));
    expect(overflowingControls, name + ' controls overflow at ' + width).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), name + ' horizontal overflow at ' + width).toBe(false);
    if (width === 390) await page.screenshot({ path: join(gallery, name + '.png'), fullPage: true });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  page.off('pageerror', capture);
  expect(errors).toEqual([]);
}

test('coverage includes all 72 screen components', () => {
  const folders = readdirSync('src/screens', { withFileTypes: true }).filter(entry => entry.isDirectory());
  const components = folders.flatMap(folder => readdirSync(join('src/screens', folder.name)).filter(file => file.endsWith('Screen.tsx')).map(file => file.replace(/Screen\.tsx$/, '')));
  const cases = [...publicScreens, ...accountScreens].map(item => item[0]);
  expect(components).toHaveLength(72);
  expect([...cases].sort()).toEqual([...components].sort());
});

test.describe('Public screens', () => {
  let page: Page;
  test.beforeAll(async ({ browser }) => { page = await browser.newPage({ viewport: { width: 390, height: 844 } }); await mockServices(page); });
  test.afterAll(async () => { await page.close(); });
  for (const entry of publicScreens) test(entry[0], async () => { await checkScreen(page, entry); });
});

test.describe('Authenticated screens', () => {
  let page: Page;
  test.beforeAll(async ({ browser }) => {
    page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await mockServices(page);
    await signIn(page);
  });
  test.afterAll(async () => { await page.close(); });
  for (const entry of accountScreens) test(entry[0], async () => { await checkScreen(page, entry); });
});

test('critical form and voting interactions', async ({ page }) => {
  const mocks = await mockServices(page);
  await signIn(page);
  await page.goto(pathFor('CreateElectionSchedule', setup));
  await page.getByLabel('Opens', { exact: true }).fill('2026-02-30 09:00');
  await expect(page.getByText('Enter a valid date and time.', { exact: true })).toBeVisible();
  await page.getByLabel('Opens', { exact: true }).fill('2027-01-01 09:00');
  await page.getByLabel('Closes', { exact: true }).fill('2026-12-01 09:00');
  await expect(page.getByText('Closing time must be after opening time.', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue to voting method' })).toBeDisabled();
  await page.goto(pathFor('CandidateOrdering', election));
  await page.getByRole('button', { name: 'Move Jordan Lee up', exact: true }).click();
  await page.getByRole('button', { name: 'Save candidate order', exact: true }).click();
  await expect.poll(() => mocks.mutations.find(item => item.path.endsWith('/candidates/reorder'))?.body.orders?.[0]?.id).toBe('jordan');
  await page.goto(pathFor('RankedChoiceBallot', { electionId: 'ranked' }));
  await page.getByRole('button', { name: 'Move Jordan Lee up', exact: true }).click();
  await page.getByRole('button', { name: 'Review rankings', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Review your rankings.', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Confirm & cast vote', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Your vote is in.', exact: true })).toBeVisible();
  expect(mocks.decrypted).toContainEqual({ rankings: ['jordan', 'alex'] });
  await page.goto(pathFor('BiometricUnlock'));
  await page.getByRole('button', { name: 'Unlock', exact: true }).click();
  await expect(page.getByText('Biometric unlock isn’t available on this device. Sign in again with your account password.', { exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Welcome back.', exact: true })).toBeVisible();
  await page.goto(pathFor('PlatformSettings'));
  await page.getByRole('switch', { name: 'Maintenance mode', exact: true }).click();
  await page.getByRole('button', { name: 'Save settings', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Enable maintenance mode?', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Cancel', exact: true }).click();
  expect(mocks.mutations.filter(item => item.path.endsWith('/platform-settings'))).toHaveLength(0);
  await page.goto(pathFor('AuditLogsOverview'));
  await page.getByRole('button', { name: 'View Election created', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Event details', exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Done', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Event details', exact: true })).not.toBeVisible();
});

test('failed requests remain failures and accessibility updates live', async ({ page }) => {
  const mocks = await mockServices(page);
  await signIn(page);
  mocks.failures.add('/api/reminders');
  await page.goto(pathFor('ElectionCountdown', { electionId: 'upcoming' }));
  await page.getByRole('button', { name: 'Remind me when voting opens', exact: true }).click();
  await expect(page.getByText('Please try again when your connection is restored.', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Reminder scheduled', exact: true })).toHaveCount(0);
  await page.goto(pathFor('AccessibilityLanguage'));
  await page.emulateMedia({ reducedMotion: 'reduce', contrast: 'more' });
  await expect(page.getByText('On', { exact: true })).toHaveCount(2);
  mocks.failures.add('/api/organizations');
  await page.goto(pathFor('OrganizationSelection'));
  await expect(page.getByText('Couldn’t load this list', { exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Try again', exact: true })).toBeVisible();
  mocks.failures.delete('/api/organizations');
  await page.getByRole('button', { name: 'Try again', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Riverside University', exact: true })).toBeVisible();
});

test('all six setup steps preserve the selected organization and voting method', async ({ page }) => {
  const mocks = await mockServices(page);
  await signIn(page);
  await page.goto(pathFor('CreateElectionBasicInfo'));
  await page.getByLabel('Election name', { exact: true }).fill('Community council election');
  await page.getByRole('radio', { name: 'Riverside University', exact: true }).click();
  await page.getByRole('button', { name: 'Continue to schedule', exact: true }).click();
  await page.getByLabel('Opens', { exact: true }).fill('2027-01-01 09:00');
  await page.getByLabel('Closes', { exact: true }).fill('2027-01-02 17:00');
  await page.getByRole('button', { name: 'Continue to voting method', exact: true }).click();
  await page.getByRole('radio', { name: 'Ranked choice', exact: true }).click();
  await page.getByRole('button', { name: 'Continue to voter access', exact: true }).click();
  await page.getByRole('button', { name: 'Continue to security', exact: true }).click();
  await page.getByRole('button', { name: 'Review election', exact: true }).click();
  await page.getByRole('button', { name: 'Create election', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'The people on your ballot.', exact: true })).toBeVisible();
  expect(mocks.mutations.find(item => item.path.endsWith('/elections'))?.body).toMatchObject({ title: 'Community council election', type: 'RANKED', organizationId: 'preview-org' });
});

test('observer tabs open their registered audit screens', async ({ page }) => {
  await mockServices(page, 'OBSERVER');
  await signIn(page, 'Election oversight');
  await page.getByRole('tab', { name: 'Audit logs', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Audit logs', exact: true })).toBeVisible();
});
