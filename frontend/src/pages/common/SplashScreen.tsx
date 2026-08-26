import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const SplashScreen = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing Secure Tunnel');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsReady(true);
          setStatusText('Secure Connection Established');
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col overflow-hidden select-none">
      {/* Brand Header */}
      <header className="w-full top-0 sticky flex items-center justify-between px-4 md:px-margin-desktop py-4 max-w-container-max mx-auto">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
          <span className="font-headline-md text-headline-md font-bold tracking-tight text-primary">VOTEKINETIC</span>
        </div>
      </header>

      {/* Main Splash Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 relative">
        {/* Abstract Background Ring */}
        <div className="absolute inset-0 z-0 opacity-40 pointer-events-none flex items-center justify-center">
          <div className="w-[320px] md:w-[480px] aspect-square rounded-full border border-outline-variant/30 animate-pulse"></div>
        </div>

        <div className="z-10 flex flex-col items-center max-w-md w-full space-y-6 text-center">
          {/* Hero Icon */}
          <div className="p-5 md:p-6 bg-primary-container text-white rounded-full shadow-lg">
            <span className="material-symbols-outlined text-5xl md:text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
          </div>

          {/* Logo Title */}
          <h1 className="font-bold text-4xl md:text-7xl text-primary tracking-tighter uppercase font-['Public_Sans']">
            VOTEKINETIC
          </h1>

          {/* Status Messaging */}
          <div className="flex flex-col items-center space-y-2">
            <p className="text-base md:text-xl text-on-surface-variant font-semibold">
              {statusText}
            </p>
            <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider">
              <span className={isReady ? 'text-[#16a34a]' : 'text-secondary'}>
                {isReady ? 'NODE CONSENSUS VERIFIED' : `AUTHENTICATING NODE (${progress}%)`}
              </span>
            </div>
            {/* Progress line */}
            <div className="w-48 h-1 bg-surface-container-high rounded-full overflow-hidden mt-2">
              <div className="h-full bg-primary transition-all duration-300 rounded-full" style={{ width: `${progress}%` }}></div>
            </div>
          </div>

          {/* Action CTA when ready */}
          {isReady && (
            <button 
              onClick={() => navigate('/welcome')}
              className="mt-6 px-8 py-3.5 bg-primary text-white font-bold text-xs md:text-sm rounded-lg shadow-md hover:bg-secondary active:scale-95 transition-all flex items-center gap-2 animate-bounce"
            >
              <span>AUTHENTICATE TO VOTE</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          )}
        </div>
      </main>

      {/* Footer / System Meta */}
      <footer className="w-full py-6 flex flex-col items-center justify-center text-center px-4 text-on-surface-variant opacity-60">
        <span className="text-[11px] uppercase tracking-widest font-semibold">HARDWARE SECURITY MODULE LAYER 3</span>
        <span className="text-[10px]">ALL HANDSHAKES ARE ENCRYPTED VIA ZERO-KNOWLEDGE PROTOCOLS</span>
      </footer>
    </div>
  );
};
