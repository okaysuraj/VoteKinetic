import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const FeatureFlagsSuperAdmin = () => {
  const navigate = useNavigate();

  const [flags, setFlags] = useState({
    biometric: true,
    zkp: true,
    offlineQueue: true,
    quantumCipher: false
  });

  const toggleFlag = (key: keyof typeof flags) => {
    setFlags(prev => ({ ...prev, [key]: !prev[key] }));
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
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Global Feature Flags</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Real-time toggles affecting all connected institutional tenant nodes.
          </p>
        </div>

        {/* Feature Flag Cards */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs md:text-sm font-bold text-primary">Biometric Hardware Authentication</p>
              <p className="text-[11px] text-on-surface-variant">Enforce WebAuthn passkey requirements across all voter portals</p>
            </div>
            <button 
              onClick={() => toggleFlag('biometric')}
              className={`w-10 h-5 rounded-full transition-colors relative p-0.5 shrink-0 ${flags.biometric ? 'bg-primary' : 'bg-surface-container-highest'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${flags.biometric ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </button>
          </div>

          <div className="flex items-center justify-between border-t border-outline-variant/40 pt-3">
            <div>
              <p className="text-xs md:text-sm font-bold text-primary">Groth16 Zero-Knowledge Verification</p>
              <p className="text-[11px] text-on-surface-variant">Require mathematical proof validation before ledger commitment</p>
            </div>
            <button 
              onClick={() => toggleFlag('zkp')}
              className={`w-10 h-5 rounded-full transition-colors relative p-0.5 shrink-0 ${flags.zkp ? 'bg-primary' : 'bg-surface-container-highest'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${flags.zkp ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </button>
          </div>

          <div className="flex items-center justify-between border-t border-outline-variant/40 pt-3">
            <div>
              <p className="text-xs md:text-sm font-bold text-primary">Offline Ballot Queue Support</p>
              <p className="text-[11px] text-on-surface-variant">Allow encrypted client-side ballot storage when network is dropped</p>
            </div>
            <button 
              onClick={() => toggleFlag('offlineQueue')}
              className={`w-10 h-5 rounded-full transition-colors relative p-0.5 shrink-0 ${flags.offlineQueue ? 'bg-primary' : 'bg-surface-container-highest'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${flags.offlineQueue ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </button>
          </div>

          <div className="flex items-center justify-between border-t border-outline-variant/40 pt-3">
            <div>
              <p className="text-xs md:text-sm font-bold text-primary">Kyber-1024 Post-Quantum Encryption (Beta)</p>
              <p className="text-[11px] text-on-surface-variant">Activate experimental quantum-resistant lattice cryptography</p>
            </div>
            <button 
              onClick={() => toggleFlag('quantumCipher')}
              className={`w-10 h-5 rounded-full transition-colors relative p-0.5 shrink-0 ${flags.quantumCipher ? 'bg-primary' : 'bg-surface-container-highest'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${flags.quantumCipher ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="super-admin" />
    </div>
  );
};
