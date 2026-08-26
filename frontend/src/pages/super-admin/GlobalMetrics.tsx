import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const GlobalMetrics = () => {
  const navigate = useNavigate();

  const nodes = [
    { id: 'VK-NODE-4819-A', location: 'Zurich, CH', status: 'ENCRYPTED', heartbeat: '320ms ago' },
    { id: 'VK-NODE-2033-B', location: 'Singapore, SG', status: 'ENCRYPTED', heartbeat: '12ms ago' },
    { id: 'VK-NODE-1102-X', location: 'Ashburn, VA (US)', status: 'ENCRYPTED', heartbeat: '540ms ago' }
  ];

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
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Global Infrastructure Metrics</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Decentralized validator network distribution and cryptographic load metrics.
          </p>
        </div>

        {/* Global Overview Cards */}
        <div className="grid grid-cols-2 gap-3.5">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">BLOCK HEIGHT</span>
            <p className="text-xl md:text-2xl font-black text-primary mt-1 font-mono">18,429,102</p>
            <span className="text-[10px] text-secondary font-bold">1.2s Block Time</span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">TOTAL TPS</span>
            <p className="text-xl md:text-2xl font-black text-primary mt-1 font-mono">2,840</p>
            <span className="text-[10px] text-[#16a34a] font-bold">Zero Dropped</span>
          </div>
        </div>

        {/* Node Roster */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-xs md:text-sm text-primary">Global Validator Nodes</h3>
          <div className="space-y-2.5">
            {nodes.map((n) => (
              <div key={n.id} className="flex justify-between items-center text-xs border-b border-outline-variant/30 pb-2">
                <div>
                  <h4 className="font-bold text-primary">{n.location}</h4>
                  <code className="text-[10px] text-on-surface-variant font-mono">{n.id}</code>
                </div>
                <div className="text-right">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-secondary-container text-on-secondary-container">
                    {n.status}
                  </span>
                  <span className="text-[10px] text-on-surface-variant block mt-0.5 font-mono">{n.heartbeat}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="super-admin" />
    </div>
  );
};
