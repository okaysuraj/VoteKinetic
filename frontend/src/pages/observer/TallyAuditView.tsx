import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const TallyAuditView = () => {
  const navigate = useNavigate();

  const blocks = [
    { height: '#4,821,902', hash: '0x8f2a...b7c4e9d1', method: 'GROTH16', time: '14:22:01' },
    { height: '#4,821,901', hash: '0x3d9e...a1f2b3c4', method: 'GROTH16', time: '14:21:58' },
    { height: '#4,821,900', hash: '0x1a2b...c3d4e5f6', method: 'GROTH16', time: '14:21:55' }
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
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Tally Audit Terminal</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Real-time cryptographic block verification of the decentralized voting ledger.
          </p>
        </div>

        {/* Proof Blocks List */}
        <div className="space-y-3">
          {blocks.map((b) => (
            <div key={b.height} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs font-bold text-primary">{b.height}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-secondary-container text-on-secondary-container">
                  {b.method}
                </span>
              </div>
              <code className="text-[10px] text-secondary font-mono block">{b.hash}</code>
              <span className="text-[10px] text-on-surface-variant block">{b.time} UTC</span>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="observer" />
    </div>
  );
};
