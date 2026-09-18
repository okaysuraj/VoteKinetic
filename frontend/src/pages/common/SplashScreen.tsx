import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { ArrowRight, ShieldCheck, Cpu, Terminal } from 'lucide-react';

export const SplashScreen: React.FC = () => {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('INITIALIZING CRYPTOGRAPHIC TUNNEL');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsReady(true);
          setStatusText('SECURE CIVIC TUNNEL ESTABLISHED');
          return 100;
        }
        return prev + 20;
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col items-center justify-between p-8 select-none font-sans selection:bg-ink selection:text-paper">
      {/* Top Header */}
      <div className="w-full max-w-4xl flex items-center justify-between border-b-2 border-ink pb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-ink text-paper font-display font-bold flex items-center justify-center text-sm">
            VK
          </div>
          <span className="font-display font-extrabold text-lg uppercase tracking-tight text-ink">
            VOTEKINETIC
          </span>
        </div>
        <StatusStamp status="live" label="BOOT SEQUENCE" size="sm" />
      </div>

      {/* Center Console */}
      <div className="max-w-md w-full bg-paper border-2 border-ink shadow-brutal p-8 space-y-6 text-center">
        <div className="w-16 h-16 border-2 border-ink bg-canvas mx-auto flex items-center justify-center text-ink">
          <Terminal size={32} />
        </div>

        <div>
          <h1 className="font-display font-extrabold text-3xl uppercase tracking-tight text-ink">
            VOTEKINETIC OS
          </h1>
          <p className="font-mono text-xs text-ink-muted mt-1 uppercase">
            IMMUTABLE CIVIC BALLOT PROTOCOL
          </p>
        </div>

        {/* Solid Mechanical Progress Bar */}
        <div className="space-y-2">
          <div className="w-full h-4 bg-canvas border-2 border-ink overflow-hidden p-0.5">
            <div 
              className="h-full bg-ink transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between items-center font-mono text-xs">
            <span className="text-ink-secondary">{statusText}</span>
            <span className="font-bold text-ink">{progress}%</span>
          </div>
        </div>

        {isReady && (
          <div className="pt-2 animate-in fade-in duration-300">
            <BrutalistButton
              variant="civic"
              size="lg"
              className="w-full"
              onClick={() => navigate('/')}
              iconRight={<ArrowRight size={18} />}
            >
              LAUNCH CIVIC PORTAL
            </BrutalistButton>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="font-mono text-[11px] text-ink-muted text-center">
        ED25519 ASYMMETRIC ENCLAVE // FIPS 140-3 COMPLIANT // MERKLE ROOT SYNCHRONIZED
      </div>
    </div>
  );
};
