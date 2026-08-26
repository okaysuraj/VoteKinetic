import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const SecuritySessionManagement = () => {
  const navigate = useNavigate();
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(true);

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'notifications', onClick: () => navigate('/voter/notifications') },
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
            <Link className="text-secondary border-b-2 border-secondary pb-1 font-semibold" to="/voter/security">Security</Link>
          </nav>
          <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-primary">account_circle</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-10 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Security & Sessions</h1>
          <p className="text-xs md:text-sm text-on-surface-variant">Monitor your active devices and manage institutional-grade security protocols for your voter profile.</p>
        </div>

        {/* 2-Column Bento: Active Sessions & Security Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Active Sessions */}
          <div>
            <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">Active Devices</h3>
            <div className="bg-surface-container-lowest border-2 border-primary rounded-xl p-4 shadow-sm flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary text-white flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-[20px]">smartphone</span>
                </div>
                <div>
                  <h4 className="text-xs md:text-sm font-bold text-primary">iPhone 15 Pro Max</h4>
                  <p className="text-[11px] text-on-surface-variant">Current Device • Authenticated</p>
                  <p className="text-[10px] text-secondary font-semibold mt-0.5">Active Session</p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-[#dcfce7] text-[#166534] rounded uppercase tracking-wider">
                VERIFIED
              </span>
            </div>
          </div>

          {/* Security Toggles */}
          <div>
            <h3 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">Security Controls</h3>
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-secondary text-[20px]">phonelink_lock</span>
                  <div>
                    <p className="text-xs font-bold text-primary">2-Factor Auth</p>
                    <p className="text-[10px] text-on-surface-variant">Extra layer via SMS/App</p>
                  </div>
                </div>
                <button 
                  onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                  className={`w-10 h-5 rounded-full transition-colors relative p-0.5 shrink-0 ${twoFactorEnabled ? 'bg-primary' : 'bg-surface-container-highest'}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${twoFactorEnabled ? 'translate-x-5' : 'translate-x-0'}`}></div>
                </button>
              </div>

              <div className="flex items-center justify-between border-t border-outline-variant/40 pt-2.5">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-secondary text-[20px]">fingerprint</span>
                  <div>
                    <p className="text-xs font-bold text-primary">Biometrics</p>
                    <p className="text-[10px] text-on-surface-variant">Hardware-level passkey</p>
                  </div>
                </div>
                <button 
                  onClick={() => setBiometricEnabled(!biometricEnabled)}
                  className={`w-10 h-5 rounded-full transition-colors relative p-0.5 shrink-0 ${biometricEnabled ? 'bg-primary' : 'bg-surface-container-highest'}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${biometricEnabled ? 'translate-x-5' : 'translate-x-0'}`}></div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Global Security Clear CTA */}
        <div className="p-4 bg-surface-container-low border border-outline-variant rounded-xl flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center gap-3 text-xs text-on-surface-variant">
            <span className="material-symbols-outlined text-error text-[20px]">lock_reset</span>
            <span>Sign out of all other active sessions and revoke temporary tokens.</span>
          </div>
          <button 
            onClick={() => alert('All other sessions revoked successfully.')}
            className="w-full sm:w-auto px-4 py-2 border border-error text-error text-xs font-bold rounded-lg hover:bg-error-container/20 transition-all shrink-0"
          >
            Revoke Other Sessions
          </button>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
