// Election queries use the existing React Query cache.
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../context/AuthContext';
import { electionApi } from '../api/elections';

export function useActiveElections() {
  const { user } = useAuth();
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['elections', 'active', user?.uid],
    queryFn: () => electionApi.listActive(user!),
    enabled: !!user,
  });

  return {
    elections: data?.elections ?? [],
    loading: isLoading,
    error: error?.message ?? null,
    refresh: refetch,
  };
}

export function useElection(electionId: string) {
  const { user } = useAuth();
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['election', electionId, user?.uid],
    queryFn: () => electionApi.getById(user!, electionId),
    enabled: !!user && !!electionId,
  });

  return {
    election: data?.election,
    isEligible: data?.isEligible ?? false,
    hasVoted: data?.hasVoted ?? false,
    loading: isLoading,
    error: error?.message ?? null,
    refresh: refetch,
  };
}
