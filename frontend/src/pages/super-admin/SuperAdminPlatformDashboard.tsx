import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const SuperAdminPlatformDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'shield', onClick: () => navigate('/super-admin/abuse') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/super-admin')}>
            VOTEKINETIC
          </div>
          <nav className="flex gap-6 items-center text-sm font-medium">
            <Link className="text-secondary border-b-2 border-secondary pb-1 font-semibold" to="/super-admin">Dashboard</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/super-admin/orgs">Tenants</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/super-admin/abuse">Security</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/super-admin/health">Health</Link>
          </nav>
          <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-primary">account_circle</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Platform Command Center</h1>
            <p className="text-xs md:text-sm text-on-surface-variant">Global infrastructure oversight & institutional governance</p>
          </div>
          <button 
            onClick={() => navigate('/super-admin/orgs/new')}
            className="w-full sm:w-auto px-4 py-2 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary flex items-center justify-center gap-1.5 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">add_business</span>
            <span>New Organization</span>
          </button>
        </div>

        {/* Global Metric Cards */}
        <div className="grid grid-cols-2 gap-3.5">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">ACTIVE ORGS</span>
            <p className="text-xl md:text-2xl font-black text-primary mt-1">48</p>
            <span className="text-[10px] text-[#16a34a] font-bold">100% Operational</span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">GLOBAL VOTES</span>
            <p className="text-xl md:text-2xl font-black text-primary mt-1">4.2M</p>
            <span className="text-[10px] text-secondary font-bold">AES-256 Sealed</span>
          </div>
        </div>

        {/* Quick Management Links */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-xs md:text-sm text-primary">System Administration Tools</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button 
              onClick={() => navigate('/super-admin/orgs')}
              className="p-3 border border-outline-variant rounded-lg text-left hover:border-primary transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[20px]">corporate_fare</span>
                <span className="text-xs font-bold text-primary">Tenant Organizations</span>
              </div>
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant">chevron_right</span>
            </button>

            <button 
              onClick={() => navigate('/super-admin/health')}
              className="p-3 border border-outline-variant rounded-lg text-left hover:border-primary transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[20px]">monitor_heart</span>
                <span className="text-xs font-bold text-primary">Infrastructure Health</span>
              </div>
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant">chevron_right</span>
            </button>

            <button 
              onClick={() => navigate('/super-admin/abuse')}
              className="p-3 border border-outline-variant rounded-lg text-left hover:border-primary transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[20px]">security</span>
                <span className="text-xs font-bold text-primary">Abuse & Security Detection</span>
              </div>
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant">chevron_right</span>
            </button>

            <button 
              onClick={() => navigate('/super-admin/flags')}
              className="p-3 border border-outline-variant rounded-lg text-left hover:border-primary transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[20px]">flag</span>
                <span className="text-xs font-bold text-primary">Feature Flags</span>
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
