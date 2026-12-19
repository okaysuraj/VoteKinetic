// Register screens and select the initial dashboard from the signed-in role.
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth, type UserRole } from '../context/AuthContext';
import { LoginScreen } from '../screens/auth/LoginScreen';
import { VoterDashboardScreen } from '../screens/voter/VoterDashboardScreen';
import { ActivityIndicator, View, Text } from 'react-native';
import { COLORS } from '../theme';
import { useInterfacePreferences } from '../context/InterfacePreferences';
import { SplashScreen } from '../screens/auth/SplashScreen';
import { WelcomeScreen } from '../screens/auth/WelcomeScreen';
import { SignUpScreen } from '../screens/auth/SignUpScreen';
import { ForgotPasswordScreen } from '../screens/auth/ForgotPasswordScreen';
import { ResetPasswordScreen } from '../screens/auth/ResetPasswordScreen';
import { BiometricSetupScreen } from '../screens/settings/BiometricSetupScreen';
import { EmailVerificationScreen } from '../screens/auth/EmailVerificationScreen';
import { ElectionsListScreen } from '../screens/voter/ElectionsListScreen';
import { ElectionDetailsScreen } from '../screens/voter/ElectionDetailsScreen';
import { BallotScreen } from '../screens/voter/BallotScreen';
import { VoteReviewScreen } from '../screens/voter/VoteReviewScreen';
import { VoteReceiptScreen } from '../screens/voter/VoteReceiptScreen';
import { VoterProfileScreen } from '../screens/voter/VoterProfileScreen';
import { IdentityVerifiedScreen } from '../screens/voter/IdentityVerifiedScreen';
import { VerificationStatusScreen } from '../screens/voter/VerificationStatusScreen';
import { EligibilityStatusScreen } from '../screens/voter/EligibilityStatusScreen';
import { SecuritySessionManagementScreen } from '../screens/settings/SecuritySessionManagementScreen';
import { NotificationsInboxScreen } from '../screens/shared/NotificationsInboxScreen';
import { NotificationDetailsScreen } from '../screens/shared/NotificationDetailsScreen';
import { ReminderSchedulingScreen } from '../screens/admin/ReminderSchedulingScreen';
import { VoterActivityLogsScreen } from '../screens/voter/VoterActivityLogsScreen';
import { TurnoutAnalyticsScreen } from '../screens/admin/TurnoutAnalyticsScreen';
import { LiveTurnoutScreen } from '../screens/voter/LiveTurnoutScreen';
import { OrganizationOverviewScreen } from '../screens/admin/OrganizationOverviewScreen';
import { OrganizationSettingsScreen } from '../screens/admin/OrganizationSettingsScreen';
import { OrganizationMembersScreen } from '../screens/admin/OrganizationMembersScreen';
import { OrganizationSelectionScreen } from '../screens/admin/OrganizationSelectionScreen';
import { SuperAdminDashboardScreen } from '../screens/superadmin/SuperAdminDashboardScreen';
import { PlatformSettingsScreen } from '../screens/superadmin/PlatformSettingsScreen';
import { ElectionAdminDashboardScreen } from '../screens/admin/ElectionAdminDashboardScreen';
import { CreateElectionBasicInfoScreen } from '../screens/admin/CreateElectionBasicInfoScreen';
import { CreateElectionScheduleScreen } from '../screens/admin/CreateElectionScheduleScreen';
import { CreateElectionVotingTypeScreen } from '../screens/admin/CreateElectionVotingTypeScreen';
import { CreateElectionEligibilityRulesScreen } from '../screens/admin/CreateElectionEligibilityRulesScreen';
import { CreateElectionSecuritySettingsScreen } from '../screens/admin/CreateElectionSecuritySettingsScreen';
import { CreateElectionPreviewScreen } from '../screens/admin/CreateElectionPreviewScreen';
import { CandidateListScreen } from '../screens/admin/CandidateListScreen';
import { ObserverDashboardScreen } from '../screens/observer/ObserverDashboardScreen';
import { AuditLedgerScreen } from '../screens/observer/AuditLedgerScreen';
import { AccessDeniedScreen } from '../screens/shared/AccessDeniedScreen';
import { AccountDisabledScreen } from '../screens/shared/AccountDisabledScreen';
import { AlreadyVotedScreen } from '../screens/shared/AlreadyVotedScreen';
import { SystemMaintenanceScreen } from '../screens/shared/SystemMaintenanceScreen';
import { EditElectionScreen } from '../screens/admin/EditElectionScreen';
import { ElectionCountdownScreen } from '../screens/voter/ElectionCountdownScreen';
import { ElectionClosedScreen } from '../screens/voter/ElectionClosedScreen';
import { AdminActionLogsScreen } from '../screens/superadmin/AdminActionLogsScreen';
import { AuditLogsOverviewScreen } from '../screens/observer/AuditLogsOverviewScreen';
import { ElectionResultsOverviewScreen } from '../screens/voter/ElectionResultsOverviewScreen';
import { ElectionStatusHistoryScreen } from '../screens/voter/ElectionStatusHistoryScreen';
import { InstitutionalIntegritySystemScreen } from '../screens/superadmin/InstitutionalIntegritySystemScreen';
import { OrganizationDetailsSuperAdminScreen } from '../screens/superadmin/OrganizationDetailsSuperAdminScreen';
import { PlatformSystemHealthScreen } from '../screens/superadmin/PlatformSystemHealthScreen';
import { BiometricUnlockScreen } from '../screens/settings/BiometricUnlockScreen';
import { ProfileOverviewScreen } from '../screens/settings/ProfileOverviewScreen';
import { ResultExportScreen } from '../screens/voter/ResultExportScreen';
import { ResultVerificationInfoScreen } from '../screens/voter/ResultVerificationInfoScreen';
import { SyncStatusScreen } from '../screens/shared/SyncStatusScreen';
import { VoteLifecycleTraceAnonymousScreen } from '../screens/voter/VoteLifecycleTraceAnonymousScreen';
import { AddCandidateScreen } from '../screens/admin/AddCandidateScreen';
import { VoterRegistryScreen } from '../screens/admin/VoterRegistryScreen';
import { OrganizationListSuperAdminScreen } from '../screens/superadmin/OrganizationListSuperAdminScreen';
import { VoterImportScreen } from '../screens/admin/VoterImportScreen';
import { BroadcastScreen } from '../screens/admin/BroadcastScreen';
import { CandidateOrderingScreen } from '../screens/admin/CandidateOrderingScreen';
import { RankedChoiceBallotScreen } from '../screens/voter/RankedChoiceBallotScreen';
import { AccessibilityLanguageScreen } from '../screens/settings/AccessibilityLanguageScreen';
import { FeatureFlagsScreen } from '../screens/superadmin/FeatureFlagsScreen';
import { AbuseDetectionScreen } from '../screens/superadmin/AbuseDetectionScreen';
import { GlobalMetricsScreen } from '../screens/superadmin/GlobalMetricsScreen';
import type { RootStackParamList } from './types';
import { linking } from './linking';

const Stack = createNativeStackNavigator<RootStackParamList>();

// ROLE GUARD HELPERS
const ADMIN_ROLES: UserRole[] = ['SUPER_ADMIN', 'ORG_ADMIN', 'ELECTION_ADMIN'];
const SUPER_ADMIN_ROLES: UserRole[] = ['SUPER_ADMIN'];
const OBSERVER_ROLES: UserRole[] = ['OBSERVER', 'AUDITOR', 'SUPER_ADMIN'];

/**
 * Returns the appropriate initial screen based on the user's role.
 */
function getInitialScreen(role: UserRole): keyof RootStackParamList {
  switch (role) {
    case 'SUPER_ADMIN':
      return 'SuperAdminDashboard';
    case 'ORG_ADMIN':
    case 'ELECTION_ADMIN':
      return 'ElectionAdminDashboard';
    case 'OBSERVER':
    case 'AUDITOR':
      return 'ObserverDashboard';
    case 'VOTER':
    default:
      return 'VoterDashboard';
  }
}

export const AppNavigator = () => {
  const { user, loading, role } = useAuth();
  const { reduceMotion } = useInterfacePreferences();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: COLORS.canvas }}>
        <ActivityIndicator size="small" color={COLORS.civicBlue} />
        <Text style={{ color: COLORS.inkSecondary, marginTop: 12, fontSize: 15 }}>Loading your account…</Text>
      </View>
    );
  }

  const initialScreen = user ? getInitialScreen(role) : 'Welcome';
  const isAdmin = role && ADMIN_ROLES.includes(role);
  const isSuperAdmin = role && SUPER_ADMIN_ROLES.includes(role);
  const isObserver = role && OBSERVER_ROLES.includes(role);

  return (
    <NavigationContainer linking={linking} theme={{ ...DefaultTheme, colors: { ...DefaultTheme.colors, background: COLORS.canvas, primary: COLORS.civicBlue, card: COLORS.paper, text: COLORS.ink, border: COLORS.wireHairline } }}>
      <Stack.Navigator
        initialRouteName={initialScreen}
        screenOptions={{ headerShown: false, animation: reduceMotion ? 'fade' : 'default', gestureEnabled: true, contentStyle: { backgroundColor: COLORS.canvas } }}
      >
        <Stack.Screen name="EmailVerification" component={EmailVerificationScreen} />
        <Stack.Screen name="SystemMaintenance" component={SystemMaintenanceScreen} />
        {user ? (
          <>
            {/* Error / State screens */}
            <Stack.Screen name="AccessDenied" component={AccessDeniedScreen} />
            <Stack.Screen name="AccountDisabled" component={AccountDisabledScreen} />
            <Stack.Screen name="AlreadyVoted" component={AlreadyVotedScreen} />

            {/* Shared authenticated screens */}
            <Stack.Screen name="BiometricSetup" component={BiometricSetupScreen} />
            <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
            <Stack.Screen name="SecuritySessionManagement" component={SecuritySessionManagementScreen} />
            <Stack.Screen name="OrganizationSelection" component={OrganizationSelectionScreen} />
            <Stack.Screen name="OrganizationOverview" component={OrganizationOverviewScreen} />
            <Stack.Screen name="NotificationDetails" component={NotificationDetailsScreen} />

            {/* Voter screens */}
            <Stack.Screen name="VoterDashboard" component={VoterDashboardScreen} />
            <Stack.Screen name="ElectionsList" component={ElectionsListScreen} />
            <Stack.Screen name="ElectionDetails" component={ElectionDetailsScreen} />
            <Stack.Screen name="ElectionCountdown" component={ElectionCountdownScreen} />
            <Stack.Screen name="ElectionClosed" component={ElectionClosedScreen} />
            <Stack.Screen name="ElectionResultsOverview" component={ElectionResultsOverviewScreen} />
            <Stack.Screen name="ElectionStatusHistory" component={ElectionStatusHistoryScreen} />
            <Stack.Screen name="LiveTurnout" component={LiveTurnoutScreen} />
            <Stack.Screen name="BiometricUnlock" component={BiometricUnlockScreen} />
            <Stack.Screen name="NotificationsInbox" component={NotificationsInboxScreen} />
            <Stack.Screen name="ProfileOverview" component={ProfileOverviewScreen} />
            <Stack.Screen name="ResultExport" component={ResultExportScreen} />
            <Stack.Screen name="ResultVerificationInfo" component={ResultVerificationInfoScreen} />
            <Stack.Screen name="SyncStatus" component={SyncStatusScreen} />
            <Stack.Screen name="VoteLifecycleTraceAnonymous" component={VoteLifecycleTraceAnonymousScreen} />
            <Stack.Screen name="Ballot" component={BallotScreen} />
            <Stack.Screen name="RankedChoiceBallot" component={RankedChoiceBallotScreen} />
            <Stack.Screen name="VoteReview" component={VoteReviewScreen} />
            <Stack.Screen name="VoteReceipt" component={VoteReceiptScreen} />
            <Stack.Screen name="VoterProfile" component={VoterProfileScreen} />
            <Stack.Screen name="IdentityVerified" component={IdentityVerifiedScreen} />
            <Stack.Screen name="VerificationStatus" component={VerificationStatusScreen} />
            <Stack.Screen name="EligibilityStatus" component={EligibilityStatusScreen} />
            <Stack.Screen name="AccessibilityLanguage" component={AccessibilityLanguageScreen} />
            <Stack.Screen name="VoterActivityLogs" component={VoterActivityLogsScreen} />

            {/* Admin screens */}
            {isAdmin && (
              <>
                <Stack.Screen name="ElectionAdminDashboard" component={ElectionAdminDashboardScreen} />
                {/* Create Election Wizard */}
                <Stack.Screen name="CreateElectionBasicInfo" component={CreateElectionBasicInfoScreen} />
                <Stack.Screen name="CreateElectionSchedule" component={CreateElectionScheduleScreen} />
                <Stack.Screen name="CreateElectionVotingType" component={CreateElectionVotingTypeScreen} />
                <Stack.Screen name="CreateElectionEligibilityRules" component={CreateElectionEligibilityRulesScreen} />
                <Stack.Screen name="CreateElectionSecuritySettings" component={CreateElectionSecuritySettingsScreen} />
                <Stack.Screen name="CreateElectionPreview" component={CreateElectionPreviewScreen} />
                <Stack.Screen name="EditElection" component={EditElectionScreen} />
                <Stack.Screen name="CandidateList" component={CandidateListScreen} />
                <Stack.Screen name="AddCandidate" component={AddCandidateScreen} />
                <Stack.Screen name="CandidateOrdering" component={CandidateOrderingScreen} />
                <Stack.Screen name="VoterRegistry" component={VoterRegistryScreen} />
                <Stack.Screen name="VoterImport" component={VoterImportScreen} />
                <Stack.Screen name="Broadcast" component={BroadcastScreen} />
                <Stack.Screen name="OrganizationSettings" component={OrganizationSettingsScreen} />
                <Stack.Screen name="OrganizationMembers" component={OrganizationMembersScreen} />
                <Stack.Screen name="ReminderScheduling" component={ReminderSchedulingScreen} />
                <Stack.Screen name="TurnoutAnalytics" component={TurnoutAnalyticsScreen} />
              </>
            )}

            {/* Super Admin screens */}
            {isSuperAdmin && (
              <>
                <Stack.Screen name="SuperAdminDashboard" component={SuperAdminDashboardScreen} />
                <Stack.Screen name="PlatformSettings" component={PlatformSettingsScreen} />
                <Stack.Screen name="FeatureFlags" component={FeatureFlagsScreen} />
                <Stack.Screen name="AbuseDetection" component={AbuseDetectionScreen} />
                <Stack.Screen name="GlobalMetrics" component={GlobalMetricsScreen} />
                <Stack.Screen name="OrganizationListSuperAdmin" component={OrganizationListSuperAdminScreen} />
                <Stack.Screen name="AdminActionLogs" component={AdminActionLogsScreen} />
                <Stack.Screen name="InstitutionalIntegritySystem" component={InstitutionalIntegritySystemScreen} />
                <Stack.Screen name="OrganizationDetailsSuperAdmin" component={OrganizationDetailsSuperAdminScreen} />
                <Stack.Screen name="PlatformSystemHealth" component={PlatformSystemHealthScreen} />
              </>
            )}

            {/* Observer screens */}
            {isObserver && (
              <>
                <Stack.Screen name="ObserverDashboard" component={ObserverDashboardScreen} />
                <Stack.Screen name="AuditLedger" component={AuditLedgerScreen} />
                <Stack.Screen name="AuditLogsOverview" component={AuditLogsOverviewScreen} />
              </>
            )}

            {/* Route Aliases */}
            <Stack.Screen name="Home" component={isSuperAdmin ? SuperAdminDashboardScreen : isAdmin ? ElectionAdminDashboardScreen : role === 'OBSERVER' || role === 'AUDITOR' ? ObserverDashboardScreen : VoterDashboardScreen} />
            <Stack.Screen name="ObserverAuditView" component={AuditLedgerScreen} />
            <Stack.Screen name="ObserverElectionList" component={ElectionsListScreen} />
            <Stack.Screen name="ResultIntegrityVerification" component={ResultVerificationInfoScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="SignUp" component={SignUpScreen} />
            <Stack.Screen name="ForgotPassword" component={ForgotPasswordScreen} />
            <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
