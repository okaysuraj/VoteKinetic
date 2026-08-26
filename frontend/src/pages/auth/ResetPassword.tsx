import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const ResetPassword = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const requirements = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password)
  };

  const strengthCount = Object.values(requirements).filter(Boolean).length;
  const allMet = Object.values(requirements).every(Boolean);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (allMet && password === confirmPassword) {
      setSubmitted(true);
    } else {
      alert('Please ensure all requirements are met and passwords match.');
    }
  };

  return (
    <div className="bg-surface text-on-surface flex flex-col min-h-screen">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-surface border-b border-outline-variant z-50">
        <div className="flex items-center justify-between px-4 md:px-margin-desktop py-4 max-w-container-max mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className="material-symbols-outlined text-primary text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <span className="font-headline-md text-headline-md font-bold tracking-tight text-primary">VOTEKINETIC</span>
          </div>
          <button className="text-on-surface-variant hover:bg-surface-container-high transition-colors p-2 rounded-full active:scale-95 duration-100">
            <span className="material-symbols-outlined">help_outline</span>
          </button>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex items-center justify-center px-4 py-8 md:py-stack-lg">
        <div className="w-full max-w-[440px] flex flex-col gap-6">
          {/* Header Section */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-container text-white mb-2">
              <span className="material-symbols-outlined text-[28px]">lock_reset</span>
            </div>
            <h2 className="text-2xl md:text-[32px] font-bold text-primary leading-tight">Reset Security Credentials</h2>
            <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Ensure your new password meets state-grade security standards to protect your digital ballot.
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-surface-container-lowest border border-outline-variant p-6 md:p-8 rounded-xl shadow-sm">
            {!submitted ? (
              <form className="space-y-4" onSubmit={handleSubmit}>
                {/* New Password Field */}
                <div className="space-y-1.5">
                  <label className="font-label-md text-label-md text-on-surface block text-xs md:text-sm" htmlFor="new_password">New Password</label>
                  <div className="relative">
                    <input 
                      className="w-full h-12 px-4 border border-outline-variant rounded-lg font-body-md text-sm bg-white focus:ring-2 focus:ring-secondary focus:border-secondary transition-all pr-12 outline-none" 
                      id="new_password" 
                      placeholder="••••••••" 
                      required 
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                    <button 
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors" 
                      onClick={() => setShowPassword(!showPassword)} 
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">{showPassword ? 'visibility_off' : 'visibility'}</span>
                    </button>
                  </div>
                  {/* Strength Bar */}
                  <div className="flex gap-1 pt-1 h-1">
                    <div className={`flex-1 rounded-full transition-colors ${strengthCount >= 1 ? 'bg-secondary' : 'bg-surface-container-high'}`}></div>
                    <div className={`flex-1 rounded-full transition-colors ${strengthCount >= 2 ? 'bg-secondary' : 'bg-surface-container-high'}`}></div>
                    <div className={`flex-1 rounded-full transition-colors ${strengthCount >= 3 ? 'bg-secondary' : 'bg-surface-container-high'}`}></div>
                    <div className={`flex-1 rounded-full transition-colors ${strengthCount >= 4 ? 'bg-secondary' : 'bg-surface-container-high'}`}></div>
                  </div>
                </div>

                {/* Confirm Password Field */}
                <div className="space-y-1.5">
                  <label className="font-label-md text-label-md text-on-surface block text-xs md:text-sm" htmlFor="confirm_password">Confirm New Password</label>
                  <div className="relative">
                    <input 
                      className="w-full h-12 px-4 border border-outline-variant rounded-lg font-body-md text-sm bg-white focus:ring-2 focus:ring-secondary focus:border-secondary transition-all pr-12 outline-none" 
                      id="confirm_password" 
                      placeholder="••••••••" 
                      required 
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                    <button 
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary transition-colors" 
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)} 
                      type="button"
                    >
                      <span className="material-symbols-outlined text-[20px]">{showConfirmPassword ? 'visibility_off' : 'visibility'}</span>
                    </button>
                  </div>
                </div>

                {/* Requirements Checklist */}
                <div className="bg-surface-container-low p-3.5 rounded-lg border border-outline-variant/30 text-xs space-y-1.5">
                  <div className={`flex items-center gap-2 ${requirements.length ? 'text-[#166534]' : 'text-on-surface-variant'}`}>
                    <span className="material-symbols-outlined text-[16px]">{requirements.length ? 'check_circle' : 'radio_button_unchecked'}</span>
                    <span>At least 8 characters</span>
                  </div>
                  <div className={`flex items-center gap-2 ${requirements.upper ? 'text-[#166534]' : 'text-on-surface-variant'}`}>
                    <span className="material-symbols-outlined text-[16px]">{requirements.upper ? 'check_circle' : 'radio_button_unchecked'}</span>
                    <span>Contains uppercase letter</span>
                  </div>
                  <div className={`flex items-center gap-2 ${requirements.number ? 'text-[#166534]' : 'text-on-surface-variant'}`}>
                    <span className="material-symbols-outlined text-[16px]">{requirements.number ? 'check_circle' : 'radio_button_unchecked'}</span>
                    <span>Contains at least one number</span>
                  </div>
                  <div className={`flex items-center gap-2 ${requirements.special ? 'text-[#166534]' : 'text-on-surface-variant'}`}>
                    <span className="material-symbols-outlined text-[16px]">{requirements.special ? 'check_circle' : 'radio_button_unchecked'}</span>
                    <span>Contains special symbol (!@#$)</span>
                  </div>
                </div>

                {/* Submit CTA */}
                <button 
                  className="w-full h-12 bg-primary text-on-primary font-label-md text-sm md:text-base rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
                  type="submit"
                  disabled={!allMet || password !== confirmPassword}
                >
                  <span className="material-symbols-outlined text-[20px]">lock_reset</span>
                  <span>Update Password</span>
                </button>
              </form>
            ) : (
              /* Success State */
              <div className="text-center py-4">
                <div className="w-14 h-14 bg-[#dcfce7] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#bbf7d0]">
                  <span className="material-symbols-outlined text-[#166534] text-[32px]">check_circle</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">Password Successfully Updated</h3>
                <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed mb-6">
                  Your security credentials have been refreshed across all sovereign authentication nodes.
                </p>
                <button 
                  onClick={() => navigate('/login')}
                  className="w-full h-12 bg-primary text-white font-bold text-sm rounded-lg hover:bg-secondary transition-all"
                >
                  Proceed to Login
                </button>
              </div>
            )}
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
