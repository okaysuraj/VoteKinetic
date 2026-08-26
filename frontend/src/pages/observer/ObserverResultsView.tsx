import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ObserverResultsView = () => {
  const navigate = useNavigate();

  const candidates = [
    { name: 'Dr. Helena Vance', party: 'Infrastructure & Digital Rights', pct: '54.2%', votes: '760,200', winner: true },
    { name: 'Marcus Thorne', party: 'Liberty Front', pct: '45.8%', votes: '642,691', winner: false }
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
          <div className="flex items-center gap-1 text-secondary font-bold text-[10px] uppercase tracking-wider mb-1">
            <span className="material-symbols-outlined text-[14px]">verified</span>
            <span>CERTIFIED TALLY VERIFICATION</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Election Results Audit</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Independent witness verification of final mathematical tally computations.
          </p>
        </div>

        {/* Certified Candidates */}
        <div className="space-y-3">
          {candidates.map((c, idx) => (
            <div 
              key={idx}
              className={`bg-surface-container-lowest border rounded-xl p-4 md:p-5 shadow-sm space-y-2 ${
                c.winner ? 'border-2 border-primary' : 'border-outline-variant'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm md:text-base text-primary">{c.name}</h3>
                    {c.winner && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#dcfce7] text-[#166534]">
                        CERTIFIED
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-on-surface-variant">{c.party}</p>
                </div>
                <div className="text-right">
                  <span className="text-base md:text-lg font-black text-primary font-mono">{c.pct}</span>
                  <p className="text-[11px] text-on-surface-variant font-mono">{c.votes} votes</p>
                </div>
              </div>

              <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${c.winner ? 'bg-primary' : 'bg-secondary'}`}
                  style={{ width: c.pct }}
                ></div>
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
