import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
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
        <div className="w-full max-w-[440px]">
          {/* Contextual Navigation (Back Button) */}
          <div className="mb-6">
            <Link className="inline-flex items-center gap-2 text-xs md:text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors group" to="/login">
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
              <span>Back to Sign In</span>
            </Link>
          </div>

          {/* Card Shell */}
          <div className="bg-surface-container-lowest border border-outline-variant p-6 md:p-8 rounded-xl shadow-sm">
            {!submitted ? (
              <>
                {/* Header Section */}
                <div className="mb-6">
                  <div className="w-12 h-12 bg-secondary-container/10 rounded-full flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-secondary text-[28px]">lock_reset</span>
                  </div>
                  <h1 className="text-2xl md:text-3xl font-bold text-primary mb-2">Forgot Password?</h1>
                  <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
                    Enter the email address associated with your secure voter account. We will send you a recovery link to reset your credentials.
                  </p>
                </div>

                {/* Reset Form */}
                <form className="space-y-4" onSubmit={handleSubmit}>
                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="font-label-md text-label-md text-on-surface block text-xs md:text-sm" htmlFor="email">
                      Institutional Email Address
                    </label>
                    <div className="relative">
                      <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">mail</span>
                      <input 
                        className="w-full h-12 pl-10 pr-4 bg-surface border border-outline-variant rounded-lg focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-sm placeholder:text-outline" 
                        id="email" 
                        name="email" 
                        placeholder="voter@region.gov" 
                        required 
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Security Disclaimer */}
                  <div className="bg-surface-container-low p-3.5 rounded-lg flex gap-3 items-start border border-outline-variant/30">
                    <span className="material-symbols-outlined text-on-surface-variant text-[18px] mt-0.5">info</span>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      For security purposes, reset links are valid for 15 minutes. If you do not receive an email, please check your spam folder or contact your regional administrator.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <button 
                    className="w-full h-12 bg-primary text-on-primary font-label-md text-sm md:text-base rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md"
                    type="submit"
                  >
                    <span>Send Reset Link</span>
                    <span className="material-symbols-outlined text-[18px]">send</span>
                  </button>
                </form>
              </>
            ) : (
              /* Success State */
              <div className="text-center py-4">
                <div className="w-14 h-14 bg-[#dcfce7] rounded-full flex items-center justify-center mx-auto mb-4 border border-[#bbf7d0]">
                  <span className="material-symbols-outlined text-[#166534] text-[32px]">check_circle</span>
                </div>
                <h3 className="text-xl font-bold text-primary mb-2">Recovery Email Sent</h3>
                <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed mb-6">
                  We've dispatched an encrypted verification token to <strong className="text-on-surface">{email}</strong>.
                </p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="w-full py-3 bg-surface-container-high text-primary font-bold text-xs rounded-lg hover:bg-surface-container-highest transition-colors"
                >
                  Resend Link
                </button>
              </div>
            )}
          </div>

          {/* Security Notice */}
          <div className="mt-6 flex items-center justify-center gap-2 opacity-60 text-center">
            <span className="material-symbols-outlined text-xs">lock</span>
            <span className="text-[11px] uppercase tracking-wider font-semibold">256-Bit Hardware Security Protected</span>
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
