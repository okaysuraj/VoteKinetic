import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useElection } from '../../hooks/useElections';
import { tallyApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Receipt, ArrowLeft, Trophy, AlertTriangle } from 'lucide-react';

interface PublicResults {
  electionId: string;
  title: string;
  type: string;
  status: string;
  totalVotes: number;
  validVotes: number;
  invalidVotes: number;
  candidates: Array<{ id: string; name: string; bio?: string | null; votes: number; percentage: number }>;
  winnerId?: string | null;
}

export const ElectionClosed: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { election, loading: electionLoading, error: electionError } = useElection(id || '');
  const [results, setResults] = useState<PublicResults | null>(null);
  const [resultsLoading, setResultsLoading] = useState(false);
  const [resultsError, setResultsError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !id || !election) return;
    if (election.status !== 'CLOSED' && election.status !== 'ARCHIVED') return;

    setResultsLoading(true);
    setResultsError(null);
    tallyApi.getPublicResults(user, id)
      .then(res => setResults(res))
      .catch((err: any) => setResultsError(err?.error || err?.message || 'Official results are not yet available.'))
      .finally(() => setResultsLoading(false));
  }, [user, id, election]);

  const votesRecorded = election?._count?.votes ?? results?.totalVotes ?? 0;
  const eligibleCount = election?._count?.eligibility ?? 0;
  const turnoutPct = eligibleCount > 0 ? Math.min(100, (votesRecorded / eligibleCount) * 100) : 0;

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader currentElectionTitle={election?.title} />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-16 flex flex-col gap-6">
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp status="closed" label={election?.status || 'POLLS CLOSED'} size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">OFFICIAL SUMMARY</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            {election?.title || 'ELECTION CLOSED'}
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            {electionLoading
              ? 'Loading election record...'
              : electionError
              ? electionError
              : `The voting window for ${election?.title || 'this election'} has concluded.`}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <CivicCard headerPrefix="// TURNOUT" title="RECORDED PARTICIPATION" shadow="sm">
            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="font-display font-extrabold text-4xl text-ink">
                  {turnoutPct.toFixed(1)}%
                </span>
                <span className="font-mono text-xs font-bold text-ink-muted bg-canvas px-2 py-0.5 border border-wire-subtle">
                  LIVE DB COUNT
                </span>
              </div>
              <div className="w-full h-3 border border-ink bg-canvas p-0.5">
                <div className="bg-ink h-full" style={{ width: `${turnoutPct}%` }} />
              </div>
              <p className="font-mono text-[11px] text-ink-muted">
                {votesRecorded} / {eligibleCount} ELIGIBLE VOTERS RECORDED
              </p>
            </div>
          </CivicCard>

          <CivicCard headerPrefix="// TALLY" title="VALIDATED VOTES" shadow="sm">
            <div className="space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="font-display font-extrabold text-4xl text-ink">
                  {results ? results.validVotes : '—'}
                </span>
                <span className="font-mono text-xs font-bold text-civic-blue bg-blue-50 px-2 py-0.5 border border-blue-200">
                  {results ? election?.type : resultsLoading ? 'TALLYING' : 'PENDING'}
                </span>
              </div>
              <div className="p-2.5 bg-canvas border border-wire-subtle font-mono text-[11px] text-ink-secondary">
                {results
                  ? `${results.totalVotes} total / ${results.validVotes} valid / ${results.invalidVotes} invalid`
                  : resultsError || 'Tally becomes available once election is closed.'}
              </div>
            </div>
          </CivicCard>
        </div>

        {resultsLoading && (
          <CivicCard headerPrefix="// LOADING" title="COMPUTING PUBLIC RESULTS" shadow="md">
            <div className="py-6 text-center font-mono text-xs text-ink-muted">
              FETCHING OFFICIAL TALLY...
            </div>
          </CivicCard>
        )}

        {resultsError && !resultsLoading && (
          <div className="p-4 bg-amber-50 border-2 border-amber-700 font-mono text-xs text-amber-950 flex items-start gap-2">
            <AlertTriangle size={16} className="shrink-0 mt-0.5" />
            <span>{resultsError}</span>
          </div>
        )}

        {results && (
          <CivicCard headerPrefix="// OFFICIAL RESULTS" title="CANDIDATE TALLY" shadow="lg">
            <div className="space-y-3">
              {results.candidates.map(candidate => {
                const isWinner = results.winnerId === candidate.id && candidate.votes > 0;
                return (
                  <div
                    key={candidate.id}
                    className={`p-4 border-2 border-ink space-y-2 ${isWinner ? 'bg-emerald-50' : 'bg-canvas'}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {isWinner && <Trophy size={16} className="text-emerald-700 shrink-0" />}
                        <span className="font-display font-bold text-base uppercase text-ink">
                          {candidate.name}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-ink">
                        {candidate.votes} ({candidate.percentage.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-paper border border-ink">
                      <div
                        className={`h-full ${isWinner ? 'bg-emerald-700' : 'bg-ink'}`}
                        style={{ width: `${Math.min(100, candidate.percentage)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CivicCard>
        )}

        <div className="p-6 bg-paper border-2 border-ink shadow-brutal flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="space-y-1">
            <h3 className="font-display font-bold text-lg uppercase text-ink">
              Verify Your Cast Ballot
            </h3>
            <p className="font-sans text-xs text-ink-secondary leading-relaxed">
              Use your 64-character SHA-256 receipt hash to confirm anonymously that your ballot is recorded.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto shrink-0">
            <BrutalistButton
              variant="primary"
              size="md"
              onClick={() => navigate('/voter/verification')}
              iconLeft={<Receipt size={16} />}
              className="w-full sm:w-auto"
            >
              VERIFY RECEIPT
            </BrutalistButton>
            <BrutalistButton
              variant="outline"
              size="md"
              onClick={() => navigate('/voter/elections')}
              iconLeft={<ArrowLeft size={16} />}
              className="w-full sm:w-auto"
            >
              ALL BALLOTS
            </BrutalistButton>
          </div>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
