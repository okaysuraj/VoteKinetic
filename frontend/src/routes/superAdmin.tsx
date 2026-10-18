// superAdmin routes and their access rules.
import { lazy } from 'react';
import { Route } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
const SuperAdminPlatformDashboard = lazy(() => import('../pages/super-admin/SuperAdminPlatformDashboard').then(module => ({ default: module.SuperAdminPlatformDashboard })));
const OrganizationListSuperAdmin = lazy(() => import('../pages/super-admin/OrganizationListSuperAdmin').then(module => ({ default: module.OrganizationListSuperAdmin })));
const CreateOrganizationSuperAdmin = lazy(() => import('../pages/super-admin/CreateOrganizationSuperAdmin').then(module => ({ default: module.CreateOrganizationSuperAdmin })));
const OrganizationDetailsSuperAdmin = lazy(() => import('../pages/super-admin/OrganizationDetailsSuperAdmin').then(module => ({ default: module.OrganizationDetailsSuperAdmin })));
const OrganizationBillingSuperAdmin = lazy(() => import('../pages/super-admin/OrganizationBillingSuperAdmin').then(module => ({ default: module.OrganizationBillingSuperAdmin })));
const FeatureFlagsSuperAdmin = lazy(() => import('../pages/super-admin/FeatureFlagsSuperAdmin').then(module => ({ default: module.FeatureFlagsSuperAdmin })));
const AbuseDetection = lazy(() => import('../pages/super-admin/AbuseDetection').then(module => ({ default: module.AbuseDetection })));
const PlatformSystemHealth = lazy(() => import('../pages/super-admin/PlatformSystemHealth').then(module => ({ default: module.PlatformSystemHealth })));
const GlobalMetrics = lazy(() => import('../pages/super-admin/GlobalMetrics').then(module => ({ default: module.GlobalMetrics })));
const AuditLogsOverview = lazy(() => import('../pages/super-admin/AuditLogsOverview').then(module => ({ default: module.AuditLogsOverview })));
const AdminActionLogs = lazy(() => import('../pages/super-admin/AdminActionLogs').then(module => ({ default: module.AdminActionLogs })));
const InstitutionalIntegritySystem = lazy(() => import('../pages/super-admin/InstitutionalIntegritySystem').then(module => ({ default: module.InstitutionalIntegritySystem })));
const ComplianceDataRetention = lazy(() => import('../pages/super-admin/ComplianceDataRetention').then(module => ({ default: module.ComplianceDataRetention })));
const SyncStatus = lazy(() => import('../pages/super-admin/SyncStatus').then(module => ({ default: module.SyncStatus })));

export const superAdminRoutes = (
  <>
    <Route element={<ProtectedRoute allowedRoles={['SUPER_ADMIN']} />}>
      <Route path="/superadmin" element={<SuperAdminPlatformDashboard />} />
      <Route path="/super-admin" element={<SuperAdminPlatformDashboard />} />
      <Route path="/superadmin/organizations" element={<OrganizationListSuperAdmin />} />
      <Route path="/super-admin/orgs" element={<OrganizationListSuperAdmin />} />
      <Route path="/super-admin/organizations" element={<OrganizationListSuperAdmin />} />
      <Route path="/super-admin/orgs/new" element={<CreateOrganizationSuperAdmin />} />
      <Route path="/super-admin/organizations/new" element={<CreateOrganizationSuperAdmin />} />
      <Route path="/super-admin/orgs/:id" element={<OrganizationDetailsSuperAdmin />} />
      <Route path="/super-admin/organizations/:id" element={<OrganizationDetailsSuperAdmin />} />
      <Route path="/super-admin/billing" element={<OrganizationBillingSuperAdmin />} />
      <Route path="/super-admin/organizations/:id/billing" element={<OrganizationBillingSuperAdmin />} />
      <Route path="/superadmin/settings" element={<FeatureFlagsSuperAdmin />} />
      <Route path="/super-admin/settings" element={<FeatureFlagsSuperAdmin />} />
      <Route path="/superadmin/security" element={<AbuseDetection />} />
      <Route path="/super-admin/abuse" element={<AbuseDetection />} />
      <Route path="/super-admin/health" element={<PlatformSystemHealth />} />
      <Route path="/super-admin/metrics" element={<GlobalMetrics />} />
      <Route path="/super-admin/logs" element={<AuditLogsOverview />} />
      <Route path="/super-admin/action-logs" element={<AdminActionLogs />} />
      <Route path="/super-admin/integrity" element={<InstitutionalIntegritySystem />} />
      <Route path="/super-admin/compliance" element={<ComplianceDataRetention />} />
      <Route path="/super-admin/sync" element={<SyncStatus />} />
    </Route>
  </>
);
