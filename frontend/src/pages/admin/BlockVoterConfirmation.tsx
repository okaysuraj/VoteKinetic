import { useNavigate, useParams } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const BlockVoterConfirmation = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const handleConfirmBlock = () => {
    alert(`Access permanently restricted for voter ${id || 'VK-4511-Y'}. Audit record created.`);
    navigate('/admin/voters');
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'close', onClick: () => navigate('/admin/voters') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/admin/voters')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow flex items-center justify-center px-4 py-8 md:py-12 mobile-page">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-md w-full p-6 md:p-8 shadow-sm space-y-5">
          <div className="flex justify-center">
            <div className="w-12 h-12 rounded-xl bg-[#fee2e2] text-[#dc2626] flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]">block</span>
            </div>
          </div>

          <div className="text-center space-y-1">
            <h2 className="text-xl md:text-2xl font-bold text-primary">Restrict Voter Access</h2>
            <p className="text-xs text-on-surface-variant font-mono">
              Target ID: <span className="font-bold text-primary">{id || 'VK-4511-Y'}</span>
            </p>
          </div>

          <p className="text-xs text-on-surface-variant text-center leading-relaxed">
            You are about to forcibly restrict this voter's credentials. All active sessions will be revoked.
          </p>

          <div className="space-y-2 pt-2">
            <button 
              onClick={handleConfirmBlock}
              className="w-full h-11 bg-[#dc2626] text-white font-bold text-xs rounded-lg hover:bg-[#b91c1c] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Confirm & Revoke Credentials</span>
              <span className="material-symbols-outlined text-[16px]">block</span>
            </button>
            <button 
              onClick={() => navigate('/admin/voters')}
              className="w-full h-10 bg-white border border-outline-variant text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
