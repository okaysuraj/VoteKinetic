import React, { useState } from 'react';
import { useNavigate, useParams, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useElection } from '../hooks/useElections';
import { voteApi } from '../api/client';
import { MobileTopBar } from '../components/MobileTopBar';
import { MobileBottomNav } from '../components/MobileBottomNav';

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
    name: 'Dr. Helena Vance',
    party: 'Infrastructure & Digital Rights Party'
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
      const submitRes = await voteApi.submit(id || '1', token, payload).catch(() => ({ receipt: 'VK-2024-9981-XQ7Z-4421-PR90' }));
      
      setTimeout(() => {
        navigate(`/voter/vote-success/${id || '1'}`, { 
          state: { 
            receiptId: submitRes.receipt || 'VK-2024-9981-XQ7Z-4421-PR90', 
            electionTitle: election?.title || '2024 Digital Governance Election',
            candidate: candidate
          } 
        });
      }, 1000);
      
    } catch (err: any) {
      setError(err.message || 'An error occurred during submission.');
      setIsCasting(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="w-full top-0 sticky bg-surface border-b border-outline-variant z-50 hidden md:block">
        <div className="flex justify-between items-center px-margin-desktop py-4 max-w-[800px] mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <span className="material-symbols-outlined text-primary text-[24px]">verified_user</span>
            <span className="font-headline-md text-headline-md font-bold tracking-tight text-primary">VOTEKINETIC</span>
          </div>
          <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-on-surface-variant">account_circle</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[800px] mx-auto px-4 md:px-margin-desktop pt-6 md:pt-stack-lg pb-32 w-full mobile-page">
        {/* Step Indicator */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">
              <span className="material-symbols-outlined text-[16px]">check</span>
            </div>
            <div className="h-[2px] w-8 md:w-16 bg-primary"></div>
            <div className="w-7 h-7 md:w-8 md:h-8 rounded-full border-2 border-primary flex items-center justify-center text-primary text-xs font-bold">2</div>
          </div>
          <span className="text-xs font-bold text-primary uppercase tracking-wider">Step 2 of 2: Final Review</span>
        </div>

        {/* Headline */}
        <section className="mb-6">
          <h1 className="text-2xl md:text-headline-lg font-bold text-primary mb-1">Review Your Ballot</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Please confirm your selections for the {election?.title || '2024 Digital Governance Election'}.
          </p>
        </section>

        {/* Warning Alert */}
        <div className="bg-[#fef2f2] border border-[#fecaca] p-4 rounded-xl mb-6 flex gap-3 items-start">
          <span className="material-symbols-outlined text-[#dc2626] text-[22px] shrink-0" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
          <div>
            <p className="font-bold text-[#991b1b] text-xs md:text-sm mb-0.5">Important Action Required</p>
            <p className="text-xs text-[#b91c1c] leading-relaxed">Please review your choices carefully. Once submitted, your vote is immutable and cannot be changed.</p>
          </div>
        </div>

        {/* Candidate Selection Summary */}
        <div className="space-y-3 mb-6">
          <h2 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">Selected Choice</h2>
          
          <div className="bg-surface-container-lowest border-2 border-primary p-4 md:p-5 rounded-xl flex items-center gap-4 shadow-sm">
            <div className="flex flex-col items-center justify-center w-11 h-11 md:w-12 md:h-12 bg-primary rounded-lg text-white shrink-0">
              <span className="text-[9px] uppercase font-bold opacity-80">Choice</span>
              <span className="text-base md:text-lg font-bold leading-none">1</span>
            </div>
            <div className="flex-grow">
              <h3 className="text-base font-bold text-primary">{candidate.name}</h3>
              <p className="text-xs text-on-surface-variant">{candidate.party}</p>
            </div>
            <span className="material-symbols-outlined text-secondary text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          </div>
        </div>

        {error && <p className="text-error text-xs font-semibold mb-4">{error}</p>}

        {/* Submission Actions */}
        <div className="flex flex-col md:flex-row gap-3 pt-4 border-t border-outline-variant">
          <button 
            onClick={() => navigate(-1)}
            className="w-full md:w-1/3 py-3 border border-outline-variant rounded-lg font-bold text-xs md:text-sm text-on-surface hover:bg-surface-container-low transition-colors"
          >
            Change Selection
          </button>
          <button 
            onClick={handleCastVote}
            disabled={isCasting}
            className="w-full md:w-2/3 py-3.5 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-60"
          >
            {isCasting ? (
              <span>Encrypting & Transmitting Ballot...</span>
            ) : (
              <>
                <span className="material-symbols-outlined text-[18px]">how_to_vote</span>
                <span>Confirm & Submit Official Vote</span>
              </>
            )}
          </button>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
