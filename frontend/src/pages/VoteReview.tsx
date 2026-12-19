// Ballot Review & Client-Side Cryptographic Sealing View.

import React, { useState } from 'react';
import { useNavigate, useParams, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useElection } from '../hooks/useElections';
import { voteApi } from '../api/elections';
import { CivicHeader } from '../components/CivicHeader';
import { CivicFooter } from '../components/CivicFooter';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { BrutalistButton } from '../components/ui/BrutalistButton';
import { ShieldAlert, ArrowLeft, Check, AlertTriangle } from 'lucide-react';
import JSEncrypt from 'jsencrypt';

/**
 * VoteReview component executing client-side RSA-2048 cryptographic sealing
 * and anonymous single-use token ballot submission.
 */
export const VoteReview: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const state = (location.state as any) || {};

  const { election, loading } = useElection(id || '');
  const { user } = useAuth();
  const [isCasting, setIsCasting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedCandidateId: string | undefined = state.selectedCandidate || state.candidate?.id;
  const selectedCandidateIds: string[] | undefined = Array.isArray(state.candidateIds)
    ? state.candidateIds
    : undefined;

  const isMulti = election?.type === 'MULTI_CHOICE' || (selectedCandidateIds && selectedCandidateIds.length > 0);
  const candidate =
    election?.candidates?.find((c: any) => c.id === selectedCandidateId) || state.candidate;
  const multiCandidates: any[] = selectedCandidateIds
    ? selectedCandidateIds
        .map(cid => election?.candidates?.find((c: any) => c.id === cid) || state.candidates?.find((c: any) => c.id === cid))
        .filter(Boolean)
    : [];

  const hasSelection = isMulti ? multiCandidates.length > 0 : Boolean(candidate?.id);

  const handleCastVote = async () => {
    setIsCasting(true);
    setError(null);

    try {
      if (!user) throw new Error('User not authenticated');
      if (!id) throw new Error('Election ID is required');
      if (!hasSelection) throw new Error('Please return to the ballot and make a selection.');

      const publicKey = election?.publicKey || state.election?.publicKey;
      if (!publicKey) {
        throw new Error('Election public key is unavailable. Ballot cannot be sealed.');
      }

      const tokenRes = await voteApi.requestToken(user, id);
      const token = tokenRes.token;

      const payload = isMulti
        ? JSON.stringify({ candidateIds: multiCandidates.map((c: any) => c.id) })
        : JSON.stringify({ candidateId: candidate.id });

      const encryptor = new JSEncrypt();
      encryptor.setPublicKey(publicKey);
      const encryptedPayload = encryptor.encrypt(payload);
      if (!encryptedPayload) {
        throw new Error('RSA-2048 ballot encryption failed. Ballot was not transmitted.');
      }

      const submitRes = await voteApi.submit(id, token, encryptedPayload);

      navigate(`/voter/receipt/${id}`, {
        state: {
          receiptId: submitRes.receipt,
          electionTitle: election?.title || state.election?.title || 'Election Ballot',
          candidate: isMulti ? undefined : candidate,
        },
      });
    } catch (err: any) {
      setError(err?.error || err?.message || 'An error occurred during cryptographic submission.');
      setIsCasting(false);
    }
  };

  if (loading && !state.candidate && !state.candidateIds) {
    return (
      <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans mobile-page">
        <CivicHeader />
        <main className="max-w-3xl mx-auto px-4 md:px-8 py-16 w-full flex-grow">
          <div className="bg-paper border-2 border-ink shadow-brutal p-8 text-center font-mono text-sm">
            LOADING ELECTION RECORD...
          </div>
        </main>
        <CivicFooter />
        <MobileBottomNav role="voter" />
      </div>
    );
  }

  if (!hasSelection) {
    return (
      <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans mobile-page">
        <CivicHeader currentElectionTitle={election?.title} />
        <main className="max-w-3xl mx-auto px-4 md:px-8 py-16 w-full flex-grow">
          <div className="bg-paper border-2 border-ink shadow-brutal p-8 space-y-5">
            <div className="flex items-center gap-2 text-civic-amber font-mono text-xs font-bold uppercase">
              <AlertTriangle size={18} />
              <span>No Ballot Selection Found</span>
            </div>
            <h1 className="font-display font-extrabold text-2xl uppercase text-ink">
              Return to Ballot to Review
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Your unsubmitted selection is kept only in browser memory for privacy and is cleared if this page is refreshed. Please return to the ballot to select your choice.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to={id ? `/voter/ballot/${id}` : '/voter/elections'}>
                <BrutalistButton variant="civic" size="md" iconLeft={<ArrowLeft size={16} />}>
                  RETURN TO BALLOT
                </BrutalistButton>
              </Link>
              <Link to="/voter/elections">
                <BrutalistButton variant="secondary" size="md">
                  ALL ELECTIONS
                </BrutalistButton>
              </Link>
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
      <CivicHeader currentElectionTitle={election?.title || state.election?.title} />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Step Indicator Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-ink pb-4">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-ink text-paper px-2.5 py-1 font-bold">
              STEP 02 / 03
            </span>
            <span className="font-bold text-ink uppercase">
              CRYPTOGRAPHIC REVIEW
            </span>
          </div>
          <div className="font-mono text-xs text-civic-amber font-bold flex items-center gap-1.5">
            <AlertTriangle size={14} />
            <span>FINAL SUBMISSION STAGE</span>
          </div>
        </div>

        {/* Solemn Review Document */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-10 space-y-6">
          <div className="border-b-2 border-ink pb-4">
            <span className="font-mono text-xs text-ink-muted uppercase tracking-widest block mb-1">
              REVIEW OF RECORDED SELECTION
            </span>
            <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase text-ink tracking-tight">
              {election?.title || state.election?.title || 'Election Ballot'}
            </h1>
          </div>

          {/* Selected Candidate(s) */}
          <div className="p-6 bg-canvas border-2 border-ink space-y-3">
            <span className="font-mono text-[10px] text-ink-muted uppercase tracking-widest block">
              {isMulti ? `SELECTED OPTIONS (${multiCandidates.length}):` : 'RECORDED BALLOT SELECTION:'}
            </span>
            {isMulti ? (
              <div className="space-y-2">
                {multiCandidates.map((item: any) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-paper border border-wire-subtle"
                  >
                    <h2 className="font-display font-extrabold text-lg text-ink uppercase">
                      {item.name}
                    </h2>
                    <div className="font-mono text-xs text-ink-muted font-bold">
                      [{item.id}]
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-display font-extrabold text-2xl text-ink uppercase">
                    {candidate.name}
                  </h2>
                  {candidate.bio && (
                    <p className="font-sans text-xs text-ink-secondary mt-1">{candidate.bio}</p>
                  )}
                </div>
                <div className="p-2 border border-wire/30 bg-paper font-mono text-xs text-ink font-bold shrink-0">
                  [{candidate.id}]
                </div>
              </div>
            )}
          </div>

          {/* Irreversibility Warning */}
          <div className="p-4 border-2 border-civic-red bg-red-50/50 flex items-start gap-3">
            <ShieldAlert size={20} className="text-civic-red shrink-0 mt-0.5" />
            <div className="text-xs font-mono text-ink leading-relaxed">
              <span className="font-bold uppercase block text-civic-red mb-1">
                IRREVERSIBLE CIVIC ACTION:
              </span>
              Submitting this ballot seals your choice with the election&apos;s RSA-2048 public key and submits it using an anonymous single-use token. Once recorded, your ballot cannot be altered, canceled, or re-voted.
            </div>
          </div>

          {/* Pre-submission Checklist */}
          <div className="space-y-2 font-mono text-xs border-t border-wire-hairline pt-4">
            <div className="flex items-center justify-between text-ink-secondary">
              <span>CLIENT ENCRYPTION:</span>
              <span className="text-ink font-bold">
                {(election?.publicKey || state.election?.publicKey) ? 'RSA-2048 KEY READY' : 'MISSING KEY'}
              </span>
            </div>
            <div className="flex items-center justify-between text-ink-secondary">
              <span>SUBMISSION TOKEN:</span>
              <span className="text-ink font-bold">SINGLE-USE (ISSUED ON CONFIRM)</span>
            </div>
            <div className="flex items-center justify-between text-ink-secondary">
              <span>RECEIPT FORMAT:</span>
              <span className="text-ink font-bold">SHA-256 OF CIPHERTEXT</span>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border-2 border-civic-red font-mono text-xs text-civic-red font-bold">
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="pt-4 border-t-2 border-ink flex flex-col sm:flex-row items-center justify-between gap-4">
            <BrutalistButton
              variant="secondary"
              size="lg"
              onClick={() => navigate(id ? `/voter/ballot/${id}` : -1 as any)}
              iconLeft={<ArrowLeft size={16} />}
              disabled={isCasting}
            >
              CHANGE SELECTION
            </BrutalistButton>

            <BrutalistButton
              variant="civic"
              size="lg"
              className="w-full sm:w-auto"
              onClick={handleCastVote}
              isLoading={isCasting}
              iconRight={<Check size={18} strokeWidth={3} />}
            >
              {isCasting ? 'SEALING & CASTING BALLOT...' : 'CONFIRM & CAST VOTE NOW'}
            </BrutalistButton>
          </div>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
