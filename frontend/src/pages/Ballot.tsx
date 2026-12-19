// Official Civic Ballot Selection View.

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useElection } from '../hooks/useElections';
import { CivicHeader } from '../components/CivicHeader';
import { CivicFooter } from '../components/CivicFooter';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { BrutalistButton } from '../components/ui/BrutalistButton';
import { StatusStamp } from '../components/ui/StatusStamp';
import { ArrowRight, ArrowLeft, ShieldAlert, Check, AlertTriangle } from 'lucide-react';

/**
 * Ballot component rendering the official voter selection slate.
 * Redirects RANKED elections to /voter/ranked-choice/:id and supports SINGLE_CHOICE & MULTI_CHOICE.
 */
export const Ballot: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { election, isEligible, hasVoted, loading, error } = useElection(id || '');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    if (election && id && election.type === 'RANKED') {
      navigate(`/voter/ranked-choice/${id}`, { replace: true });
    }
  }, [election, id, navigate]);

  const isMulti = election?.type === 'MULTI_CHOICE';
  const candidates = election?.candidates || [];

  const toggleCandidate = (candidateId: string) => {
    if (isMulti) {
      setSelectedIds(prev =>
        prev.includes(candidateId)
          ? prev.filter(item => item !== candidateId)
          : [...prev, candidateId]
      );
    } else {
      setSelectedIds([candidateId]);
    }
  };

  const handleContinue = () => {
    if (!id || selectedIds.length === 0 || !election) return;
    const selectedCandidates = candidates.filter((c: any) => selectedIds.includes(c.id));
    navigate(`/voter/review/${id}`, {
      state: isMulti
        ? {
            candidateIds: selectedIds,
            candidates: selectedCandidates,
            election,
          }
        : {
            selectedCandidate: selectedIds[0],
            candidate: selectedCandidates[0],
            election,
          },
    });
  };

  const handleCancel = () => {
    navigate('/voter/elections');
  };

  if (loading) {
    return (
      <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans mobile-page">
        <CivicHeader />
        <main className="max-w-4xl mx-auto px-4 md:px-8 py-16 w-full flex-grow">
          <div className="bg-paper border-2 border-ink shadow-brutal p-10 text-center font-mono text-sm">
            LOADING OFFICIAL BALLOT...
          </div>
        </main>
        <CivicFooter />
        <MobileBottomNav role="voter" />
      </div>
    );
  }

  if (error || !election) {
    return (
      <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans mobile-page">
        <CivicHeader />
        <main className="max-w-4xl mx-auto px-4 md:px-8 py-16 w-full flex-grow space-y-6">
          <div className="bg-paper border-2 border-ink shadow-brutal p-8 space-y-4">
            <div className="flex items-center gap-2 text-civic-red font-mono text-xs font-bold uppercase">
              <AlertTriangle size={18} />
              <span>Ballot unavailable</span>
            </div>
            <p className="font-sans text-sm text-ink-secondary">
              {error || 'Unable to load the requested election ballot.'}
            </p>
            <BrutalistButton variant="secondary" size="md" onClick={handleCancel} iconLeft={<ArrowLeft size={16} />}>
              RETURN TO REGISTRY
            </BrutalistButton>
          </div>
        </main>
        <CivicFooter />
        <MobileBottomNav role="voter" />
      </div>
    );
  }

  if (election.status !== 'ACTIVE' || !isEligible || hasVoted) {
    return (
      <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans mobile-page">
        <CivicHeader currentElectionTitle={election.title} />
        <main className="max-w-3xl mx-auto px-4 md:px-8 py-16 w-full flex-grow">
          <div className="bg-paper border-2 border-ink shadow-brutal p-8 space-y-5">
            <StatusStamp
              status={hasVoted ? 'verified' : 'danger'}
              label={hasVoted ? 'ALREADY VOTED' : election.status !== 'ACTIVE' ? election.status : 'NOT ELIGIBLE'}
              size="sm"
            />
            <h1 className="font-display font-extrabold text-2xl uppercase text-ink">
              {election.title}
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              {hasVoted
                ? 'A ballot has already been recorded for your eligibility record in this election.'
                : election.status !== 'ACTIVE'
                ? `This election is currently ${election.status} and is not accepting ballots.`
                : 'Your account is not listed on the eligible voter roll for this election.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <BrutalistButton
                variant="secondary"
                size="md"
                onClick={() => navigate(`/voter/elections/${election.id}`)}
                iconLeft={<ArrowLeft size={16} />}
              >
                ELECTION DETAILS
              </BrutalistButton>
              {hasVoted && (
                <BrutalistButton
                  variant="civic"
                  size="md"
                  onClick={() => navigate('/voter/verification')}
                  iconRight={<ArrowRight size={16} />}
                >
                  VERIFY RECEIPT
                </BrutalistButton>
              )}
            </div>
          </div>
        </main>
        <CivicFooter />
        <MobileBottomNav role="voter" />
      </div>
    );
  }

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader currentElectionTitle={election.title} />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Step Indicator Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-ink pb-4">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-ink text-paper px-2.5 py-1 font-bold">
              STEP 01 / 03
            </span>
            <span className="font-bold text-ink uppercase">
              BALLOT SELECTION
            </span>
          </div>
          <div className="font-mono text-xs text-ink-muted flex items-center gap-3">
            <span>METHOD: {isMulti ? 'MULTI CHOICE' : 'SINGLE CHOICE'}</span>
            <span>•</span>
            <span className="text-civic-blue font-bold">[SECRET BALLOT]</span>
          </div>
        </div>

        {/* Physical Digital Ballot Paper Container */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-10 relative">
          <div className="border-b-2 border-ink pb-6 mb-8 flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 bg-canvas border border-wire/40 font-mono text-[10px] uppercase font-bold text-ink">
                  OFFICIAL BALLOT
                </span>
                <span className="font-mono text-[10px] text-ink-muted uppercase">
                  ID: {election.id}
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl text-ink uppercase tracking-tight">
                {election.title}
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-xl leading-relaxed">
                {isMulti
                  ? 'Instructions: Select one or more candidates below. Your ballot is RSA-2048 encrypted in your browser before submission.'
                  : 'Instructions: Select exactly one candidate below. Your ballot is RSA-2048 encrypted in your browser before submission.'}
              </p>
            </div>

            <div className="px-3 py-2 border-2 border-dashed border-ink bg-canvas flex flex-col items-center justify-center font-mono text-[10px] uppercase font-bold text-center leading-tight shrink-0">
              <span>{isMulti ? 'MULTI' : 'SINGLE'}</span>
              <span>CHOICE</span>
              <span>{selectedIds.length} SELECTED</span>
            </div>
          </div>

          {/* Candidate Ballot Rows */}
          <div className="space-y-4">
            {candidates.length > 0 ? (
              candidates.map((candidate: any, index: number) => {
                const isSelected = selectedIds.includes(candidate.id);
                return (
                  <div
                    key={candidate.id || index}
                    onClick={() => toggleCandidate(candidate.id)}
                    role={isMulti ? 'checkbox' : 'radio'}
                    aria-checked={isSelected}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleCandidate(candidate.id);
                      }
                    }}
                    className={`border-2 p-5 transition-all cursor-pointer select-none ${
                      isSelected
                        ? 'border-ink bg-zinc-100 shadow-brutal-sm -translate-x-0.5 -translate-y-0.5'
                        : 'border-wire-hairline bg-paper hover:border-ink hover:bg-canvas'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-7 h-7 border-2 border-ink flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isSelected ? 'bg-ink text-paper' : 'bg-paper'
                        }`}
                      >
                        {isSelected && <Check size={18} strokeWidth={3} />}
                      </div>

                      <div className="flex-grow flex flex-col gap-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                          <span className="font-display font-bold text-lg md:text-xl text-ink uppercase">
                            {candidate.name}
                          </span>
                          <span className="font-mono text-[11px] font-bold text-ink-muted uppercase">
                            {candidate.id}
                          </span>
                        </div>

                        {candidate.bio && (
                          <p className="font-sans text-xs md:text-sm text-ink-secondary leading-relaxed mt-1">
                            {candidate.bio}
                          </p>
                        )}

                        {isSelected && (
                          <div className="mt-2 pt-2 border-t border-wire-hairline/60 font-mono text-[11px] text-ink font-bold">
                            [BALLOT MARKED]
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-8 border-2 border-ink bg-canvas text-center">
                <p className="font-mono text-sm text-ink font-bold mb-1">NO CANDIDATES REGISTERED</p>
                <p className="font-sans text-xs text-ink-secondary">
                  No candidates have been added to this election yet.
                </p>
              </div>
            )}
          </div>

          <div className="mt-8 p-4 bg-canvas border border-wire-subtle flex items-start gap-3 text-xs font-mono text-ink-secondary">
            <ShieldAlert size={18} className="text-civic-amber shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>PRIVACY NOTICE:</strong> Your selection is encrypted client-side with the election&apos;s RSA-2048 public key and submitted with an anonymous single-use voting token.
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <BrutalistButton
            variant="secondary"
            size="lg"
            onClick={handleCancel}
            iconLeft={<ArrowLeft size={16} />}
          >
            RETURN TO REGISTRY
          </BrutalistButton>

          <BrutalistButton
            variant={selectedIds.length > 0 ? 'civic' : 'secondary'}
            size="lg"
            disabled={selectedIds.length === 0}
            onClick={handleContinue}
            iconRight={<ArrowRight size={16} />}
          >
            {selectedIds.length > 0 ? 'REVIEW OFFICIAL BALLOT' : 'SELECT AT LEAST ONE OPTION'}
          </BrutalistButton>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
