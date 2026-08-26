import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const AccessibilityLanguage = () => {
  const navigate = useNavigate();
  const [activeLang, setActiveLang] = useState('English (US)');
  const [highContrast, setHighContrast] = useState(true);
  const [largeText, setLargeText] = useState(false);
  const [screenReader, setScreenReader] = useState(false);

  const languages = [
    { id: 'en', label: 'English (US)' },
    { id: 'es', label: 'Español (ES)' },
    { id: 'fr', label: 'Français (FR)' },
    { id: 'vi', label: 'Tiếng Việt (VN)' }
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-headline-md font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/dashboard')}>
            VOTEKINETIC
          </div>
          <nav className="flex gap-8 items-center text-sm font-medium">
            <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/dashboard">Dashboard</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/voter/elections">Ballots</Link>
            <Link className="text-secondary border-b-2 border-secondary pb-1 font-semibold" to="/voter/accessibility">Accessibility</Link>
          </nav>
          <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-primary">account_circle</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-10 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Accessibility & Language</h1>
          <p className="text-xs md:text-sm text-on-surface-variant">Customize your voting experience for optimal clarity and ease of use.</p>
        </div>

        {/* Primary Language Card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 md:p-6 shadow-sm">
          <div className="flex items-center gap-2 text-primary font-bold text-base mb-4">
            <span className="material-symbols-outlined text-[20px]">language</span>
            <h3>Primary Language</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {languages.map(lang => {
              const isActive = activeLang === lang.label;
              return (
                <div 
                  key={lang.id}
                  onClick={() => setActiveLang(lang.label)}
                  className={`p-3.5 rounded-xl border-2 flex items-center justify-between cursor-pointer transition-all ${
                    isActive 
                      ? 'border-primary bg-secondary-container/10' 
                      : 'border-outline-variant hover:border-outline bg-surface-container-lowest'
                  }`}
                >
                  <span className="font-bold text-xs md:text-sm text-on-surface">{lang.label}</span>
                  {isActive && (
                    <span className="material-symbols-outlined text-secondary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      check_circle
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Accessibility Preferences Card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 md:p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 text-primary font-bold text-base mb-2">
            <span className="material-symbols-outlined text-[20px]">accessibility_new</span>
            <h3>Display & Interaction</h3>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs md:text-sm font-bold text-primary">High Contrast Mode</p>
              <p className="text-[11px] text-on-surface-variant">Increased color contrast for high visibility.</p>
            </div>
            <button 
              onClick={() => setHighContrast(!highContrast)}
              className={`w-10 h-5 rounded-full transition-colors relative p-0.5 shrink-0 ${highContrast ? 'bg-primary' : 'bg-surface-container-highest'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${highContrast ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </button>
          </div>

          <div className="flex items-center justify-between border-t border-outline-variant/40 pt-3">
            <div>
              <p className="text-xs md:text-sm font-bold text-primary">Large Typography</p>
              <p className="text-[11px] text-on-surface-variant">Increase text scale across all ballot items.</p>
            </div>
            <button 
              onClick={() => setLargeText(!largeText)}
              className={`w-10 h-5 rounded-full transition-colors relative p-0.5 shrink-0 ${largeText ? 'bg-primary' : 'bg-surface-container-highest'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${largeText ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </button>
          </div>

          <div className="flex items-center justify-between border-t border-outline-variant/40 pt-3">
            <div>
              <p className="text-xs md:text-sm font-bold text-primary">Screen Reader Optimization</p>
              <p className="text-[11px] text-on-surface-variant">Enhanced ARIA labels and simplified navigation.</p>
            </div>
            <button 
              onClick={() => setScreenReader(!screenReader)}
              className={`w-10 h-5 rounded-full transition-colors relative p-0.5 shrink-0 ${screenReader ? 'bg-primary' : 'bg-surface-container-highest'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform ${screenReader ? 'translate-x-5' : 'translate-x-0'}`}></div>
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
