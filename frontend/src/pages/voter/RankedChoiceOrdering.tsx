import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import JSEncrypt from 'jsencrypt';
import { useAuth } from '../../context/AuthContext';
import { useElection } from '../../hooks/useElections';
import { voteApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowUp, ArrowDown, ArrowLeft, Check, ListOrdered, AlertTriangle } from 'lucide-react';

interface RankedCandidate {
  id: string;
  name: string;
  bio?: string;
}

export const RankedChoiceOrdering: React.FC = () => {
  const navigate = useNavigate();
  const { electionId } = useParams<{ electionId: string }>();
  const { user } = useAuth();
  const { election, isEligible, hasVoted, loading, error } = useElection(electionId || '');
  const [candidates, setCandidates] = useState<RankedCandidate[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (election?.candidates) {
      setCandidates(
        election.candidates.map(c => ({
          id: c.id,
          name: c.name,
          bio: c.bio,
        }))
      );
    }
  }, [election]);

  const moveUp = (index: number) => {
    if (index === 0) return;
    setCandidates(prev => {
      const next = [...prev];
      const temp = next[index - 1];
      next[index - 1] = next[index];
      next[index] = temp;
      return next;
    });
  };

  const moveDown = (index: number) => {
    setCandidates(prev => {
      if (index === prev.length - 1) return prev;
      const next = [...prev];
      const temp = next[index + 1];
      next[index + 1] = next[index];
      next[index] = temp;
      return next;
    });
  };

  const handleSubmitRankedBallot = async () => {
    setSubmitError(null);
    if (!user) {
      setSubmitError('You must be signed in to submit a ballot.');
      return;
    }
    if (!electionId || !election) {
      setSubmitError('Election record is unavailable.');
      return;
    }
    if (!election.publicKey) {
      setSubmitError('Election public key is unavailable. Ballot cannot be sealed.');
      return;
    }
    if (candidates.length === 0) {
      setSubmitError('No candidates available to rank.');
      return;
    }

    setSubmitting(true);
    try {
      const tokenRes = await voteApi.requestToken(user, electionId);
      const payload = JSON.stringify({ rankings: candidates.map(c => c.id) });

      const encryptor = new JSEncrypt();
      encryptor.setPublicKey(election.publicKey);
      const encryptedPayload = encryptor.encrypt(payload);
      if (!encryptedPayload) {
        throw new Error('RSA-2048 ballot encryption failed. Ballot was not transmitted.');
      }

      const submitRes = await voteApi.submit(electionId, tokenRes.token, encryptedPayload);
      navigate(`/voter/receipt/${electionId}`, {
        state: {
          receiptId: submitRes.receipt,
          electionTitle: election.title,
        },
      });
    } catch (err: any) {
      setSubmitError(err?.error || err?.message || 'Failed to seal and submit ranked-choice ballot.');
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader currentElectionTitle={election?.title} />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-ink pb-4">
          <div className="flex items-center gap-2">
            <span className="bg-ink text-paper font-mono text-xs font-bold px-2 py-0.5">
              RANKED-CHOICE BALLOT
            </span>
            <span className="font-mono text-xs text-ink-muted uppercase">
              INSTANT-RUNOFF (IRV)
            </span>
          </div>
          {election && (
            <StatusStamp
              status={election.status === 'ACTIVE' && isEligible && !hasVoted ? 'live' : 'closed'}
              label={hasVoted ? 'ALREADY VOTED' : election.status}
              size="sm"
            />
          )}
        </div>

        <div className="text-left space-y-2">
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            {election?.title || 'RANK YOUR CHOICES'}
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            Order candidates by preference. When submitted, your ranking is RSA-2048 encrypted client-side and cast with an anonymous single-use voting token.
          </p>
        </div>

        {loading ? (
          <CivicCard headerPrefix="// LOADING" title="FETCHING CANDIDATES" shadow="lg">
            <div className="py-10 text-center font-mono text-sm text-ink-muted">
              LOADING ELECTION CANDIDATES...
            </div>
          </CivicCard>
        ) : error || !election ? (
          <CivicCard headerPrefix="// ERROR" title="BALLOT UNAVAILABLE" shadow="lg">
            <div className="space-y-4">
              <div className="p-4 bg-red-50 border-2 border-civic-red text-civic-red font-mono text-xs font-bold flex items-center gap-2">
                <AlertTriangle size={16} />
                <span>{error || 'Election could not be loaded.'}</span>
              </div>
              <BrutalistButton variant="secondary" size="md" onClick={() => navigate('/voter/elections')} iconLeft={<ArrowLeft size={16} />}>
                RETURN TO REGISTRY
              </BrutalistButton>
            </div>
          </CivicCard>
        ) : election.status !== 'ACTIVE' || !isEligible || hasVoted ? (
          <CivicCard headerPrefix="// ACCESS NOTICE" title="BALLOT NOT OPEN" shadow="lg">
            <div className="space-y-4">
              <p className="font-sans text-sm text-ink-secondary">
                {hasVoted
                  ? 'You have already cast a ballot in this election.'
                  : election.status !== 'ACTIVE'
                  ? `This election is currently ${election.status}.`
                  : 'Your account is not eligible to vote in this election.'}
              </p>
              <BrutalistButton
                variant="secondary"
                size="md"
                onClick={() => navigate(`/voter/elections/${election.id}`)}
                iconLeft={<ArrowLeft size={16} />}
              >
                VIEW ELECTION DETAILS
              </BrutalistButton>
            </div>
          </CivicCard>
        ) : (
          <CivicCard
            headerPrefix="// BALLOT FORM RCV"
            title="ORDERED PREFERENCE SLATE"
            shadow="lg"
            className="w-full"
          >
            <div className="space-y-4">
              <div className="p-3 bg-canvas border border-wire-subtle text-xs font-mono text-ink-secondary flex items-center gap-2">
                <ListOrdered size={16} className="text-civic-blue shrink-0" />
                <span>Use the arrow buttons to order your preferences. Rank #1 is your first choice.</span>
              </div>

              {candidates.length === 0 ? (
                <div className="p-8 border-2 border-ink bg-canvas text-center font-mono text-xs text-ink-muted">
                  No candidates are registered for this election yet.
                </div>
              ) : (
                <div className="space-y-3">
                  {candidates.map((candidate, idx) => {
                    const isFirst = idx === 0;
                    return (
                      <div
                        key={candidate.id}
                        className={`bg-paper border-2 border-ink p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${
                          isFirst ? 'shadow-brutal bg-amber-50/20' : ''
                        }`}
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div
                            className={`w-10 h-10 border-2 border-ink flex items-center justify-center font-mono font-bold text-sm shrink-0 ${
                              isFirst ? 'bg-ink text-paper' : 'bg-canvas text-ink'
                            }`}
                          >
                            #{idx + 1}
                          </div>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-display font-bold text-base uppercase text-ink">
                                {candidate.name}
                              </h3>
                              {isFirst && (
                                <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 bg-emerald-100 border border-emerald-800 text-emerald-800 uppercase">
                                  PRIMARY
                                </span>
                              )}
                            </div>
                            {candidate.bio && (
                              <p className="font-sans text-xs text-ink-secondary mt-0.5">
                                {candidate.bio}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                          <button
                            type="button"
                            onClick={() => moveUp(idx)}
                            disabled={idx === 0 || submitting}
                            aria-label={`Move ${candidate.name} up`}
                            className="p-2 border-2 border-ink bg-canvas hover:bg-paper disabled:opacity-30 disabled:pointer-events-none active:translate-x-[1px] active:translate-y-[1px] transition-all"
                          >
                            <ArrowUp size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => moveDown(idx)}
                            disabled={idx === candidates.length - 1 || submitting}
                            aria-label={`Move ${candidate.name} down`}
                            className="p-2 border-2 border-ink bg-canvas hover:bg-paper disabled:opacity-30 disabled:pointer-events-none active:translate-x-[1px] active:translate-y-[1px] transition-all"
                          >
                            <ArrowDown size={16} />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {submitError && (
                <div className="p-3 bg-red-50 border-2 border-civic-red text-civic-red font-mono text-xs font-bold flex items-start gap-2">
                  <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="pt-4 border-t-2 border-ink flex flex-col sm:flex-row gap-3">
                <BrutalistButton
                  variant="secondary"
                  size="lg"
                  disabled={submitting}
                  onClick={() => navigate(`/voter/elections/${election.id}`)}
                  iconLeft={<ArrowLeft size={16} />}
                >
                  CANCEL
                </BrutalistButton>
                <BrutalistButton
                  variant="civic"
                  size="lg"
                  fullWidth
                  isLoading={submitting}
                  disabled={submitting || candidates.length === 0}
                  onClick={handleSubmitRankedBallot}
                  iconRight={<Check size={18} strokeWidth={3} />}
                >
                  {submitting ? 'SEALING & CASTING RANKED BALLOT...' : 'SEAL & SUBMIT RANKED BALLOT'}
                </BrutalistButton>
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
