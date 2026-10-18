// Cached election lists and voter eligibility details.
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { electionApi } from '../api/elections';

export function useActiveElections() {
  const { user } = useAuth();
  const { data, isLoading: loading, error, refetch: refresh } = useQuery({
    queryKey: ['elections', 'active', user?.uid],
    queryFn: () => electionApi.listActive(user!),
    enabled: !!user,
  });

  return {
    elections: data?.elections || [],
    loading,
    error: error?.message ?? null,
    refresh,
  };
}

export function useAllElections() {
  const { user } = useAuth();
  const { data, isLoading: loading, error, refetch: refresh } = useQuery({
    queryKey: ['elections', 'all', user?.uid],
    queryFn: () => electionApi.listAll(user!),
    enabled: !!user,
  });

  return {
    elections: data?.elections || [],
    loading,
    error: error?.message ?? null,
    refresh,
  };
}

export function useElection(electionId: string) {
  const { user } = useAuth();
  const { data, isLoading: loading, error, refetch: refresh } = useQuery({
    queryKey: ['election', electionId, user?.uid],
    queryFn: () => electionApi.getById(user!, electionId),
    enabled: !!user && !!electionId,
  });

  return {
    election: data?.election,
    isEligible: data?.isEligible || false,
    hasVoted: data?.hasVoted || false,
    loading,
    error: error?.message ?? null,
    refresh,
  };
}
