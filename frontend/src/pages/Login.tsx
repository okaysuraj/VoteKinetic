import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard'); 
    } catch (err: any) {
      setError(err.message || 'An error occurred during authentication.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-surface text-on-surface">
      {/* TopAppBar */}
      <header className="bg-surface dark:bg-surface-dim border-b border-outline-variant dark:border-outline fixed top-0 w-full z-50">
        <div className="flex justify-between items-center w-full px-4 md:px-margin-desktop py-4 max-w-[800px] mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className="material-symbols-outlined text-primary text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <span className="font-headline-md text-headline-md font-bold tracking-tight text-primary dark:text-primary-fixed-dim">VOTEKINETIC</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="material-symbols-outlined text-on-surface-variant p-2 hover:bg-surface-container-high rounded-full transition-colors">help_outline</button>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col items-center justify-center pt-24 pb-12 px-4">
        <div className="w-full max-w-[440px] flex flex-col gap-6">
          {/* Instructional Heading */}
          <div className="text-center space-y-2">
            <h1 className="text-[36px] md:text-display-lg font-bold text-primary tracking-tight">Login</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Enter your credentials to access the secure voting terminal.</p>
          </div>

          {/* Login Card */}
          <div className="bg-surface-container-lowest border border-outline-variant p-6 md:p-stack-lg shadow-sm rounded-xl">
            <form className="space-y-5" onSubmit={handleSubmit}>
              {/* Email Field */}
              <div className="space-y-1.5">
                <label className="font-label-md text-label-md text-on-surface block" htmlFor="email">Email Address</label>
                <input 
                  className="w-full h-12 px-4 border border-outline-variant rounded-lg bg-surface focus:ring-2 focus:ring-secondary focus:border-secondary transition-all font-body-md text-body-md focus:outline-none" 
                  id="email" 
                  name="email" 
                  placeholder="name@agency.gov" 
                  required 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              {/* Password Field */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="font-label-md text-label-md text-on-surface block" htmlFor="password">Password</label>
                  <Link to="/forgot-password" className="font-label-sm text-label-sm text-secondary hover:underline transition-all">Forgot Password?</Link>
                </div>
                <input 
                  className="w-full h-12 px-4 border border-outline-variant rounded-lg bg-surface focus:ring-2 focus:ring-secondary focus:border-secondary transition-all font-body-md text-body-md focus:outline-none" 
                  id="password" 
                  name="password" 
                  placeholder="••••••••" 
                  required 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              
              {error && <p className="text-error text-label-sm font-label-sm">{error}</p>}

              {/* Secure Login Button */}
              <button 
                className="w-full h-[52px] bg-primary text-on-primary font-label-md text-label-md rounded-lg flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.98] transition-all shadow-md mt-4 disabled:opacity-70" 
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Authenticating...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                    Secure Login
                  </>
                )}
              </button>
              
              <div className="text-center pt-2">
                 <span className="font-label-sm text-on-surface-variant">Don't have an account? </span>
                 <Link to="/register" className="font-label-sm text-secondary hover:underline transition-all">Register Identity</Link>
              </div>
            </form>
          </div>

          {/* Institutional Trust Indicator */}
          <div className="flex flex-col items-center gap-4 py-2">
            <div className="flex items-center gap-2 opacity-60">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
              <span className="text-xs uppercase tracking-widest font-semibold">End-to-End Encrypted</span>
            </div>
            {/* Subtle visual anchor image */}
            <div className="w-full h-28 md:h-32 rounded-xl overflow-hidden relative border border-outline-variant grayscale opacity-40">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAifkTnxnueEt96MPmezJG2xLDg2XHkS5Xz_6YagmJlf_fBKBAHWeME_WXqypEcaRbWO4hISwaDbIEDiYI406J7M49ZbNKAFmjuJmU-WICf1FkXQ9MvHWuRZyvK9c7IXmaYgBLvd0-oXKUX60dstByRTRWRlTMlFYO8G-SUTRxTRCbngGfc4qP7wjVRbLftASEkeyEFBam82eI9MutKl4FpwtainG2Xv5q9wm5H3WZega-H9EGh0oAwg"
                alt="Government portal building"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent"></div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 border-t border-outline-variant bg-surface-container-low mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-4 max-w-container-max mx-auto text-center">
          <div className="flex flex-col md:items-start gap-1">
            <span className="text-xs font-bold text-on-surface uppercase">VOTEKINETIC</span>
            <span className="text-[11px] text-on-surface-variant">© 2024 VOTEKINETIC - Secured by State-Grade Encryption</span>
          </div>
          <nav className="flex flex-wrap justify-center gap-4">
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a>
            <a className="text-xs text-on-surface-variant hover:text-primary transition-colors" href="#">Security Disclosure</a>
          </nav>
        </div>
      </footer>
    </div>
  );
};
