import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { electionApi } from '../api/client';

export function useActiveElections() {
  const { user } = useAuth();
  const { data, isLoading: loading, error, refetch: refresh } = useQuery({
    queryKey: ['elections', 'active'],
    queryFn: () => electionApi.listActive(user!),
    enabled: !!user,
  });

  return {
    elections: data?.elections || [],
    loading,
    error: error ? String(error) : null,
    refresh,
  };
}

export function useMyElections() {
  const { user } = useAuth();
  const { data, isLoading: loading, error, refetch: refresh } = useQuery({
    queryKey: ['elections', 'my'],
    queryFn: () => electionApi.listMyElections(user!),
    enabled: !!user,
  });

  return {
    elections: data?.elections || [],
    loading,
    error: error ? String(error) : null,
    refresh,
  };
}

export function useAllElections() {
  const { user } = useAuth();
  const { data, isLoading: loading, error, refetch: refresh } = useQuery({
    queryKey: ['elections', 'all'],
    queryFn: () => electionApi.listAll(user!),
    enabled: !!user,
  });

  return {
    elections: data?.elections || [],
    loading,
    error: error ? String(error) : null,
    refresh,
  };
}

export function useElection(electionId: string) {
  const { user } = useAuth();
  const { data, isLoading: loading, error, refetch: refresh } = useQuery({
    queryKey: ['election', electionId],
    queryFn: () => electionApi.getById(user!, electionId),
    enabled: !!user && !!electionId,
  });

  return {
    election: data?.election,
    isEligible: data?.isEligible || false,
    hasVoted: data?.hasVoted || false,
    loading,
    error: error ? String(error) : null,
    refresh,
  };
}
