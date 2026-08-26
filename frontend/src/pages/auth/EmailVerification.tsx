import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export const EmailVerification = () => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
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
    newCode[index] = value;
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
      setTimeout(() => {
        navigate('/login');
      }, 1000);
    } else {
      alert('Please enter the full 6-digit code.');
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-surface border-b border-outline-variant z-50">
        <div className="flex items-center justify-between px-4 md:px-margin-desktop py-4 max-w-container-max mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className="material-symbols-outlined text-primary text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <h1 className="font-headline-md text-headline-md font-bold tracking-tight text-primary">VOTEKINETIC</h1>
          </div>
          <button className="p-2 transition-colors hover:bg-surface-container-high active:scale-95 duration-100 rounded-full text-on-surface-variant">
            <span className="material-symbols-outlined">help_outline</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-8 md:py-stack-lg">
        <div className="max-w-[480px] w-full">
          {/* Institutional Minimalism Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-10 flex flex-col items-center text-center shadow-sm">
            {/* Verification Animation/Icon Container */}
            <div className="mb-6 relative w-20 h-20 md:w-24 md:h-24 flex items-center justify-center bg-secondary-container/20 rounded-full text-secondary">
              <span className="material-symbols-outlined text-4xl md:text-5xl">mark_email_read</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2">Check your inbox</h2>
            <p className="text-xs md:text-sm text-on-surface-variant max-w-sm mb-6 leading-relaxed">
              We have sent a 6-digit verification code to <span className="font-semibold text-on-surface">j.doe@example.gov</span>. Please enter the code below to secure your identity.
            </p>

            {/* 6-Digit Code Input Group */}
            <div className="flex items-center gap-1.5 md:gap-2 mb-6">
              {code.slice(0, 3).map((digit, i) => (
                <input
                  key={i}
                  ref={inputRefs[i]}
                  aria-label={`Digit ${i + 1}`}
                  className="w-11 h-13 md:w-12 md:h-14 text-center border border-outline-variant text-xl md:text-2xl font-bold rounded-lg focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all bg-surface outline-none"
                  maxLength={1}
                  type="text"
                  value={digit}
                  onChange={(e) => handleInput(e, i)}
                  onKeyDown={(e) => handleKeyDown(e, i)}
                />
              ))}
              <span className="text-outline-variant font-bold px-0.5">—</span>
              {code.slice(3, 6).map((digit, i) => (
                <input
                  key={i + 3}
                  ref={inputRefs[i + 3]}
                  aria-label={`Digit ${i + 4}`}
                  className="w-11 h-13 md:w-12 md:h-14 text-center border border-outline-variant text-xl md:text-2xl font-bold rounded-lg focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all bg-surface outline-none"
                  maxLength={1}
                  type="text"
                  value={digit}
                  onChange={(e) => handleInput(e, i + 3)}
                  onKeyDown={(e) => handleKeyDown(e, i + 3)}
                />
              ))}
            </div>

            <button 
              onClick={handleVerify}
              disabled={isVerifying}
              className="w-full h-12 bg-primary text-on-primary font-label-md text-sm md:text-base rounded-lg hover:bg-secondary active:scale-[0.98] transition-all mb-4 flex items-center justify-center gap-2 shadow-md"
            >
              {isVerifying ? 'Verifying Hash...' : 'Verify Identity'}
              <span className="material-symbols-outlined text-sm">lock</span>
            </button>

            <div className="flex flex-col items-center gap-1">
              <p className="text-xs text-on-surface-variant">Didn't receive the email?</p>
              <button className="text-xs md:text-sm font-semibold text-secondary hover:underline transition-all flex items-center gap-1 group">
                <span className="material-symbols-outlined text-base group-hover:rotate-45 transition-transform">autorenew</span>
                Resend Code
              </button>
            </div>
          </div>

          {/* Security Footnote */}
          <div className="mt-6 flex items-center justify-center gap-4 text-on-surface-variant opacity-70">
            <div className="flex items-center gap-1 border-r border-outline-variant pr-4">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
              <span className="text-xs">256-bit Encrypted</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">gpp_good</span>
              <span className="text-xs">State-Grade Verification</span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 border-t border-outline-variant bg-surface-container-low mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-4 max-w-container-max mx-auto text-center">
          <div className="space-y-0.5 md:text-left">
            <p className="text-xs font-bold text-on-surface uppercase">VOTEKINETIC</p>
            <p className="text-[11px] text-on-surface-variant">© 2024 VOTEKINETIC - Secured by State-Grade Encryption</p>
          </div>
          <nav className="flex gap-4 text-xs text-on-surface-variant">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Security Desk</a>
          </nav>
        </div>
      </footer>
    </div>
  );
};
