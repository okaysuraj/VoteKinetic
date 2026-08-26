import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const SyncStatus = () => {
  const navigate = useNavigate();

  const transactions = [
    { hash: '0x88...a2f9', type: 'Ballot Cast', status: 'COMMITTED', time: '12:44:02' },
    { hash: '0x41...e110', type: 'Identity Proof', status: 'COMMITTED', time: '12:43:58' },
    { hash: '0xdd...99c2', type: 'Ballot Cast', status: 'COMMITTED', time: '12:43:55' }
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
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#16a34a] animate-pulse"></span>
            <span className="text-[10px] font-bold text-[#16a34a] uppercase tracking-wider">BLOCKCHAIN SYNCHRONIZED</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Ledger Sync Status</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Real-time block commitment across all distributed node clusters.
          </p>
        </div>

        {/* Sync Bento */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs font-bold text-primary">Consensus Synchrony</span>
            <span className="font-mono text-sm font-black text-secondary">100.0%</span>
          </div>
          <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
            <div className="bg-primary h-full w-full rounded-full"></div>
          </div>
        </div>

        {/* Recent Blocks List */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-xs md:text-sm text-primary">Recent Transactions</h3>
          <div className="space-y-2 text-xs">
            {transactions.map((tx, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-outline-variant/30 pb-2">
                <div>
                  <span className="font-bold text-primary block">{tx.type}</span>
                  <code className="text-[10px] text-on-surface-variant font-mono">{tx.hash}</code>
                </div>
                <div className="text-right">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#dcfce7] text-[#166534] uppercase">
                    {tx.status}
                  </span>
                  <span className="text-[10px] text-on-surface-variant block mt-0.5">{tx.time}</span>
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
