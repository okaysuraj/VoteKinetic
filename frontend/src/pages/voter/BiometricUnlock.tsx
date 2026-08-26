import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const BiometricUnlock = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [status, setStatus] = useState<'idle' | 'scanning' | 'verified'>('idle');

  const handleScan = () => {
    setStatus('scanning');
    setTimeout(() => {
      setStatus('verified');
      setTimeout(() => {
        navigate(id ? `/voter/elections/${id}/identity-verified` : '/voter/dashboard');
      }, 600);
    }, 1500);
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'help_outline', onClick: () => alert('Biometric authentication assistance.') },
        ]}
      />

      {/* Desktop Top Bar */}
      <header className="w-full bg-surface border-b border-outline-variant py-4 px-6 md:px-10 hidden md:block">
        <div className="max-w-[1440px] mx-auto flex justify-between items-center">
          <div className="text-headline-md font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/')}>
            VOTEKINETIC
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px]">lock</span>
            <span>Encrypted Session</span>
          </div>
        </div>
      </header>

      {/* Main Canvas */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-8 md:py-12 mobile-page">
        <div className="max-w-[440px] w-full flex flex-col items-center gap-6">
          {/* Card Container */}
          <div className="w-full bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 md:p-10 shadow-sm flex flex-col items-center text-center">
            <h1 className="text-2xl md:text-3xl font-bold text-primary mb-2">Unlock with Biometrics</h1>
            <p className="text-xs md:text-sm text-on-surface-variant max-w-xs mb-6 md:mb-8 leading-relaxed">
              Verify your identity to access your encrypted voting dashboard
            </p>

            {/* Fingerprint Box */}
            <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-surface-container flex items-center justify-center text-primary mb-6 md:mb-8 border border-outline-variant/60 shadow-inner">
              <span className="material-symbols-outlined text-[48px] md:text-[54px]" style={{ fontVariationSettings: "'wght' 300" }}>fingerprint</span>
            </div>

            {/* Actions */}
            <div className="w-full flex flex-col gap-3">
              <button 
                onClick={handleScan}
                disabled={status !== 'idle'}
                className="w-full h-12 bg-primary hover:bg-secondary text-white font-bold text-xs md:text-sm rounded-lg transition-all flex items-center justify-center gap-2 shadow-sm active:scale-95 disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-[18px]">sensors</span>
                <span>{status === 'scanning' ? 'Scanning Biometrics...' : (status === 'verified' ? 'Verified!' : 'Scan Biometrics')}</span>
              </button>

              <button 
                onClick={() => alert('Passcode entry mode enabled.')}
                className="w-full h-12 border border-outline-variant bg-white text-on-surface hover:bg-surface-container-low font-bold text-xs md:text-sm rounded-lg transition-all flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[18px]">password</span>
                <span>Use Passcode</span>
              </button>
            </div>

            <a className="text-xs text-secondary hover:underline mt-4 md:mt-6 font-medium" href="#">
              Trouble with verification?
            </a>
          </div>

          {/* Sub-card State Grade Security Badge */}
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-on-surface-variant opacity-70">
            <span className="material-symbols-outlined text-[16px] text-secondary">verified_user</span>
            <span>State-Grade Security</span>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
