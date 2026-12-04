// Cached administrative dashboard and audit queries.
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { adminApi } from '../api/admin';

export function useAdminDashboard() {
  const { user } = useAuth();
  const { data, isLoading: loading, isRefetching, error, refetch: refresh } = useQuery({
    queryKey: ['admin-dashboard', user?.uid],
    queryFn: () => adminApi.getDashboard(user!),
    enabled: !!user,
  });

  return {
    metrics: data?.metrics,
    recentAlerts: data?.recentAlerts || [],
    loading,
    refreshing: isRefetching,
    error: error?.message ?? null,
    refresh
  };
}

export function useAuditLogs(params?: { entityType?: string; limit?: number; offset?: number; userId?: string }) {
  const { user } = useAuth();
  const { data, isLoading: loading, error, refetch: refresh } = useQuery({
    queryKey: ['audit-logs', user?.uid, params],
    queryFn: () => adminApi.getAuditLogs(user!, params),
    enabled: !!user,
  });

  return {
    logs: data?.logs || [],
    total: data?.total || 0,
    loading,
    error: error?.message ?? null,
    refresh
  };
}
