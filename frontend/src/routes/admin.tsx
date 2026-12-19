// admin routes and their access rules.
import { lazy } from 'react';
import { Route } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
const ElectionAdminDashboard = lazy(() => import('../pages/admin/ElectionAdminDashboard').then(module => ({ default: module.ElectionAdminDashboard })));
const CreateElectionBasicInfo = lazy(() => import('../pages/admin/CreateElectionBasicInfo').then(module => ({ default: module.CreateElectionBasicInfo })));
const CreateElection = lazy(() => import('../pages/admin/CreateElection').then(module => ({ default: module.CreateElection })));
const CreateElectionVotingType = lazy(() => import('../pages/admin/CreateElectionVotingType').then(module => ({ default: module.CreateElectionVotingType })));
const CreateElectionSchedule = lazy(() => import('../pages/admin/CreateElectionSchedule').then(module => ({ default: module.CreateElectionSchedule })));
const CreateElectionEligibilityRules = lazy(() => import('../pages/admin/CreateElectionEligibilityRules').then(module => ({ default: module.CreateElectionEligibilityRules })));
const CreateElectionSecuritySettings = lazy(() => import('../pages/admin/CreateElectionSecuritySettings').then(module => ({ default: module.CreateElectionSecuritySettings })));
const CreateElectionPreview = lazy(() => import('../pages/admin/CreateElectionPreview').then(module => ({ default: module.CreateElectionPreview })));
const EditElection = lazy(() => import('../pages/admin/EditElection').then(module => ({ default: module.EditElection })));
const ElectionStatusHistory = lazy(() => import('../pages/admin/ElectionStatusHistory').then(module => ({ default: module.ElectionStatusHistory })));
const DuplicateElectionConfirmation = lazy(() => import('../pages/admin/DuplicateElectionConfirmation').then(module => ({ default: module.DuplicateElectionConfirmation })));
const ArchiveDeleteElection = lazy(() => import('../pages/admin/ArchiveDeleteElection').then(module => ({ default: module.ArchiveDeleteElection })));
const CandidateList = lazy(() => import('../pages/admin/CandidateList').then(module => ({ default: module.CandidateList })));
const AddCandidate = lazy(() => import('../pages/admin/AddCandidate').then(module => ({ default: module.AddCandidate })));
const EditCandidate = lazy(() => import('../pages/admin/EditCandidate').then(module => ({ default: module.EditCandidate })));
const CandidateOrderingRules = lazy(() => import('../pages/admin/CandidateOrderingRules').then(module => ({ default: module.CandidateOrderingRules })));
const CandidateProfilePreview = lazy(() => import('../pages/admin/CandidateProfilePreview').then(module => ({ default: module.CandidateProfilePreview })));
const VoterRegistry = lazy(() => import('../pages/admin/VoterRegistry').then(module => ({ default: module.VoterRegistry })));
const ImportVotersUpload = lazy(() => import('../pages/admin/ImportVotersUpload').then(module => ({ default: module.ImportVotersUpload })));
const ManualAddVoter = lazy(() => import('../pages/admin/ManualAddVoter').then(module => ({ default: module.ManualAddVoter })));
const BlockVoterConfirmation = lazy(() => import('../pages/admin/BlockVoterConfirmation').then(module => ({ default: module.BlockVoterConfirmation })));
const BroadcastHistory = lazy(() => import('../pages/admin/BroadcastHistory').then(module => ({ default: module.BroadcastHistory })));
const AdminBroadcastCreation = lazy(() => import('../pages/admin/AdminBroadcastCreation').then(module => ({ default: module.AdminBroadcastCreation })));
const LiveElectionMonitoring = lazy(() => import('../pages/admin/LiveElectionMonitoring').then(module => ({ default: module.LiveElectionMonitoring })));
const LiveTurnout = lazy(() => import('../pages/admin/LiveTurnout').then(module => ({ default: module.LiveTurnout })));
const TurnoutAnalytics = lazy(() => import('../pages/admin/TurnoutAnalytics').then(module => ({ default: module.TurnoutAnalytics })));
const ReminderScheduling = lazy(() => import('../pages/admin/ReminderScheduling').then(module => ({ default: module.ReminderScheduling })));
const OrganizationMembers = lazy(() => import('../pages/admin/OrganizationMembers').then(module => ({ default: module.OrganizationMembers })));
const OrganizationSettings = lazy(() => import('../pages/admin/OrganizationSettings').then(module => ({ default: module.OrganizationSettings })));
const OrganizationSelection = lazy(() => import('../pages/admin/OrganizationSelection').then(module => ({ default: module.OrganizationSelection })));
const OrganizationOverview = lazy(() => import('../pages/admin/OrganizationOverview').then(module => ({ default: module.OrganizationOverview })));
const ResultExportScreen = lazy(() => import('../pages/admin/ResultExportScreen').then(module => ({ default: module.ResultExportScreen })));
const ElectionResultsOverview = lazy(() => import('../pages/admin/ElectionResultsOverview').then(module => ({ default: module.ElectionResultsOverview })));
const DetailedResultsBreakdown = lazy(() => import('../pages/admin/DetailedResultsBreakdown').then(module => ({ default: module.DetailedResultsBreakdown })));
const ChartsGraphsView = lazy(() => import('../pages/admin/ChartsGraphsView').then(module => ({ default: module.ChartsGraphsView })));

export const adminRoutes = (
  <>
    <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ORG_ADMIN', 'ADMIN', 'ELECTION_ADMIN']} />}>
      <Route path="/admin" element={<ElectionAdminDashboard />} />
      <Route path="/admin/dashboard" element={<ElectionAdminDashboard />} />
      <Route path="/admin/edit-election/:id" element={<EditElection />} />
      <Route path="/admin/elections/edit/:id" element={<EditElection />} />
      <Route path="/admin/elections/:id/status" element={<ElectionStatusHistory />} />
      <Route path="/admin/candidates" element={<CandidateList />} />
      <Route path="/admin/elections/:id/candidates" element={<CandidateList />} />
      <Route path="/admin/candidates/add" element={<AddCandidate />} />
      <Route path="/admin/elections/:id/candidates/new" element={<AddCandidate />} />
      <Route path="/admin/candidates/:candidateId/edit" element={<EditCandidate />} />
      <Route path="/admin/candidates/ordering" element={<CandidateOrderingRules />} />
      <Route path="/admin/elections/:id/candidates/ordering" element={<CandidateOrderingRules />} />
      <Route path="/admin/candidates/:candidateId/preview" element={<CandidateProfilePreview />} />
      <Route path="/admin/voters" element={<VoterRegistry />} />
      <Route path="/admin/voters/import" element={<ImportVotersUpload />} />
      <Route path="/admin/voters/new" element={<ManualAddVoter />} />
      <Route path="/admin/broadcasts" element={<BroadcastHistory />} />
      <Route path="/admin/broadcasts/new" element={<AdminBroadcastCreation />} />
      <Route path="/admin/live" element={<LiveElectionMonitoring />} />
      <Route path="/admin/elections/:id/live" element={<LiveElectionMonitoring />} />
      <Route path="/admin/turnout" element={<LiveTurnout />} />
      <Route path="/admin/elections/:id/turnout" element={<LiveTurnout />} />
      <Route path="/admin/analytics" element={<TurnoutAnalytics />} />
      <Route path="/admin/elections/:id/analytics" element={<TurnoutAnalytics />} />
      <Route path="/admin/reminders" element={<ReminderScheduling />} />
      <Route path="/admin/elections/:id/reminders" element={<ReminderScheduling />} />
      <Route path="/admin/elections/:id/result-export" element={<ResultExportScreen />} />
      <Route path="/admin/elections/:id/results" element={<ElectionResultsOverview />} />
      <Route path="/admin/elections/:id/results-detailed" element={<DetailedResultsBreakdown />} />
      <Route path="/admin/elections/:id/charts" element={<ChartsGraphsView />} />
    </Route>
    <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN', 'ORG_ADMIN', 'ADMIN']} />}>
      <Route path="/admin/elections/new" element={<CreateElectionBasicInfo />} />
      <Route path="/admin/elections/single" element={<CreateElection />} />
      <Route path="/admin/create-election/step-1" element={<CreateElectionBasicInfo />} />
      <Route path="/admin/create-election/step-2" element={<CreateElectionVotingType />} />
      <Route path="/admin/create-election/step-3" element={<CreateElectionSchedule />} />
      <Route path="/admin/create-election/step-4" element={<CreateElectionEligibilityRules />} />
      <Route path="/admin/create-election/step-5" element={<CreateElectionSecuritySettings />} />
      <Route path="/admin/create-election/step-6" element={<CreateElectionPreview />} />
      <Route path="/admin/duplicate-election/:id" element={<DuplicateElectionConfirmation />} />
      <Route path="/admin/archive-delete-election/:id" element={<ArchiveDeleteElection />} />
      <Route path="/admin/voters/:id/block" element={<BlockVoterConfirmation />} />
      <Route path="/admin/members" element={<OrganizationMembers />} />
      <Route path="/admin/settings" element={<OrganizationSettings />} />
      <Route path="/admin/organization-selection" element={<OrganizationSelection />} />
      <Route path="/admin/organizations/:orgId/overview" element={<OrganizationOverview />} />
      <Route path="/admin/organizations/:orgId/members" element={<OrganizationMembers />} />
      <Route path="/admin/organizations/:orgId/settings" element={<OrganizationSettings />} />
    </Route>
  </>
);
