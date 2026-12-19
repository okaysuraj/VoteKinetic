// Shared access checks for route groups; development keeps the existing preview access.
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function ProtectedRoute({ allowedRoles }: { allowedRoles?: string[] }) {
  const { user, role, loading } = useAuth();

  if (import.meta.env.PROD) {
    if (loading) return <RouteLoadingFallback />;
    if (!user) return <Navigate to="/login" replace />;
    if (allowedRoles && (!role || !allowedRoles.includes(role))) {
      return <Navigate to="/access-denied" replace />;
    }
  }

  return <Outlet />;
}

export function RouteLoadingFallback() {
  return (
    <div className="flex h-screen items-center justify-center bg-canvas font-sans text-ink">
      <div className="border-2 border-ink p-6 bg-paper shadow-brutal flex flex-col items-center gap-3">
        <div className="w-6 h-6 border-2 border-ink border-t-transparent animate-spin rounded-full" />
        <span className="font-mono text-xs font-bold uppercase tracking-wider">
          RESOLVING CIVIC SUBSYSTEM...
        </span>
      </div>
    </div>
  );
}
