// Parameters accepted by each mobile screen.
import type { ElectionDetail } from '../api/elections';
export type RootStackParamList = {
  // Auth (unauthenticated)
  Splash: undefined;
  Welcome: undefined;
  Login: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
  ResetPassword: { email?: string; oobCode?: string };
  EmailVerification: { email?: string };

  SystemMaintenance: undefined;
  AccountDisabled: undefined;
  AccessDenied: undefined;
  EditElection: { electionId: string };
  ElectionCountdown: { electionId: string };
  ElectionClosed: { electionId: string };

  // Voter / User Flows
  VoterDashboard: undefined;
  ElectionsList: undefined;
  ElectionDetails: { electionId: string };
  BiometricUnlock: undefined;
  NotificationDetails: { notificationId: string };
  NotificationsInbox: undefined;
  ProfileOverview: undefined;
  ResultExport: { electionId: string };
  ResultVerificationInfo: { electionId: string };
  SecuritySessionManagement: undefined;
  SyncStatus: undefined;
  VoteLifecycleTraceAnonymous: { receipt: string };
  VoterActivityLogs: undefined;
  VoterProfile: undefined;
  Ballot: { electionId: string };
  RankedChoiceBallot: { electionId: string };
  VoteReview: {
    electionId: string;
    title: string;
    publicKey: string;
    candidateId?: string;
    candidate?: ElectionDetail['candidates'][number];
    candidates?: ElectionDetail['candidates'];
    electionType?: 'SINGLE_CHOICE' | 'MULTI_CHOICE';
  };
  VoteReceipt: { receiptHash: string; electionId?: string; title?: string; electionTitle?: string; candidate?: ElectionDetail['candidates'][number] };
  IdentityVerified: undefined;
  VerificationStatus: undefined;
  EligibilityStatus: { electionId?: string };
  AccessibilityLanguage: undefined;

  // Shared authenticated screens
  BiometricSetup: undefined;
  OrganizationSelection: undefined;
  OrganizationOverview: { organizationId: string };

  // Admin screens (ORG_ADMIN, ELECTION_ADMIN, SUPER_ADMIN)
  ElectionAdminDashboard: undefined;
  CreateElectionBasicInfo: { organizationId?: string };
  CreateElectionSchedule: { electionData: any };
  CreateElectionVotingType: { electionData: any };
  CreateElectionEligibilityRules: { electionData: any };
  CreateElectionSecuritySettings: { electionData: any };
  CreateElectionPreview: { electionData: any };
  CandidateList: { electionId: string };
  AddCandidate: { electionId: string; candidate?: ElectionDetail['candidates'][number] };
  CandidateOrdering: { electionId: string };
  VoterRegistry: undefined;
  VoterImport: { electionId?: string };
  Broadcast: undefined;
  OrganizationSettings: { organizationId: string };
  OrganizationMembers: { organizationId: string };
  ReminderScheduling: { electionId?: string };
  TurnoutAnalytics: { electionId?: string };
  LiveTurnout: { electionId?: string };

  // Super Admin screens
  SuperAdminDashboard: undefined;
  PlatformSettings: undefined;
  FeatureFlags: undefined;
  AbuseDetection: undefined;
  GlobalMetrics: undefined;
  OrganizationListSuperAdmin: undefined;
  AdminActionLogs: undefined;
  AuditLogsOverview: undefined;
  ElectionResultsOverview: { electionId: string };
  ElectionStatusHistory: { electionId: string };
  InstitutionalIntegritySystem: undefined;
  OrganizationDetailsSuperAdmin: { organizationId: string };
  PlatformSystemHealth: undefined;

  // Observer screens
  ObserverDashboard: undefined;
  AuditLedger: { electionId?: string };

  // Error / state screens
  AlreadyVoted: { electionId?: string };

  // Resilient route aliases
  Home: undefined;
  ObserverAuditView: { electionId?: string };
  ObserverElectionList: undefined;
  ResultIntegrityVerification: { electionId?: string };
};
