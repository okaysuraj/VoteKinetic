import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [confirmId, setConfirmId] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!confirmId) {
      setError('Please confirm your identity by checking the declaration box.');
      return;
    }

    setIsLoading(true);
    try {
      await register(email, password);
      navigate('/verification');
    } catch (err: any) {
      setError(err.message || 'An error occurred during registration.');
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-body-md text-body-md">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-surface border-b border-outline-variant z-50">
        <div className="flex items-center justify-between px-4 md:px-margin-desktop py-4 max-w-container-max mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className="material-symbols-outlined text-primary text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <h1 className="font-headline-md text-headline-md font-bold tracking-tight text-primary">VOTEKINETIC</h1>
          </div>
          <button className="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-high transition-colors p-2 rounded-full active:scale-95 duration-100">help_outline</button>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center py-8 md:py-stack-lg px-4">
        <div className="w-full max-w-[480px] space-y-6 md:space-y-stack-lg">
          {/* Branding/Security Anchor */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-secondary-container/10 mb-2">
              <span className="material-symbols-outlined text-secondary scale-125" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
            </div>
            <h2 className="text-[32px] md:text-[40px] leading-tight font-bold text-primary tracking-tight">
              Begin Verification
            </h2>
            <p className="text-on-surface-variant font-body-md text-sm md:text-base">Create your digital voting identity on our encrypted sovereign network.</p>
          </div>

          {/* Form Card */}
          <div className="bg-surface-container-lowest border border-outline-variant p-6 md:p-10 rounded-xl shadow-sm">
            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Email Field */}
              <div className="space-y-1.5">
                <label className="font-label-md text-label-md text-on-surface block" htmlFor="email">Official Email Address</label>
                <div className="relative">
                  <input 
                    className="w-full h-12 bg-surface px-4 rounded-lg border border-outline-variant text-on-surface placeholder:text-outline focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-sm" 
                    id="email" 
                    name="email" 
                    placeholder="name@organization.gov" 
                    required 
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <p className="text-xs text-on-surface-variant">Use your registered institution email for immediate vetting.</p>
              </div>

              {/* Password Field */}
              <div className="space-y-1.5">
                <label className="font-label-md text-label-md text-on-surface block" htmlFor="password">Security Phrase</label>
                <div className="relative">
                  <input 
                    className="w-full h-12 bg-surface px-4 pr-10 rounded-lg border border-outline-variant text-on-surface placeholder:text-outline focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all text-sm" 
                    id="password" 
                    name="password" 
                    placeholder="••••••••••••" 
                    required 
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant hover:text-primary text-[20px]"
                  >
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </button>
                </div>
                <div className="flex gap-1 mt-2">
                  <div className={`h-1 flex-1 rounded-full ${password.length > 0 ? 'bg-secondary' : 'bg-outline-variant'}`}></div>
                  <div className={`h-1 flex-1 rounded-full ${password.length >= 8 ? 'bg-secondary' : 'bg-outline-variant'}`}></div>
                  <div className={`h-1 flex-1 rounded-full ${password.length >= 12 ? 'bg-secondary' : 'bg-outline-variant'}`}></div>
                  <div className={`h-1 flex-1 rounded-full ${password.length >= 16 ? 'bg-secondary' : 'bg-outline-variant'}`}></div>
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-3 pt-1">
                <input 
                  className="mt-1 w-4 h-4 rounded border-outline-variant text-secondary focus:ring-secondary cursor-pointer" 
                  id="terms" 
                  name="terms" 
                  required 
                  type="checkbox"
                  checked={confirmId}
                  onChange={(e) => setConfirmId(e.target.checked)}
                />
                <label className="text-xs text-on-surface-variant leading-relaxed" htmlFor="terms">
                  I acknowledge that my identity will be cryptographically hashed and verified against the national voter registry.
                </label>
              </div>

              {error && <p className="text-error text-xs font-semibold">{error}</p>}

              {/* CTA Button */}
              <button 
                className="w-full h-[52px] bg-primary text-on-primary font-label-md text-sm md:text-base rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 group shadow-md"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span>Encrypting Credentials...</span>
                ) : (
                  <>
                    <span>Create Account</span>
                    <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-outline-variant text-center">
              <p className="text-xs md:text-sm text-on-surface-variant">
                Already have a verified ID?{' '}
                <Link to="/login" className="text-secondary hover:underline font-bold transition-all">Sign In</Link>
              </p>
            </div>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-gutter opacity-60">
            <div className="flex items-center gap-1.5 text-on-surface-variant text-xs">
              <span className="material-symbols-outlined text-[16px]">security</span>
              AES-256 Encrypted
            </div>
            <div className="flex items-center gap-1.5 text-on-surface-variant text-xs">
              <span className="material-symbols-outlined text-[16px]">gavel</span>
              Compliant Framework
            </div>
            <div className="flex items-center gap-1.5 text-on-surface-variant text-xs">
              <span className="material-symbols-outlined text-[16px]">public</span>
              Sovereign Node Network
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
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Security Disclosure</a>
          </nav>
        </div>
      </footer>
    </div>
  );
};
