import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const VoteConfirmationWarning = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      navigate(id ? `/voter/vote-success/${id}` : '/voter/vote-success/1');
    }, 1500);
  };

  return (
    <div className="bg-surface text-on-surface font-body-md min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopAppBar */}
      <header className="w-full top-0 sticky bg-surface border-b border-outline-variant z-50 hidden md:block">
        <div className="flex justify-between items-center px-margin-desktop py-4 max-w-[800px] mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <span className="material-symbols-outlined text-primary text-[24px]">verified_user</span>
            <span className="font-headline-md text-headline-md font-bold tracking-tight text-primary">VOTEKINETIC</span>
          </div>
          <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-primary">account_circle</button>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex items-center justify-center px-4 py-8 md:py-stack-lg mobile-page">
        <div className="bg-surface-container-lowest w-full max-w-[480px] rounded-xl border border-outline-variant overflow-hidden flex flex-col shadow-lg">
          {/* Modal Header */}
          <div className="p-6 text-center bg-surface-container-low border-b border-outline-variant">
            <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow">
              <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
            </div>
            <h1 className="text-2xl font-bold text-primary mb-2">Cast Your Final Ballot?</h1>
            <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
              You are about to cryptographically sign and submit your vote. This action is irreversible.
            </p>
          </div>

          {/* Modal Body: Verification Checklist */}
          <div className="p-6 space-y-4">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 space-y-3">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                <div>
                  <h3 className="font-bold text-xs text-on-surface">Digital Signature Ready</h3>
                  <p className="text-[11px] text-on-surface-variant">Authenticated with your sovereign key.</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                <div>
                  <h3 className="font-bold text-xs text-on-surface">End-to-End Encryption</h3>
                  <p className="text-[11px] text-on-surface-variant">Choices are anonymized and hashed on the ledger.</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2 pt-2">
              <button 
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full h-12 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-60"
              >
                {isSubmitting ? (
                  <span>Recording on Distributed Ledger...</span>
                ) : (
                  <>
                    <span>Confirm & Cast Vote</span>
                    <span className="material-symbols-outlined text-[18px]">how_to_vote</span>
                  </>
                )}
              </button>
              <button 
                onClick={() => navigate(-1)}
                className="w-full h-11 bg-white border border-outline-variant text-on-surface font-bold text-xs md:text-sm rounded-lg hover:bg-surface-container-low transition-colors"
              >
                Return to Ballot
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
