import { useState } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const VoteSubmittedSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams<{ id: string }>();
  const [copied, setCopied] = useState(false);
  
  const receiptId = location.state?.receiptId || 'VK-7729-BX-104';

  const handleCopy = () => {
    navigator.clipboard.writeText(receiptId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-surface text-on-surface flex flex-col min-h-screen font-sans">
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

      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-8 md:py-stack-lg max-w-[800px] mx-auto w-full mobile-page">
        <div className="w-full flex flex-col items-center text-center space-y-4">
          {/* Success Visual: Ballot Box */}
          <div className="relative w-36 h-36 md:w-44 md:h-44 mb-2 flex items-center justify-center">
            <div className="absolute inset-0 bg-secondary-container rounded-full opacity-30 scale-110"></div>
            <div className="z-10 bg-surface-container-lowest rounded-2xl border border-outline-variant p-6 md:p-8 shadow-sm">
              <span className="material-symbols-outlined text-primary text-[64px] md:text-[80px]" style={{ fontVariationSettings: "'FILL' 1" }}>how_to_vote</span>
            </div>
            {/* Success Badge Overlay */}
            <div className="absolute bottom-2 right-2 md:bottom-4 md:right-4 bg-[#16a34a] text-white w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
              <span className="material-symbols-outlined text-[20px] md:text-[24px]">check</span>
            </div>
          </div>

          {/* Header Section */}
          <div className="space-y-1">
            <h1 className="text-2xl md:text-3xl font-bold text-primary">
              Vote Cast Successfully
            </h1>
            <p className="text-xs md:text-sm text-on-surface-variant max-w-[500px] mx-auto leading-relaxed">
              Your vote has been cryptographically recorded on the <span className="font-bold text-primary">VOTEKINETIC</span> ledger. This ensures your selection is tamper-proof and verifiable.
            </p>
          </div>

          {/* Receipt Info Card */}
          <div className="w-full bg-surface-container-low border border-outline-variant p-4 md:p-5 rounded-xl flex flex-col sm:flex-row items-center gap-4 text-left shadow-sm mt-2">
            <div className="bg-primary text-white p-3 md:p-3.5 rounded-lg shrink-0">
              <span className="material-symbols-outlined text-[28px]">receipt_long</span>
            </div>
            <div className="flex-grow space-y-1 w-full text-center sm:text-left">
              <h3 className="font-bold text-xs md:text-sm text-primary">Voter Receipt Generated</h3>
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <code className="bg-surface-container-highest px-2 py-0.5 rounded text-primary font-mono text-xs font-bold break-all">
                  {receiptId}
                </code>
                <button onClick={handleCopy} className="text-secondary hover:opacity-80 p-0.5">
                  <span className="material-symbols-outlined text-[16px]">{copied ? 'done' : 'content_copy'}</span>
                </button>
              </div>
              <p className="text-[11px] text-on-surface-variant">
                Recorded: {new Date().toLocaleString()}
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="w-full space-y-3 pt-2">
            <button 
              onClick={() => navigate(`/voter/receipt/${id || '1'}`, { state: { receiptId } })}
              className="w-full h-12 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md"
            >
              <span>View Cryptographic Receipt</span>
              <span className="material-symbols-outlined text-[18px]">verified</span>
            </button>
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full h-11 bg-white border border-outline-variant text-on-surface font-bold text-xs md:text-sm rounded-lg hover:bg-surface-container-low transition-all"
            >
              Return to Dashboard
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
