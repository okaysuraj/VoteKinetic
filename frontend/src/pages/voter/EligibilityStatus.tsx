import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useElection } from '../../hooks/useElections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CheckCircle2, XCircle, ArrowRight, ArrowLeft, Lock, AlertTriangle } from 'lucide-react';

export const EligibilityStatus: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { election, isEligible, hasVoted, loading, error } = useElection(id || '');

  const canVote = Boolean(election && election.status === 'ACTIVE' && isEligible && !hasVoted);

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader currentElectionTitle={election?.title} />

      <main className="flex-grow w-full max-w-3xl mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-ink pb-4">
          <div className="flex items-center gap-2">
            <span className="bg-ink text-paper font-mono text-xs font-bold px-2 py-0.5">
              ELIGIBILITY CHECK
            </span>
            <span className="font-mono text-xs text-ink-muted uppercase">
              {election?.title || id || 'ELECTION'}
            </span>
          </div>
          {!loading && election && (
            <StatusStamp
              status={hasVoted ? 'verified' : isEligible ? 'active' : 'danger'}
              label={hasVoted ? 'ALREADY VOTED' : isEligible ? 'ELIGIBLE' : 'NOT ELIGIBLE'}
              size="sm"
            />
          )}
        </div>

        <div className="text-left space-y-2">
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            ELECTOR ELIGIBILITY
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            Live eligibility lookup from the election voter roll for <strong>{user?.email || 'your account'}</strong>.
          </p>
        </div>

        {loading ? (
          <CivicCard headerPrefix="// LOADING" title="CHECKING VOTER ROLL" shadow="lg">
            <div className="py-10 text-center font-mono text-sm text-ink-muted">
              CHECKING ELIGIBILITY STATUS...
            </div>
          </CivicCard>
        ) : error || !election ? (
          <CivicCard headerPrefix="// ERROR" title="CHECK FAILED" shadow="lg">
            <div className="space-y-4">
              <div className="p-4 bg-red-50 border-2 border-civic-red text-civic-red font-mono text-xs font-bold flex items-center gap-2">
                <AlertTriangle size={16} />
                <span>{error || 'Election record could not be found.'}</span>
              </div>
              <BrutalistButton variant="secondary" size="md" onClick={() => navigate('/voter/elections')} iconLeft={<ArrowLeft size={16} />}>
                BACK TO ELECTIONS
              </BrutalistButton>
            </div>
          </CivicCard>
        ) : (
          <CivicCard
            headerPrefix="// ELIGIBILITY RECORD"
            title={election.title}
            shadow="lg"
            className="w-full"
          >
            <div className="space-y-6">
              <div className="border-b-2 border-ink pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-14 h-14 border-2 flex items-center justify-center shrink-0 ${
                      isEligible
                        ? 'bg-emerald-100 border-emerald-800 text-emerald-900'
                        : 'bg-red-100 border-civic-red text-civic-red'
                    }`}
                  >
                    {isEligible ? <CheckCircle2 size={34} strokeWidth={2.5} /> : <XCircle size={34} strokeWidth={2.5} />}
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-xl md:text-2xl uppercase text-ink">
                      {hasVoted ? 'BALLOT ALREADY CAST' : isEligible ? 'ELIGIBLE TO VOTE' : 'NOT ON VOTER ROLL'}
                    </h2>
                    <p className="font-mono text-xs text-ink-muted">
                      ELECTION ID: {election.id} // STATUS: {election.status}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
                <div className="p-4 bg-canvas border-2 border-ink space-y-2">
                  <span className="text-ink-muted uppercase block">ROLL MEMBERSHIP</span>
                  <span className={`font-bold text-sm ${isEligible ? 'text-emerald-700' : 'text-civic-red'}`}>
                    {isEligible ? 'CONFIRMED' : 'NOT FOUND'}
                  </span>
                </div>
                <div className="p-4 bg-canvas border-2 border-ink space-y-2">
                  <span className="text-ink-muted uppercase block">VOTE STATUS</span>
                  <span className={`font-bold text-sm ${hasVoted ? 'text-emerald-700' : 'text-ink'}`}>
                    {hasVoted ? 'HAS VOTED' : 'NOT YET VOTED'}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-canvas border border-wire-subtle font-mono text-xs text-ink-secondary flex items-start gap-3">
                <Lock size={16} className="text-civic-blue shrink-0 mt-0.5" />
                <span>
                  When you submit a ballot, the server issues a single-use anonymous voting token. Your candidate choice is encrypted client-side with the election&apos;s RSA-2048 public key.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <BrutalistButton
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate(`/voter/elections/${election.id}`)}
                  iconLeft={<ArrowLeft size={16} />}
                >
                  ELECTION DETAILS
                </BrutalistButton>
                {canVote && (
                  <BrutalistButton
                    variant="civic"
                    size="lg"
                    fullWidth
                    onClick={() =>
                      navigate(
                        election.type === 'RANKED'
                          ? `/voter/ranked-choice/${election.id}`
                          : `/voter/ballot/${election.id}`
                      )
                    }
                    iconRight={<ArrowRight size={18} />}
                  >
                    PROCEED TO BALLOT
                  </BrutalistButton>
                )}
              </div>
            </div>
          </CivicCard>
        )}
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
