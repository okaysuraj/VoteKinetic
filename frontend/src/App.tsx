// Application providers and route groups. Page-specific routes live in routes/.
import { Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProtectedRoute, RouteLoadingFallback } from './routes/ProtectedRoute';
import { publicRoutes } from './routes/public';
import { voterRoutes } from './routes/voter';
import { adminRoutes } from './routes/admin';
import { superAdminRoutes } from './routes/superAdmin';
import { observerRoutes } from './routes/observer';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, gcTime: 300_000, retry: 1 },
  },
});

function DashboardRouter() {
  const { role } = useAuth();
  if (role === 'SUPER_ADMIN') return <Navigate to="/superadmin" replace />;
  if (role === 'ADMIN' || role === 'ORG_ADMIN' || role === 'ELECTION_ADMIN') return <Navigate to="/admin" replace />;
  if (role === 'OBSERVER' || role === 'AUDITOR') return <Navigate to="/observer" replace />;
  return <Navigate to="/voter" replace />;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<RouteLoadingFallback />}>
            <Routes>
              {publicRoutes}
              {voterRoutes}
              {adminRoutes}
              {superAdminRoutes}
              {observerRoutes}
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<DashboardRouter />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}
