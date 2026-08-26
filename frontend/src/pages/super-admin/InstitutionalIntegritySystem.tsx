import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const InstitutionalIntegritySystem = () => {
  const navigate = useNavigate();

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
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/super-admin')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/super-admin')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Institutional Integrity System</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Manage and enforce cryptographic integrity checks across all sovereign election instances.
          </p>
        </div>

        {/* Integrity Check Bento */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-[#166534] text-[28px]">verified_user</span>
              <div>
                <h3 className="font-bold text-sm md:text-base text-primary">Merkle Tree Ledger Integrity</h3>
                <p className="text-xs text-on-surface-variant">Continuous cross-shard proof reconciliation</p>
              </div>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#dcfce7] text-[#166534] text-[10px] font-bold uppercase">
              100% VALID
            </span>
          </div>

          <div className="border-t border-outline-variant/40 pt-3 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Active Shards Verified</span>
              <span className="font-bold text-primary font-mono">1,024 / 1,024</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Last Full Reconciliation</span>
              <span className="font-bold text-primary">45 seconds ago</span>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="super-admin" />
    </div>
  );
};
