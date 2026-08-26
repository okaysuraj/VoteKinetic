import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ElectionRulesInstructions = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-headline-md font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-primary">account_circle</button>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-wider mb-2">
            <span className="material-symbols-outlined text-[14px]">gavel</span>
            <span>Official Election Protocols</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Voting Rules & Protocols</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Please review the governing rules and requirements before proceeding to the digital ballot.
          </p>
        </div>

        {/* Rules Accordions / Cards */}
        <div className="space-y-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-2">
            <div className="flex items-center gap-2.5 text-primary font-bold text-sm">
              <span className="material-symbols-outlined text-secondary text-[20px]">verified_user</span>
              <h3>1. Voter Authentication</h3>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed pl-7">
              Each voter must authenticate with institutional Level 4 credentials. Multiple votes from the same citizen token are cryptographically prevented.
            </p>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-2">
            <div className="flex items-center gap-2.5 text-primary font-bold text-sm">
              <span className="material-symbols-outlined text-secondary text-[20px]">lock</span>
              <h3>2. Ballot Secrecy & Immutability</h3>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed pl-7">
              Your voting choices are encrypted with zero-knowledge cryptography before leaving your browser. Once committed to the distributed ledger, selections cannot be changed or recalled.
            </p>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-2">
            <div className="flex items-center gap-2.5 text-primary font-bold text-sm">
              <span className="material-symbols-outlined text-secondary text-[20px]">receipt_long</span>
              <h3>3. Cryptographic Receipt</h3>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed pl-7">
              Upon successful ballot casting, an official receipt hash is generated. Keep this receipt to verify your vote in the public ledger audit.
            </p>
          </div>
        </div>

        {/* Agreement Declaration */}
        <div className="p-4 bg-surface-container-low border border-outline-variant rounded-xl flex items-start gap-3">
          <input 
            type="checkbox" 
            id="rules-agree"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary shrink-0 cursor-pointer"
          />
          <label htmlFor="rules-agree" className="text-xs text-on-surface leading-relaxed cursor-pointer select-none">
            I declare under penalty of perjury that I am the authorized voter and I have read and agree to all election protocols.
          </label>
        </div>

        {/* Action Button */}
        <button 
          onClick={() => navigate(id ? `/voter/ballot/${id}` : '/voter/elections')}
          disabled={!agreed}
          className={`w-full h-12 rounded-lg font-bold text-xs md:text-sm transition-all flex items-center justify-center gap-2 shadow-md ${
            agreed 
              ? 'bg-primary text-white hover:bg-secondary active:scale-[0.98]' 
              : 'bg-surface-container-high text-on-surface-variant opacity-50 cursor-not-allowed'
          }`}
        >
          <span>Continue to Ballot Selection</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </button>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
