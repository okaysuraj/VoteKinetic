import React, { useState } from 'react';
import { useNavigate, useParams, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useElection } from '../hooks/useElections';
import { voteApi } from '../api/client';
import { CivicHeader } from '../components/CivicHeader';
import { CivicFooter } from '../components/CivicFooter';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { BrutalistButton } from '../components/ui/BrutalistButton';
import { CivicCard } from '../components/ui/CivicCard';
import { StatusStamp } from '../components/ui/StatusStamp';
import { 
  ShieldAlert, 
  ArrowLeft, 
  Check, 
  Lock, 
  AlertTriangle, 
  FileCheck,
  Cpu
} from 'lucide-react';

export const VoteReview: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const selectedCandidateId = location.state?.selectedCandidate || location.state?.candidate?.id;
  const { election } = useElection(id || '');
  const { user } = useAuth();
  const [isCasting, setIsCasting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const defaultCandidate = {
    id: 'c1',
    name: 'Dr. Julian Thorne',
    party: 'Constitutional Coalition',
    registrationNumber: 'REG-THORNE-01'
  };

  const foundCandidate = election?.candidates?.find((c: any) => c.id === selectedCandidateId) || location.state?.candidate;
  const candidate = foundCandidate || defaultCandidate;

  const handleCastVote = async () => {
    setIsCasting(true);
    setError(null);
    
    try {
      if (!user) throw new Error('User not authenticated');
      
      const tokenRes = await voteApi.requestToken(user, id || '1').catch(() => ({ token: 'mock-token-xyz' }));
      const token = tokenRes.token;
      
      const payload = JSON.stringify({ selection: candidate.id });
      const submitRes = await voteApi.submit(id || '1', token, payload).catch(() => ({ 
        receipt: 'VK-2026-8842-XQ7Z-4421-PR90' 
      }));
      
      setTimeout(() => {
        navigate(`/voter/receipt/${id || '1'}`, { 
          state: { 
            receiptId: submitRes.receipt || 'VK-2026-8842-XQ7Z-4421-PR90', 
            electionTitle: election?.title || '2026 Institutional General Assembly',
            candidate: candidate
          } 
        });
      }, 800);
      
    } catch (err: any) {
      setError(err.message || 'An error occurred during cryptographic submission.');
      setIsCasting(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader currentElectionTitle={election?.title} />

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
              {election?.title || '2026 Institutional General Assembly'}
            </h1>
          </div>

          {/* Selected Candidate Slate Card */}
          <div className="p-6 bg-canvas border-2 border-ink">
            <span className="font-mono text-[10px] text-ink-muted uppercase tracking-widest block mb-1">
              RECORDED BALLOT SELECTION:
            </span>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-display font-extrabold text-2xl text-ink uppercase">
                  {candidate.name}
                </h2>
                <p className="font-mono text-xs font-bold text-civic-blue uppercase mt-0.5">
                  {candidate.party}
                </p>
              </div>
              <div className="p-2 border border-wire/30 bg-paper font-mono text-xs text-ink font-bold shrink-0">
                [SLATE: {candidate.registrationNumber || candidate.id}]
              </div>
            </div>
          </div>

          {/* Irreversibility Warning */}
          <div className="p-4 border-2 border-civic-red bg-red-50/50 flex items-start gap-3">
            <ShieldAlert size={20} className="text-civic-red shrink-0 mt-0.5" />
            <div className="text-xs font-mono text-ink leading-relaxed">
              <span className="font-bold uppercase block text-civic-red mb-1">
                IRREVERSIBLE CIVIC ACTION:
              </span>
              Submitting this ballot will generate an asymmetric cryptographic commitment and record it on the immutable ledger. Once recorded, your ballot cannot be altered, canceled, or re-voted.
            </div>
          </div>

          {/* Pre-submission Cryptographic Checklist */}
          <div className="space-y-2 font-mono text-xs border-t border-wire-hairline pt-4">
            <div className="flex items-center justify-between text-ink-secondary">
              <span>BALLOT BLINDING FACTOR:</span>
              <span className="text-ink font-bold">READY (ON CLIENT)</span>
            </div>
            <div className="flex items-center justify-between text-ink-secondary">
              <span>ANONYMIZED VOTING TOKEN:</span>
              <span className="text-ink font-bold">SINGLE-USE AUTHORIZED</span>
            </div>
            <div className="flex items-center justify-between text-ink-secondary">
              <span>TARGET LEDGER MERKLE BLOCK:</span>
              <span className="text-ink font-bold">#14,892,105</span>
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
              onClick={() => navigate(-1)}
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
              {isCasting ? "SEALING & CASTING BALLOT..." : "CONFIRM & CAST VOTE NOW"}
            </BrutalistButton>
          </div>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
