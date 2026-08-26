import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { MobileTopBar } from '../components/MobileTopBar';
import { MobileBottomNav } from '../components/MobileBottomNav';

export const VoteReceipt: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [toastVisible, setToastVisible] = useState(false);
  const receiptId = location.state?.receiptId || 'VK-8842-X-99';
  const electionTitle = location.state?.electionTitle || '2024 Federal General Assembly';

  const handleCopy = () => {
    navigator.clipboard.writeText(receiptId).then(() => {
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 2000);
    });
  };

  const handlePrint = () => {
    window.print();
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
      <header className="w-full top-0 bg-surface border-b border-outline-variant z-50 sticky hidden md:block no-print">
        <div className="flex justify-between items-center w-full px-margin-desktop py-4 max-w-[800px] mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <span className="material-symbols-outlined text-primary text-[24px]">verified_user</span>
            <span className="font-headline-md text-headline-md font-bold tracking-tight text-primary uppercase">VOTEKINETIC</span>
          </div>
          <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-on-surface-variant">account_circle</button>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col items-center px-4 md:px-margin-desktop py-6 md:py-stack-lg mobile-page w-full">
        <div className="w-full max-w-[600px] flex flex-col gap-6">
          {/* Success Status */}
          <div className="flex flex-col items-center text-center gap-2 no-print">
            <div className="w-14 h-14 md:w-16 md:h-16 bg-[#dcfce7] rounded-full flex items-center justify-center text-[#166534] mb-1">
              <span className="material-symbols-outlined text-[36px] md:text-[40px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Vote Cast Successfully</h1>
            <p className="text-xs md:text-sm text-on-surface-variant">Your ballot has been encrypted and recorded on the ledger.</p>
          </div>

          {/* Receipt Document Card */}
          <div className="bg-surface-container-lowest border border-outline-variant p-6 md:p-10 rounded-xl shadow-sm flex flex-col gap-6 relative">
            {/* Header Info */}
            <div className="flex flex-col md:flex-row justify-between items-start gap-4 border-b border-outline-variant pb-4">
              <div>
                <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Election Name</span>
                <p className="font-bold text-sm md:text-base text-primary">{electionTitle}</p>
              </div>
              <div className="md:text-right">
                <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Timestamp</span>
                <p className="text-xs md:text-sm font-semibold text-on-surface">{new Date().toLocaleString()}</p>
              </div>
            </div>

            {/* Main IDs */}
            <div className="flex flex-col gap-4">
              <div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/40">
                <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Cryptographic Receipt ID</span>
                <div className="flex justify-between items-center gap-2">
                  <code className="font-mono text-sm md:text-base text-primary font-bold break-all">{receiptId}</code>
                  <button onClick={handleCopy} className="p-1 text-on-surface-variant hover:text-primary no-print" title="Copy to clipboard">
                    <span className="material-symbols-outlined text-[18px]">{toastVisible ? 'done' : 'content_copy'}</span>
                  </button>
                </div>
              </div>

              <div className="bg-surface-container-low p-4 rounded-lg border border-outline-variant/40">
                <span className="text-[11px] font-bold text-on-surface-variant uppercase tracking-wider block mb-1">Block Height / Hash</span>
                <div className="flex justify-between items-center">
                  <code className="font-mono text-xs text-on-surface font-semibold truncate">#14,892,104 • 0x8a92...b4f1</code>
                  <span className="material-symbols-outlined text-secondary text-[18px]">lock</span>
                </div>
              </div>
            </div>

            {/* QR Verification Placeholder */}
            <div className="flex flex-col items-center pt-2 text-center">
              <div className="w-28 h-28 bg-surface-container p-3 rounded-xl border border-outline-variant flex items-center justify-center mb-2">
                <span className="material-symbols-outlined text-[54px] text-primary">qr_code_2</span>
              </div>
              <p className="text-[11px] text-on-surface-variant">Scan QR code to independently verify block inclusion.</p>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-outline-variant no-print">
              <button 
                onClick={handlePrint}
                className="w-full sm:w-1/2 py-3 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">print</span>
                <span>Print Official Record</span>
              </button>
              <button 
                onClick={() => navigate('/dashboard')}
                className="w-full sm:w-1/2 py-3 border border-outline-variant text-on-surface font-bold text-xs md:text-sm rounded-lg hover:bg-surface-container-low transition-colors flex items-center justify-center gap-2"
              >
                <span>Return to Dashboard</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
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
