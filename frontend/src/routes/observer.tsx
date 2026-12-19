// observer routes and their access rules.
import { lazy } from 'react';
import { Route } from 'react-router-dom';
import { ProtectedRoute } from './ProtectedRoute';
const ObserverElectionList = lazy(() => import('../pages/observer/ObserverElectionList').then(module => ({ default: module.ObserverElectionList })));
const ObserverAuditView = lazy(() => import('../pages/observer/ObserverAuditView').then(module => ({ default: module.ObserverAuditView })));
const ObserverResultsView = lazy(() => import('../pages/observer/ObserverResultsView').then(module => ({ default: module.ObserverResultsView })));
const TallyAuditView = lazy(() => import('../pages/observer/TallyAuditView').then(module => ({ default: module.TallyAuditView })));

export const observerRoutes = (
  <>
    <Route element={<ProtectedRoute allowedRoles={['OBSERVER', 'AUDITOR', 'SUPER_ADMIN', 'ORG_ADMIN', 'ADMIN', 'ELECTION_ADMIN']} />}>
      <Route path="/observer" element={<ObserverElectionList />} />
      <Route path="/observer/elections" element={<ObserverElectionList />} />
      <Route path="/observer/audit" element={<ObserverAuditView />} />
      <Route path="/observer/results" element={<ObserverResultsView />} />
      <Route path="/observer/tally" element={<TallyAuditView />} />
      <Route path="/observer/tally-audit" element={<TallyAuditView />} />
    </Route>
  </>
);
