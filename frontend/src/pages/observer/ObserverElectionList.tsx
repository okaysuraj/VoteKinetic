import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ObserverElectionList = () => {
  const navigate = useNavigate();

  const elections = [
    {
      id: 'VK-2024-GBL-001',
      title: 'National Presidential Election 2024',
      status: 'LIVE',
      turnout: '74.2%',
      nodes: '128 / 128 Online'
    },
    {
      id: 'VK-2024-MUN-004',
      title: 'Metropolitan City Council District 4',
      status: 'TALLYING',
      turnout: '68.5%',
      nodes: '64 / 64 Online'
    }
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
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/observer')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#16a34a] animate-pulse"></span>
            <span className="text-[10px] font-bold text-[#16a34a] uppercase tracking-wider">INDEPENDENT OBSERVER ACCESS</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary">Observer Election Registry</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Public verification portal for independent scrutiny of live ballots and consensus nodes.
          </p>
        </div>

        {/* Election Audit Cards */}
        <div className="space-y-3">
          {elections.map((elec) => (
            <div 
              key={elec.id}
              onClick={() => navigate(`/observer/audit/${elec.id}`)}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm hover:border-primary transition-all cursor-pointer space-y-2.5"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-sm md:text-base text-primary">{elec.title}</h3>
                  <code className="text-[10px] text-secondary font-mono">{elec.id}</code>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-[#dcfce7] text-[#166534] text-[10px] font-bold uppercase">
                  {elec.status}
                </span>
              </div>

              <div className="flex justify-between items-center text-xs border-t border-outline-variant/30 pt-2 text-on-surface-variant">
                <span>Turnout: <strong className="text-primary">{elec.turnout}</strong></span>
                <span>Validators: <strong className="text-primary font-mono">{elec.nodes}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="observer" />
    </div>
  );
};
