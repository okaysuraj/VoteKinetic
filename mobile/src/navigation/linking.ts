import type { LinkingOptions } from '@react-navigation/native';
import type { RootStackParamList } from './types';

function parseDraft(value: string) {
  try {
    const data = JSON.parse(value);
    if (!data || typeof data !== 'object' || Array.isArray(data)) return undefined;
    const result: Record<string, string> = {};
    for (const key of ['title', 'description', 'organizationId', 'startDate', 'endDate', 'type', 'eligibilityRule']) {
      if (typeof data[key] === 'string') result[key] = data[key];
    }
    return result;
  } catch { return undefined; }
}

/** Public routes follow the same authentication and role guards as the stack.
 * Ballot confirmation and receipts are reached through the voting journey.
 */
export const linking: LinkingOptions<RootStackParamList> = {
  prefixes: ['votekinetic://'],
  config: { screens: {
      EmailVerification: 'email-verification',
      SystemMaintenance: 'system-maintenance',
      AccessDenied: 'access-denied',
      AccountDisabled: 'account-disabled',
      AlreadyVoted: 'already-voted',
      BiometricSetup: 'biometric-setup',
      SecuritySessionManagement: 'security-session-management',
      OrganizationSelection: 'organization-selection',
      OrganizationOverview: 'organization-overview',
      NotificationDetails: 'notification-details',
      VoterDashboard: 'voter-dashboard',
      ElectionsList: 'elections-list',
      ElectionDetails: 'election-details',
      ElectionCountdown: 'election-countdown',
      ElectionClosed: 'election-closed',
      ElectionResultsOverview: 'election-results-overview',
      ElectionStatusHistory: 'election-status-history',
      LiveTurnout: 'live-turnout',
      BiometricUnlock: 'biometric-unlock',
      NotificationsInbox: 'notifications-inbox',
      ProfileOverview: 'profile-overview',
      ResultExport: 'result-export',
      ResultVerificationInfo: 'result-verification-info',
      SyncStatus: 'sync-status',
      VoteLifecycleTraceAnonymous: 'vote-lifecycle-trace-anonymous',
      Ballot: 'ballot',
      RankedChoiceBallot: 'ranked-choice-ballot',
      VoterProfile: 'voter-profile',
      IdentityVerified: 'identity-verified',
      VerificationStatus: 'verification-status',
      EligibilityStatus: 'eligibility-status',
      AccessibilityLanguage: 'accessibility-language',
      VoterActivityLogs: 'voter-activity-logs',
      ElectionAdminDashboard: 'election-admin-dashboard',
      CreateElectionBasicInfo: { path: 'create-election-basic-info', parse: { electionData: parseDraft }, stringify: { electionData: JSON.stringify } },
      CreateElectionSchedule: { path: 'create-election-schedule', parse: { electionData: parseDraft }, stringify: { electionData: JSON.stringify } },
      CreateElectionVotingType: { path: 'create-election-voting-type', parse: { electionData: parseDraft }, stringify: { electionData: JSON.stringify } },
      CreateElectionEligibilityRules: { path: 'create-election-eligibility-rules', parse: { electionData: parseDraft }, stringify: { electionData: JSON.stringify } },
      CreateElectionSecuritySettings: { path: 'create-election-security-settings', parse: { electionData: parseDraft }, stringify: { electionData: JSON.stringify } },
      CreateElectionPreview: { path: 'create-election-preview', parse: { electionData: parseDraft }, stringify: { electionData: JSON.stringify } },
      EditElection: 'edit-election',
      CandidateList: 'candidate-list',
      AddCandidate: 'add-candidate',
      CandidateOrdering: 'candidate-ordering',
      VoterRegistry: 'voter-registry',
      VoterImport: 'voter-import',
      Broadcast: 'broadcast',
      OrganizationSettings: 'organization-settings',
      OrganizationMembers: 'organization-members',
      ReminderScheduling: 'reminder-scheduling',
      TurnoutAnalytics: 'turnout-analytics',
      SuperAdminDashboard: 'super-admin-dashboard',
      PlatformSettings: 'platform-settings',
      FeatureFlags: 'feature-flags',
      AbuseDetection: 'abuse-detection',
      GlobalMetrics: 'global-metrics',
      OrganizationListSuperAdmin: 'organization-list-super-admin',
      AdminActionLogs: 'admin-action-logs',
      InstitutionalIntegritySystem: 'institutional-integrity-system',
      OrganizationDetailsSuperAdmin: 'organization-details-super-admin',
      PlatformSystemHealth: 'platform-system-health',
      ObserverDashboard: 'observer-dashboard',
      AuditLedger: 'audit-ledger',
      AuditLogsOverview: 'audit-logs-overview',
      Home: 'home',
      ObserverAuditView: 'observer-audit-view',
      ObserverElectionList: 'observer-election-list',
      ResultIntegrityVerification: 'result-integrity-verification',
      Splash: 'splash',
      Welcome: 'welcome',
      Login: 'login',
      SignUp: 'sign-up',
      ForgotPassword: 'forgot-password',
      ResetPassword: 'reset-password',
  } },
};
