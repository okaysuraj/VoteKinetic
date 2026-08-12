import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { adminApi, platformSettingsApi } from '../api/client';

export function useAdminDashboard() {
  const { user } = useAuth();
  const { data, isLoading: loading, error, refetch: refresh } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: () => adminApi.getDashboard(user!),
    enabled: !!user,
  });

  return {
    metrics: data?.metrics,
    recentAlerts: data?.recentAlerts || [],
    loading,
    error: error ? String(error) : null,
    refresh
  };
}

export function useAuditLogs(params?: { entityType?: string; limit?: number; offset?: number; userId?: string }) {
  const { user } = useAuth();
  const { data, isLoading: loading, error, refetch: refresh } = useQuery({
    queryKey: ['audit-logs', params],
    queryFn: () => adminApi.getAuditLogs(user!, params),
    enabled: !!user,
  });

  return {
    logs: data?.logs || [],
    total: data?.total || 0,
    loading,
    error: error ? String(error) : null,
    refresh
  };
}

export function useTurnoutAnalytics(electionId: string) {
  const { user } = useAuth();
  const { data, isLoading: loading, error, refetch: refresh } = useQuery({
    queryKey: ['turnout-analytics', electionId],
    queryFn: () => adminApi.getTurnoutAnalytics(user!, electionId),
    enabled: !!user && !!electionId,
  });

  return {
    analytics: data,
    loading,
    error: error ? String(error) : null,
    refresh
  };
}

export function usePlatformSettings() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const { data, isLoading: loading, error, refetch: refresh } = useQuery({
    queryKey: ['platform-settings'],
    queryFn: () => platformSettingsApi.get(user!),
    enabled: !!user,
  });

  const mutation = useMutation({
    mutationFn: (updates: any) => platformSettingsApi.update(user!, updates),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['platform-settings'] });
    },
  });

  return {
    settings: data?.settings,
    loading,
    error: error ? String(error) : null,
    refresh,
    updateSettings: mutation.mutateAsync,
    isUpdating: mutation.isPending
  };
}
