# Mobile screen coverage

All **72 screen components** have completed the Apple design overhaul. The automated inventory check matches this list to the screen sources. All 72 renderings passed layout checks at **320, 390, and 768 pixels**, with screenshots at 390 pixels. The splash component is an immediate route bridge to Welcome.

The full suite passed **79 checks**. The browser tests use mocked authentication and API responses; they do not submit real votes or establish live backend compatibility. iOS, Android, and web exports and both application and test TypeScript checks also passed. Native materials, device gestures, biometric prompts, and system text scaling still need device validation.

## Admin (20)

| Screen | Visible title or destination | Layout checks |
| --- | --- | --- |
| [AddCandidate](../mobile/src/screens/admin/AddCandidateScreen.tsx) | Meet the next candidate. | 320 / 390 / 768 passed |
| [Broadcast](../mobile/src/screens/admin/BroadcastScreen.tsx) | Keep people in the loop. | 320 / 390 / 768 passed |
| [CandidateList](../mobile/src/screens/admin/CandidateListScreen.tsx) | The people on your ballot. | 320 / 390 / 768 passed |
| [CandidateOrdering](../mobile/src/screens/admin/CandidateOrderingScreen.tsx) | A place for everyone. | 320 / 390 / 768 passed |
| [CreateElectionBasicInfo](../mobile/src/screens/admin/CreateElectionBasicInfoScreen.tsx) | A new decision. | 320 / 390 / 768 passed |
| [CreateElectionEligibilityRules](../mobile/src/screens/admin/CreateElectionEligibilityRulesScreen.tsx) | Invite the right people. | 320 / 390 / 768 passed |
| [CreateElectionPreview](../mobile/src/screens/admin/CreateElectionPreviewScreen.tsx) | Ready for your next decision. | 320 / 390 / 768 passed |
| [CreateElectionSchedule](../mobile/src/screens/admin/CreateElectionScheduleScreen.tsx) | Make time to vote. | 320 / 390 / 768 passed |
| [CreateElectionSecuritySettings](../mobile/src/screens/admin/CreateElectionSecuritySettingsScreen.tsx) | Protected by default. | 320 / 390 / 768 passed |
| [CreateElectionVotingType](../mobile/src/screens/admin/CreateElectionVotingTypeScreen.tsx) | How will people choose? | 320 / 390 / 768 passed |
| [EditElection](../mobile/src/screens/admin/EditElectionScreen.tsx) | Election details | 320 / 390 / 768 passed |
| [ElectionAdminDashboard](../mobile/src/screens/admin/ElectionAdminDashboardScreen.tsx) | Election workspace | 320 / 390 / 768 passed |
| [OrganizationMembers](../mobile/src/screens/admin/OrganizationMembersScreen.tsx) | The people in your workspace. | 320 / 390 / 768 passed |
| [OrganizationOverview](../mobile/src/screens/admin/OrganizationOverviewScreen.tsx) | Riverside University | 320 / 390 / 768 passed |
| [OrganizationSelection](../mobile/src/screens/admin/OrganizationSelectionScreen.tsx) | Your organizations | 320 / 390 / 768 passed |
| [OrganizationSettings](../mobile/src/screens/admin/OrganizationSettingsScreen.tsx) | Organization settings | 320 / 390 / 768 passed |
| [ReminderScheduling](../mobile/src/screens/admin/ReminderSchedulingScreen.tsx) | A timely nudge. | 320 / 390 / 768 passed |
| [TurnoutAnalytics](../mobile/src/screens/admin/TurnoutAnalyticsScreen.tsx) | Participation, at a glance. | 320 / 390 / 768 passed |
| [VoterImport](../mobile/src/screens/admin/VoterImportScreen.tsx) | Make room for every voice. | 320 / 390 / 768 passed |
| [VoterRegistry](../mobile/src/screens/admin/VoterRegistryScreen.tsx) | Voter registry | 320 / 390 / 768 passed |

## Auth (7)

| Screen | Visible title or destination | Layout checks |
| --- | --- | --- |
| [EmailVerification](../mobile/src/screens/auth/EmailVerificationScreen.tsx) | Let’s confirm your email. | 320 / 390 / 768 passed |
| [ForgotPassword](../mobile/src/screens/auth/ForgotPasswordScreen.tsx) | Forgot your password? | 320 / 390 / 768 passed |
| [Login](../mobile/src/screens/auth/LoginScreen.tsx) | Welcome back. | 320 / 390 / 768 passed |
| [ResetPassword](../mobile/src/screens/auth/ResetPasswordScreen.tsx) | Choose a new password. | 320 / 390 / 768 passed |
| [SignUp](../mobile/src/screens/auth/SignUpScreen.tsx) | Make it count. | 320 / 390 / 768 passed |
| [Splash](../mobile/src/screens/auth/SplashScreen.tsx) | Your voice. Your choice. | 320 / 390 / 768 passed |
| [Welcome](../mobile/src/screens/auth/WelcomeScreen.tsx) | Your voice. Your choice. | 320 / 390 / 768 passed |

## Observer (3)

| Screen | Visible title or destination | Layout checks |
| --- | --- | --- |
| [AuditLedger](../mobile/src/screens/observer/AuditLedgerScreen.tsx) | Election ledger | 320 / 390 / 768 passed |
| [AuditLogsOverview](../mobile/src/screens/observer/AuditLogsOverviewScreen.tsx) | Audit logs | 320 / 390 / 768 passed |
| [ObserverDashboard](../mobile/src/screens/observer/ObserverDashboardScreen.tsx) | Election oversight | 320 / 390 / 768 passed |

## Settings (5)

| Screen | Visible title or destination | Layout checks |
| --- | --- | --- |
| [AccessibilityLanguage](../mobile/src/screens/settings/AccessibilityLanguageScreen.tsx) | Make yourself at home. | 320 / 390 / 768 passed |
| [BiometricSetup](../mobile/src/screens/settings/BiometricSetupScreen.tsx) | A familiar way to unlock. | 320 / 390 / 768 passed |
| [BiometricUnlock](../mobile/src/screens/settings/BiometricUnlockScreen.tsx) | Welcome back. | 320 / 390 / 768 passed |
| [ProfileOverview](../mobile/src/screens/settings/ProfileOverviewScreen.tsx) | Account details | 320 / 390 / 768 passed |
| [SecuritySessionManagement](../mobile/src/screens/settings/SecuritySessionManagementScreen.tsx) | Security | 320 / 390 / 768 passed |

## Shared (7)

| Screen | Visible title or destination | Layout checks |
| --- | --- | --- |
| [AccessDenied](../mobile/src/screens/shared/AccessDeniedScreen.tsx) | This page needs permission. | 320 / 390 / 768 passed |
| [AccountDisabled](../mobile/src/screens/shared/AccountDisabledScreen.tsx) | Your account is on hold. | 320 / 390 / 768 passed |
| [AlreadyVoted](../mobile/src/screens/shared/AlreadyVotedScreen.tsx) | You’ve already taken part. | 320 / 390 / 768 passed |
| [NotificationDetails](../mobile/src/screens/shared/NotificationDetailsScreen.tsx) | Voting opens tomorrow | 320 / 390 / 768 passed |
| [NotificationsInbox](../mobile/src/screens/shared/NotificationsInboxScreen.tsx) | Notifications | 320 / 390 / 768 passed |
| [SyncStatus](../mobile/src/screens/shared/SyncStatusScreen.tsx) | Offline ballots | 320 / 390 / 768 passed |
| [SystemMaintenance](../mobile/src/screens/shared/SystemMaintenanceScreen.tsx) | A little maintenance. | 320 / 390 / 768 passed |

## Superadmin (10)

| Screen | Visible title or destination | Layout checks |
| --- | --- | --- |
| [AbuseDetection](../mobile/src/screens/superadmin/AbuseDetectionScreen.tsx) | Incident review | 320 / 390 / 768 passed |
| [AdminActionLogs](../mobile/src/screens/superadmin/AdminActionLogsScreen.tsx) | Administrative activity | 320 / 390 / 768 passed |
| [FeatureFlags](../mobile/src/screens/superadmin/FeatureFlagsScreen.tsx) | Feature controls | 320 / 390 / 768 passed |
| [GlobalMetrics](../mobile/src/screens/superadmin/GlobalMetricsScreen.tsx) | Your platform, by the numbers. | 320 / 390 / 768 passed |
| [InstitutionalIntegritySystem](../mobile/src/screens/superadmin/InstitutionalIntegritySystemScreen.tsx) | Election integrity | 320 / 390 / 768 passed |
| [OrganizationDetailsSuperAdmin](../mobile/src/screens/superadmin/OrganizationDetailsSuperAdminScreen.tsx) | Riverside University | 320 / 390 / 768 passed |
| [OrganizationListSuperAdmin](../mobile/src/screens/superadmin/OrganizationListSuperAdminScreen.tsx) | Organizations | 320 / 390 / 768 passed |
| [PlatformSettings](../mobile/src/screens/superadmin/PlatformSettingsScreen.tsx) | Platform settings | 320 / 390 / 768 passed |
| [PlatformSystemHealth](../mobile/src/screens/superadmin/PlatformSystemHealthScreen.tsx) | System health | 320 / 390 / 768 passed |
| [SuperAdminDashboard](../mobile/src/screens/superadmin/SuperAdminDashboardScreen.tsx) | Platform overview | 320 / 390 / 768 passed |

## Voter (20)

| Screen | Visible title or destination | Layout checks |
| --- | --- | --- |
| [Ballot](../mobile/src/screens/voter/BallotScreen.tsx) | Make your choice. | 320 / 390 / 768 passed |
| [ElectionClosed](../mobile/src/screens/voter/ElectionClosedScreen.tsx) | This voting window has ended. | 320 / 390 / 768 passed |
| [ElectionCountdown](../mobile/src/screens/voter/ElectionCountdownScreen.tsx) | A decision worth waiting for. | 320 / 390 / 768 passed |
| [ElectionDetails](../mobile/src/screens/voter/ElectionDetailsScreen.tsx) | Student Council Election | 320 / 390 / 768 passed |
| [ElectionResultsOverview](../mobile/src/screens/voter/ElectionResultsOverviewScreen.tsx) | Election results | 320 / 390 / 768 passed |
| [ElectionStatusHistory](../mobile/src/screens/voter/ElectionStatusHistoryScreen.tsx) | Election history | 320 / 390 / 768 passed |
| [ElectionsList](../mobile/src/screens/voter/ElectionsListScreen.tsx) | Elections | 320 / 390 / 768 passed |
| [EligibilityStatus](../mobile/src/screens/voter/EligibilityStatusScreen.tsx) | Can you take part? | 320 / 390 / 768 passed |
| [IdentityVerified](../mobile/src/screens/voter/IdentityVerifiedScreen.tsx) | Your verified account | 320 / 390 / 768 passed |
| [LiveTurnout](../mobile/src/screens/voter/LiveTurnoutScreen.tsx) | Every voice adds up. | 320 / 390 / 768 passed |
| [RankedChoiceBallot](../mobile/src/screens/voter/RankedChoiceBallotScreen.tsx) | Rank your choices. | 320 / 390 / 768 passed |
| [ResultExport](../mobile/src/screens/voter/ResultExportScreen.tsx) | Keep a copy of the results. | 320 / 390 / 768 passed |
| [ResultVerificationInfo](../mobile/src/screens/voter/ResultVerificationInfoScreen.tsx) | About results & receipts | 320 / 390 / 768 passed |
| [VerificationStatus](../mobile/src/screens/voter/VerificationStatusScreen.tsx) | Verification status | 320 / 390 / 768 passed |
| [VoteLifecycleTraceAnonymous](../mobile/src/screens/voter/VoteLifecycleTraceAnonymousScreen.tsx) | About your receipt | 320 / 390 / 768 passed |
| [VoteReceipt](../mobile/src/screens/voter/VoteReceiptScreen.tsx) | Your vote is in. | 320 / 390 / 768 passed |
| [VoteReview](../mobile/src/screens/voter/VoteReviewScreen.tsx) | Review your vote. | 320 / 390 / 768 passed |
| [VoterActivityLogs](../mobile/src/screens/voter/VoterActivityLogsScreen.tsx) | Your account activity | 320 / 390 / 768 passed |
| [VoterDashboard](../mobile/src/screens/voter/VoterDashboardScreen.tsx) | Hello, Sam. | 320 / 390 / 768 passed |
| [VoterProfile](../mobile/src/screens/voter/VoterProfileScreen.tsx) | Profile | 320 / 390 / 768 passed |

