import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const CreateElectionPreview = () => {
  const navigate = useNavigate();
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleLaunch = () => {
    setShowConfirmModal(true);
  };

  const handleConfirmLaunch = () => {
    setShowConfirmModal(false);
    alert('Election Launched & Written to Immutable Ledger Successfully!');
    navigate('/admin/dashboard');
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'close', onClick: () => navigate('/admin/dashboard') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/admin/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-10 flex flex-col gap-6 mobile-page">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-secondary mb-1 block">
            STEP 6 OF 6
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Final Review & Deployment</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Verify all parameters before signing and deploying the smart ballot contract to the ledger.
          </p>
        </div>

        {/* Summary Bento Cards */}
        <div className="space-y-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
            <h3 className="text-xs font-bold text-secondary uppercase tracking-wider">Election Metadata</h3>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between border-b border-outline-variant/40 pb-2">
                <span className="text-on-surface-variant">Title</span>
                <span className="font-bold text-primary">2024 Presidential Primary</span>
              </div>
              <div className="flex justify-between border-b border-outline-variant/40 pb-2">
                <span className="text-on-surface-variant">Voting Model</span>
                <span className="font-bold text-primary">Ranked Choice (Instant Runoff)</span>
              </div>
              <div className="flex justify-between border-b border-outline-variant/40 pb-2">
                <span className="text-on-surface-variant">Window</span>
                <span className="font-bold text-primary">Nov 05, 08:00 EST — Nov 06, 20:00 EST</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Security Protocol</span>
                <span className="font-bold text-primary">AES-256 / Groth16 ZKP Active</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Action Buttons */}
        <div className="flex justify-between items-center pt-2">
          <button 
            type="button" 
            onClick={() => navigate('/admin/create-election/step-5')}
            className="px-5 py-2.5 border border-outline-variant bg-white text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low transition-colors"
          >
            Back
          </button>
          <button 
            type="button" 
            onClick={handleLaunch}
            className="px-8 py-3 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary active:scale-95 transition-all flex items-center gap-2 shadow-md"
          >
            <span className="material-symbols-outlined text-[18px]">rocket_launch</span>
            <span>Deploy & Sign Election</span>
          </button>
        </div>

        {/* Modal */}
        {showConfirmModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-sm w-full p-6 shadow-xl space-y-4 text-center">
              <span className="material-symbols-outlined text-primary text-[44px]">verified</span>
              <h2 className="text-lg font-bold text-primary">Deploy to Ledger?</h2>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                This will deploy the election instance onto the distributed network nodes. This action cannot be reverted.
              </p>
              <div className="flex gap-2 pt-2">
                <button 
                  onClick={() => setShowConfirmModal(false)}
                  className="w-1/2 py-2.5 border border-outline-variant text-on-surface font-bold text-xs rounded-lg"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleConfirmLaunch}
                  className="w-1/2 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary"
                >
                  Confirm Deploy
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
