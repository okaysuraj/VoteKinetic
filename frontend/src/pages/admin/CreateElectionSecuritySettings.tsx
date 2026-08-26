import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const CreateElectionSecuritySettings = () => {
  const navigate = useNavigate();
  const [cipherSuite, setCipherSuite] = useState('RSA-4096 / AES-256-GCM');
  const [zkpEnabled, setZkpEnabled] = useState(true);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/admin/create-election/step-6');
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'close', onClick: () => navigate('/admin/dashboard') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/admin/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-10 flex flex-col gap-6 mobile-page">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-secondary mb-1 block">
            STEP 5 OF 6
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Security Configuration</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Configure the cryptographic primitives and consensus mechanisms for this election.
          </p>
        </div>

        {/* Security Settings Form */}
        <form onSubmit={handleNext} className="space-y-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-primary">Primary Cipher Suite</label>
              <select 
                value={cipherSuite}
                onChange={(e) => setCipherSuite(e.target.value)}
                className="w-full px-3 py-2.5 bg-white border border-outline-variant rounded-lg text-xs font-mono text-primary"
              >
                <option>RSA-4096 / AES-256-GCM</option>
                <option>Kyber-1024 (Post-Quantum Ready)</option>
                <option>ECC-Secp256k1 / ChaCha20-Poly1305</option>
              </select>
            </div>

            <div className="flex items-center justify-between border-t border-outline-variant/40 pt-3">
              <div>
                <p className="text-xs font-bold text-primary">Zero-Knowledge Proofs (ZKP)</p>
                <p className="text-[10px] text-on-surface-variant">Enable Groth16 cryptographic proofs for ballot validity</p>
              </div>
              <input 
                type="checkbox"
                checked={zkpEnabled}
                onChange={(e) => setZkpEnabled(e.target.checked)}
                className="w-4 h-4 rounded text-primary focus:ring-primary"
              />
            </div>
          </div>

          {/* Bottom Buttons */}
          <div className="flex justify-between items-center pt-2">
            <button 
              type="button" 
              onClick={() => navigate('/admin/create-election/step-4')}
              className="px-5 py-2.5 border border-outline-variant bg-white text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low transition-colors"
            >
              Back
            </button>
            <button 
              type="submit" 
              className="px-6 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary active:scale-95 transition-all flex items-center gap-1.5 shadow-sm"
            >
              <span>Next: Review & Deploy</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </form>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
