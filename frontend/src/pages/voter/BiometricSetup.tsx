import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const BiometricSetup = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [isEnabling, setIsEnabling] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleEnable = () => {
    setIsEnabling(true);
    setTimeout(() => {
      setIsEnabling(false);
      setIsSuccess(true);
      setTimeout(() => {
        navigate(id ? `/voter/voting-token/${id}` : '/voter/dashboard');
      }, 1200);
    }, 1500);
  };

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
      <header className="bg-surface dark:bg-surface-dim border-b border-outline-variant w-full top-0 sticky z-50 hidden md:block">
        <div className="flex justify-between items-center px-4 md:px-margin-desktop h-16 w-full max-w-[1440px] mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <span className="material-symbols-outlined text-primary text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
            <span className="font-headline-md text-headline-md font-bold text-primary">VOTEKINETIC</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-primary">account_circle</button>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex justify-center py-6 md:py-stack-lg px-4 md:px-margin-mobile mobile-page">
        <div className="w-full max-w-[800px] space-y-6">
          {/* Verification Status Badge */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 bg-secondary-container/20 border border-secondary px-4 py-1.5 rounded-full">
              <span className="material-symbols-outlined text-secondary text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              <span className="text-xs font-bold text-secondary uppercase tracking-wider">Identity Verified</span>
            </div>
          </div>

          {/* Header Section */}
          <div className="text-center space-y-2">
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Secure Ballot Signing</h1>
            <p className="text-xs md:text-sm text-on-surface-variant max-w-xl mx-auto leading-relaxed">
              Activate hardware-level security to ensure your vote is uniquely yours. Biometrics provide a non-repudiable layer of trust for institutional-grade digital democracy.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-gutter">
            {/* Security Visual Card */}
            <div className="relative overflow-hidden bg-primary text-white rounded-xl p-8 flex flex-col items-center justify-center border border-outline-variant shadow-sm min-h-[220px]">
              <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mx-auto border border-white/20 mb-4">
                <span className="material-symbols-outlined text-white text-[44px]">fingerprint</span>
              </div>
              <div className="text-center space-y-1">
                <span className="block text-white font-bold text-sm">Encrypted Biometric Hash</span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 text-white rounded px-2.5 py-0.5 inline-block">
                  AES-256 SECURED
                </span>
              </div>
            </div>

            {/* Benefits Card */}
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 flex flex-col justify-between gap-4 shadow-sm">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-primary uppercase tracking-wider">Security Architecture</h3>
                
                <div className="space-y-3 text-xs leading-relaxed">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">memory</span>
                    <div>
                      <h4 className="font-bold text-on-surface text-xs">On-Device Processing</h4>
                      <p className="text-on-surface-variant text-[11px]">Biometric templates never leave your local hardware enclave.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-secondary text-[20px] shrink-0 mt-0.5">enhanced_encryption</span>
                    <div>
                      <h4 className="font-bold text-on-surface text-xs">Zero-Knowledge Proof</h4>
                      <p className="text-on-surface-variant text-[11px]">Authenticates voter presence without disclosing biometric data.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <button 
                onClick={handleEnable}
                disabled={isEnabling || isSuccess}
                className="w-full h-12 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-60"
              >
                {isEnabling ? (
                  <span>Scanning Secure Sensor...</span>
                ) : isSuccess ? (
                  <>
                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    <span>Biometrics Enrolled</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[18px]">fingerprint</span>
                    <span>Enable Biometric Signing</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
