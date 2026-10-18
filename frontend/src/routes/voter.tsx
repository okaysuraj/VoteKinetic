// voter routes and their access rules.
import { lazy } from 'react';
import { Route } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
const VoterDashboard = lazy(() => import('../pages/VoterDashboard').then(module => ({ default: module.VoterDashboard })));
const ElectionsList = lazy(() => import('../pages/ElectionsList').then(module => ({ default: module.ElectionsList })));
const ElectionDetails = lazy(() => import('../pages/ElectionDetails').then(module => ({ default: module.ElectionDetails })));
const ElectionRulesInstructions = lazy(() => import('../pages/voter/ElectionRulesInstructions').then(module => ({ default: module.ElectionRulesInstructions })));
const EligibilityStatus = lazy(() => import('../pages/voter/EligibilityStatus').then(module => ({ default: module.EligibilityStatus })));
const IdentityVerified = lazy(() => import('../pages/voter/IdentityVerified').then(module => ({ default: module.IdentityVerified })));
const Ballot = lazy(() => import('../pages/Ballot').then(module => ({ default: module.Ballot })));
const VoteReview = lazy(() => import('../pages/VoteReview').then(module => ({ default: module.VoteReview })));
const VoteReceipt = lazy(() => import('../pages/VoteReceipt').then(module => ({ default: module.VoteReceipt })));
const VoterProfile = lazy(() => import('../pages/voter/VoterProfile').then(module => ({ default: module.VoterProfile })));
const VoterActivityLogs = lazy(() => import('../pages/voter/VoterActivityLogs').then(module => ({ default: module.VoterActivityLogs })));
const NotificationsInbox = lazy(() => import('../pages/voter/NotificationsInbox').then(module => ({ default: module.NotificationsInbox })));
const NotificationDetails = lazy(() => import('../pages/voter/NotificationDetails').then(module => ({ default: module.NotificationDetails })));
const SecuritySessionManagement = lazy(() => import('../pages/voter/SecuritySessionManagement').then(module => ({ default: module.SecuritySessionManagement })));
const RankedChoiceOrdering = lazy(() => import('../pages/voter/RankedChoiceOrdering').then(module => ({ default: module.RankedChoiceOrdering })));
const OfflineModeVoteQueue = lazy(() => import('../pages/voter/OfflineModeVoteQueue').then(module => ({ default: module.OfflineModeVoteQueue })));
const AccessibilityLanguage = lazy(() => import('../pages/voter/AccessibilityLanguage').then(module => ({ default: module.AccessibilityLanguage })));
const ResultIntegrityVerification = lazy(() => import('../pages/voter/ResultIntegrityVerification').then(module => ({ default: module.ResultIntegrityVerification })));
const ResultVerificationInfo = lazy(() => import('../pages/voter/ResultVerificationInfo').then(module => ({ default: module.ResultVerificationInfo })));
const BiometricSetup = lazy(() => import('../pages/voter/BiometricSetup').then(module => ({ default: module.BiometricSetup })));
const ElectionCountdown = lazy(() => import('../pages/voter/ElectionCountdown').then(module => ({ default: module.ElectionCountdown })));
const ElectionClosed = lazy(() => import('../pages/voter/ElectionClosed').then(module => ({ default: module.ElectionClosed })));
const VoteLifecycleTraceAnonymous = lazy(() => import('../pages/voter/VoteLifecycleTraceAnonymous').then(module => ({ default: module.VoteLifecycleTraceAnonymous })));
const BiometricUnlock = lazy(() => import('../pages/voter/BiometricUnlock').then(module => ({ default: module.BiometricUnlock })));

export const voterRoutes = (
  <>
    <Route element={<ProtectedRoute allowedRoles={['VOTER']} />}>
      <Route path="/voter" element={<VoterDashboard />} />
      <Route path="/voter/dashboard" element={<VoterDashboard />} />
      <Route path="/voter/elections" element={<ElectionsList />} />
      <Route path="/voter/my-elections" element={<ElectionsList />} />
      <Route path="/voter/elections/:id" element={<ElectionDetails />} />
      <Route path="/voter/elections/:id/rules" element={<ElectionRulesInstructions />} />
      <Route path="/voter/elections/:id/eligibility" element={<EligibilityStatus />} />
      <Route path="/voter/elections/:id/identity-verified" element={<IdentityVerified />} />
      <Route path="/voter/ballot/:id" element={<Ballot />} />
      <Route path="/voter/review/:id" element={<VoteReview />} />
      <Route path="/voter/receipt/:id" element={<VoteReceipt />} />
      <Route path="/voter/profile" element={<VoterProfile />} />
      <Route path="/voter/logs" element={<VoterActivityLogs />} />
      <Route path="/voter/notifications" element={<NotificationsInbox />} />
      <Route path="/voter/inbox" element={<NotificationsInbox />} />
      <Route path="/voter/notifications/:id" element={<NotificationDetails />} />
      <Route path="/voter/security" element={<SecuritySessionManagement />} />
      <Route path="/voter/ranked-choice/:electionId" element={<RankedChoiceOrdering />} />
      <Route path="/voter/offline-queue" element={<OfflineModeVoteQueue />} />
      <Route path="/voter/accessibility" element={<AccessibilityLanguage />} />
      <Route path="/voter/integrity" element={<ResultIntegrityVerification />} />
      <Route path="/voter/verification" element={<ResultVerificationInfo />} />
      <Route path="/voter/biometric-setup" element={<BiometricSetup />} />
    </Route>
    <Route element={<ProtectedRoute />}>
      <Route path="/voter/countdown" element={<ElectionCountdown />} />
      <Route path="/voter/countdown/:id" element={<ElectionCountdown />} />
      <Route path="/voter/election-closed" element={<ElectionClosed />} />
      <Route path="/voter/election-closed/:id" element={<ElectionClosed />} />
      <Route path="/voter/trace" element={<VoteLifecycleTraceAnonymous />} />
    </Route>
      <Route path="/voter/biometric-unlock" element={<BiometricUnlock />} />
  </>
);
