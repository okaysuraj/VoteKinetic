import { useNavigate, useParams, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const OrganizationDetailsSuperAdmin = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'credit_card', onClick: () => navigate(`/super-admin/orgs/${id || '1'}/billing`) },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/super-admin')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/super-admin/orgs')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-secondary mb-1 block">
            ORGANIZATION PROFILE
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">State Election Board</h1>
          <p className="text-xs text-on-surface-variant font-mono">Org ID: #{id || 'ORG-9921-X'}</p>
        </div>

        {/* Bento Metrics */}
        <div className="grid grid-cols-2 gap-3.5">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">NODE CLUSTERS</span>
            <p className="text-xl md:text-2xl font-black text-primary mt-1">42 Nodes</p>
            <span className="text-[10px] text-[#16a34a] font-bold">100% Operational</span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">REGISTERED</span>
            <p className="text-xl md:text-2xl font-black text-primary mt-1">1.2M</p>
            <span className="text-[10px] text-secondary font-bold">Verified Voters</span>
          </div>
        </div>

        {/* Admin Actions */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-xs md:text-sm text-primary">Administrative Controls</h3>
          <div className="space-y-2">
            <button 
              onClick={() => navigate(`/super-admin/orgs/${id || '1'}/billing`)}
              className="w-full p-3 border border-outline-variant rounded-lg text-left hover:border-primary transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[20px]">credit_card</span>
                <span className="text-xs font-bold text-primary">Manage Subscription & Billing</span>
              </div>
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant">chevron_right</span>
            </button>

            <button 
              onClick={() => alert('Tenant keys regenerated.')}
              className="w-full p-3 border border-outline-variant rounded-lg text-left hover:border-primary transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[20px]">key</span>
                <span className="text-xs font-bold text-primary">Rotate Sovereign Keys</span>
              </div>
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant">chevron_right</span>
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="super-admin" />
    </div>
  );
};
