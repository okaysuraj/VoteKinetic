import React, { useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { MailCheck, ArrowRight, ShieldCheck, RefreshCw, AlertTriangle } from 'lucide-react';

export const EmailVerification: React.FC = () => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];
  const navigate = useNavigate();

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    const newCode = [...code];
    newCode[index] = value ? value.slice(-1) : '';
    setCode(newCode);
    
    if (value && index < 5) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleVerify = () => {
    const fullCode = code.join('');
    if (fullCode.length === 6) {
      setIsVerifying(true);
      setError('');
      setTimeout(() => {
        navigate('/verification');
      }, 1000);
    } else {
      setError('Please input the complete 6-digit authentication token.');
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper">
      <CivicHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-12 md:py-16">
        <div className="w-full max-w-md flex flex-col gap-6">
          {/* Header Title Banner */}
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp status="pending" label="ATTESTATION CHALLENGE" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">PROTOCOL VER-EMAIL</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
              ELECTOR VERIFICATION
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Enter the 6-digit cryptographic verification code dispatched to your institutional address.
            </p>
          </div>

          {/* Civic Card */}
          <CivicCard
            headerPrefix="// TOKEN VERIFICATION"
            title="CHALLENGE RESPONSE"
            shadow="lg"
            className="w-full text-center"
          >
            <div className="space-y-6">
              <p className="font-mono text-xs text-ink-secondary">
                INPUT 6-DIGIT SINGLE-USE PIN (EXPIRES IN 10:00):
              </p>

              {/* 6 Mechanical Code Cylinders */}
              <div className="flex justify-center gap-2 sm:gap-3">
                {code.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={inputRefs[idx]}
                    type="text"
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleInput(e, idx)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    className="w-11 sm:w-12 h-14 border-2 border-ink text-center font-mono font-extrabold text-2xl text-ink bg-paper focus:bg-canvas focus:border-civic-blue transition-all focus:outline-none"
                  />
                ))}
              </div>

              {error && (
                <div className="p-3 bg-red-50 border-2 border-civic-red flex items-center justify-center gap-2 text-xs font-mono text-civic-red font-bold text-left">
                  <AlertTriangle size={16} className="shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <BrutalistButton
                variant="civic"
                size="lg"
                className="w-full"
                onClick={handleVerify}
                isLoading={isVerifying}
                iconRight={<ArrowRight size={18} />}
              >
                CONFIRM ATTESTATION CODE
              </BrutalistButton>

              <div className="pt-2 border-t border-wire-hairline flex items-center justify-between text-xs font-mono">
                <span className="text-ink-muted">Code not delivered?</span>
                <button
                  onClick={() => alert('Replacement verification code dispatched.')}
                  className="text-civic-blue font-bold uppercase hover:underline flex items-center gap-1"
                >
                  <RefreshCw size={12} />
                  <span>Resend Token</span>
                </button>
              </div>
            </div>
          </CivicCard>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
