import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const VotingTokenIssued = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const tokenHash = '0x7F4A...B92D...8E11...F6C4...90A2';

  const handleCopy = () => {
    navigator.clipboard.writeText(tokenHash);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
      <header className="w-full bg-surface border-b border-outline-variant py-4 px-6 md:px-10 sticky top-0 z-50 hidden md:block">
        <div className="max-w-[1440px] mx-auto flex justify-between items-center">
          <div className="text-headline-md font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-on-surface-variant">account_circle</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-8 md:py-10 mobile-page">
        <div className="max-w-[640px] w-full flex flex-col gap-6">
          {/* Header Visual */}
          <div className="flex flex-col items-center text-center gap-2">
            <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-secondary-container/20 text-secondary flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-[28px] md:text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Voting Token Issued</h1>
            <p className="text-xs md:text-sm text-on-surface-variant max-w-md leading-relaxed">
              Your cryptographic identity has been verified. A secure session token has been generated and linked to your citizen record for this election cycle.
            </p>
          </div>

          {/* Token Container Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 md:p-6 shadow-sm">
            {/* Status Top Row */}
            <div className="flex justify-between items-center border-b border-outline-variant/60 pb-3 mb-4">
              <div>
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-0.5">Credential Status</p>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
                  <span className="text-xs md:text-sm font-bold text-primary">Active Session Identity</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-0.5">Expires in</p>
                <span className="font-mono text-xs md:text-sm font-bold text-primary">14:59:42</span>
              </div>
            </div>

            {/* Active Session Token Box */}
            <div className="mb-4">
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1.5">Active Session Token</p>
              <div className="bg-surface-container-low p-3 rounded-lg border border-outline-variant flex items-center justify-between">
                <code className="font-mono text-xs md:text-sm font-bold text-primary tracking-wide break-all">{tokenHash}</code>
                <button 
                  onClick={handleCopy}
                  className="p-1 rounded bg-white border border-outline-variant text-on-surface-variant hover:text-primary transition-colors shrink-0 ml-2"
                >
                  <span className={`material-symbols-outlined text-[16px] ${copied ? 'text-green-600' : ''}`}>
                    {copied ? 'check' : 'content_copy'}
                  </span>
                </button>
              </div>
            </div>

            {/* Action CTA */}
            <button 
              onClick={() => navigate(id ? `/voter/ballot/${id}` : '/voter/elections')}
              className="w-full h-12 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md"
            >
              <span>Enter Electronic Ballot</span>
              <span className="material-symbols-outlined text-[18px]">how_to_vote</span>
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
