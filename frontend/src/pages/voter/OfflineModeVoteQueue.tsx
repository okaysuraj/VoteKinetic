import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const OfflineModeVoteQueue = () => {
  const navigate = useNavigate();
  const [isChecking, setIsChecking] = useState(false);

  const handleCheckConnection = () => {
    setIsChecking(true);
    setTimeout(() => {
      setIsChecking(false);
      alert('Checking network nodes... Protocol status: OFFLINE. Handshake will resume automatically.');
    }, 1500);
  };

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
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-headline-md font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/dashboard')}>
            VOTEKINETIC
          </div>
          <nav className="flex gap-8 items-center text-sm font-medium">
            <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/dashboard">Dashboard</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/voter/elections">Ballots</Link>
            <Link className="text-secondary border-b-2 border-secondary pb-1 font-semibold" to="/voter/offline-queue">Offline Queue</Link>
          </nav>
          <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-primary">account_circle</button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        {/* Connectivity Warning Top Box */}
        <div className="bg-[#fef2f2] border border-[#fecaca] rounded-xl p-4 md:p-5 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="w-10 h-10 rounded-lg bg-[#dc2626] text-white flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px]">wifi_off</span>
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#991b1b]">Offline Mode Active</h2>
              <p className="text-xs text-[#7f1d1d]">Ballots encrypted locally and queued for auto-sync.</p>
            </div>
          </div>
          <button 
            onClick={handleCheckConnection}
            disabled={isChecking}
            className="w-full sm:w-auto px-4 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary transition-all flex items-center justify-center gap-2 active:scale-95 shadow-sm"
          >
            <span className={`material-symbols-outlined text-[16px] ${isChecking ? 'animate-spin' : ''}`}>sync</span>
            <span>{isChecking ? 'Checking...' : 'Check Signal'}</span>
          </button>
        </div>

        {/* Queued Ballots List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl md:text-2xl font-bold text-primary">Local Ballot Queue</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-bold">
              2 Pending Sync
            </span>
          </div>

          {/* Ballot 1 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-sm md:text-base font-bold text-primary mb-0.5">2024 General Election</h3>
                <p className="text-xs text-on-surface-variant font-mono">Encrypted Hash: 0x8a92...b4f1</p>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-[#fef3c7] text-[#92400e] rounded uppercase tracking-wider">
                QUEUED
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-secondary font-semibold border-t border-outline-variant/40 pt-2.5">
              <span className="material-symbols-outlined text-[16px]">lock</span>
              <span>AES-256 Encrypted on Device</span>
            </div>
          </div>

          {/* Ballot 2 */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm flex flex-col gap-3">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-sm md:text-base font-bold text-primary mb-0.5">Municipal Council Proposition</h3>
                <p className="text-xs text-on-surface-variant font-mono">Encrypted Hash: 0x3d11...f89c</p>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-[#fef3c7] text-[#92400e] rounded uppercase tracking-wider">
                QUEUED
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-secondary font-semibold border-t border-outline-variant/40 pt-2.5">
              <span className="material-symbols-outlined text-[16px]">lock</span>
              <span>AES-256 Encrypted on Device</span>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
