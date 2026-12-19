import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useElection } from '../../hooks/useElections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ShieldCheck, Lock, Receipt, ArrowRight, ArrowLeft, CheckSquare, Square, Calendar, AlertTriangle } from 'lucide-react';

export const ElectionRulesInstructions: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { election, isEligible, hasVoted, loading, error } = useElection(id || '');
  const [agreed, setAgreed] = useState(false);

  const formatDate = (value?: string) => {
    if (!value) return 'TBD';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleString('en-GB', { timeZone: 'UTC', hour12: false }) + ' UTC';
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader currentElectionTitle={election?.title} />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-ink pb-4">
          <div className="flex items-center gap-2">
            <span className="bg-ink text-paper font-mono text-xs font-bold px-2 py-0.5">
              VOTING RULES
            </span>
            <span className="font-mono text-xs text-ink-muted uppercase">
              {election?.type || 'BALLOT INSTRUCTIONS'}
            </span>
          </div>
          {election && (
            <StatusStamp
              status={election.status === 'ACTIVE' ? 'live' : 'closed'}
              label={election.status}
              size="sm"
            />
          )}
        </div>

        {loading ? (
          <CivicCard headerPrefix="// LOADING" title="FETCHING ELECTION RULES" shadow="lg">
            <div className="py-10 text-center font-mono text-sm text-ink-muted">LOADING ELECTION...</div>
          </CivicCard>
        ) : error || !election ? (
          <CivicCard headerPrefix="// ERROR" title="ELECTION UNAVAILABLE" shadow="lg">
            <div className="space-y-4">
              <div className="p-4 bg-red-50 border-2 border-civic-red text-civic-red font-mono text-xs font-bold flex items-center gap-2">
                <AlertTriangle size={16} />
                <span>{error || 'Unable to load election rules.'}</span>
              </div>
              <BrutalistButton variant="secondary" size="md" onClick={() => navigate('/voter/elections')} iconLeft={<ArrowLeft size={16} />}>
                BACK TO ELECTIONS
              </BrutalistButton>
            </div>
          </CivicCard>
        ) : (
          <>
            <div className="text-left space-y-2">
              <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
                {election.title}
              </h1>
              <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
                {election.description || 'Review the voting window, ballot type, and encryption rules before casting your vote.'}
              </p>
            </div>

            <div className="p-4 bg-paper border-2 border-ink font-mono text-xs grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-start gap-2">
                <Calendar size={14} className="shrink-0 mt-0.5 text-civic-blue" />
                <div>
                  <span className="text-ink-muted block">OPENS</span>
                  <span className="font-bold text-ink">{formatDate(election.startDate)}</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Calendar size={14} className="shrink-0 mt-0.5 text-civic-blue" />
                <div>
                  <span className="text-ink-muted block">CLOSES</span>
                  <span className="font-bold text-ink">{formatDate(election.endDate)}</span>
                </div>
              </div>
            </div>

            <CivicCard
              headerPrefix="// INSTRUCTIONS"
              title={`BALLOT FORMAT: ${election.type}`}
              shadow="lg"
              className="w-full"
            >
              <div className="space-y-6">
                <div className="p-4 bg-canvas border-2 border-ink space-y-2">
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={18} className="text-emerald-700 shrink-0" />
                    <h3 className="font-display font-bold text-sm uppercase text-ink">
                      01. One Vote Per Eligible Voter
                    </h3>
                  </div>
                  <p className="font-sans text-xs text-ink-secondary leading-relaxed pl-6">
                    Your eligibility record authorizes a single random voting token. Once submitted, the token is burned and your eligibility is marked as voted atomically.
                  </p>
                </div>

                <div className="p-4 bg-canvas border-2 border-ink space-y-2">
                  <div className="flex items-center gap-2">
                    <Lock size={18} className="text-civic-blue shrink-0" />
                    <h3 className="font-display font-bold text-sm uppercase text-ink">
                      02. Client-Side RSA-2048 Encryption
                    </h3>
                  </div>
                  <p className="font-sans text-xs text-ink-secondary leading-relaxed pl-6">
                    Your ballot selection is encrypted in your browser with this election&apos;s public key before leaving your device.
                  </p>
                </div>

                <div className="p-4 bg-canvas border-2 border-ink space-y-2">
                  <div className="flex items-center gap-2">
                    <Receipt size={18} className="text-ink shrink-0" />
                    <h3 className="font-display font-bold text-sm uppercase text-ink">
                      03. Anonymous SHA-256 Receipt
                    </h3>
                  </div>
                  <p className="font-sans text-xs text-ink-secondary leading-relaxed pl-6">
                    After submission, save the 64-character SHA-256 receipt hash returned by the server. It is not linked to your account and can be verified later.
                  </p>
                </div>

                <div
                  onClick={() => setAgreed(!agreed)}
                  className="p-4 bg-paper border-2 border-ink cursor-pointer hover:bg-neutral-50 transition-colors flex items-start gap-3 select-none"
                >
                  <div className="mt-0.5 text-ink">
                    {agreed ? <CheckSquare size={20} /> : <Square size={20} className="text-ink-muted" />}
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider block text-ink">
                      ACKNOWLEDGEMENT
                    </span>
                    <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                      I understand that submitting my encrypted ballot is final and cannot be changed once recorded.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <BrutalistButton
                    variant="secondary"
                    size="lg"
                    onClick={() => navigate(`/voter/elections/${election.id}`)}
                    iconLeft={<ArrowLeft size={16} />}
                  >
                    BACK
                  </BrutalistButton>
                  <BrutalistButton
                    variant="primary"
                    size="lg"
                    fullWidth
                    disabled={!agreed || election.status !== 'ACTIVE' || !isEligible || hasVoted}
                    onClick={() =>
                      navigate(
                        election.type === 'RANKED'
                          ? `/voter/ranked-choice/${election.id}`
                          : `/voter/ballot/${election.id}`
                      )
                    }
                    iconRight={<ArrowRight size={18} />}
                  >
                    {hasVoted
                      ? 'ALREADY VOTED'
                      : election.status !== 'ACTIVE'
                      ? `ELECTION ${election.status}`
                      : !isEligible
                      ? 'NOT ELIGIBLE'
                      : 'PROCEED TO BALLOT'}
                  </BrutalistButton>
                </div>
              </div>
            </CivicCard>
          </>
        )}
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
