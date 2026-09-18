import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Languages, Eye, Type, Volume2, CheckCircle2, ArrowLeft } from 'lucide-react';

export const AccessibilityLanguage: React.FC = () => {
  const navigate = useNavigate();
  const [activeLang, setActiveLang] = useState('English (US)');
  const [highContrast, setHighContrast] = useState(true);
  const [largeText, setLargeText] = useState(false);
  const [screenReader, setScreenReader] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const languages = [
    { id: 'en', label: 'English (US)', code: 'EN-US' },
    { id: 'es', label: 'Español (ES)', code: 'ES-EU' },
    { id: 'fr', label: 'Français (FR)', code: 'FR-QC' },
    { id: 'vi', label: 'Tiếng Việt (VN)', code: 'VI-VN' }
  ];

  const handleSave = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        {/* Header Title Banner */}
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp status="live" label="WCAG AAA COMPLIANCE" size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">STANDARD ISO-9241</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            ACCESSIBILITY & LOCALE
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            Configure typography scales, high-contrast monochrome rendering, screen-reader optimizations, and ballot language.
          </p>
        </div>

        {savedNotice && (
          <div className="p-3.5 bg-emerald-100 border-2 border-emerald-800 text-emerald-900 font-mono text-xs flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>PREFERENCES CACHED IN LOCAL ENCLAVE SANDBOX.</span>
          </div>
        )}

        {/* Primary Language Card */}
        <CivicCard
          headerPrefix="// LOCALE REGISTRATION"
          title="ELECTORAL BALLOT LANGUAGE"
          shadow="md"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {languages.map(lang => {
                const isActive = activeLang === lang.label;
                return (
                  <div
                    key={lang.id}
                    onClick={() => setActiveLang(lang.label)}
                    className={`p-4 border-2 cursor-pointer transition-all flex items-center justify-between select-none ${
                      isActive
                        ? 'border-ink bg-paper shadow-brutal'
                        : 'border-wire-subtle bg-canvas hover:border-ink'
                    }`}
                  >
                    <div className="space-y-0.5">
                      <span className="font-display font-bold text-sm uppercase text-ink block">
                        {lang.label}
                      </span>
                      <span className="font-mono text-[10px] text-ink-muted">
                        LOCALE CODE: {lang.code}
                      </span>
                    </div>
                    <span className="font-mono text-xs font-bold">
                      {isActive ? '[■ SELECTED]' : '[ ]'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </CivicCard>

        {/* Display Controls Card */}
        <CivicCard
          headerPrefix="// ERGONOMICS & OPTICS"
          title="DISPLAY & INTERACTION POLICIES"
          shadow="md"
        >
          <div className="space-y-4">
            {/* High Contrast */}
            <div className="p-4 bg-canvas border-2 border-ink flex items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Eye size={16} className="text-ink" />
                  <span className="font-display font-bold text-sm uppercase text-ink">
                    High-Contrast Architectural Mode
                  </span>
                </div>
                <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                  Enforces 21:1 stark ink-on-paper monochrome borders and zero ambient blurs.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setHighContrast(!highContrast)}
                className={`w-14 h-7 border-2 border-ink transition-colors relative flex items-center px-0.5 ${
                  highContrast ? 'bg-ink text-paper' : 'bg-neutral-200 text-ink'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-paper border border-ink transition-transform ${
                    highContrast ? 'translate-x-7 bg-white' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Large Text */}
            <div className="p-4 bg-canvas border-2 border-ink flex items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Type size={16} className="text-ink" />
                  <span className="font-display font-bold text-sm uppercase text-ink">
                    Expanded Typographic Scale
                  </span>
                </div>
                <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                  Scales all ballot questions and candidate manifestos by +25% for readability.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLargeText(!largeText)}
                className={`w-14 h-7 border-2 border-ink transition-colors relative flex items-center px-0.5 ${
                  largeText ? 'bg-ink text-paper' : 'bg-neutral-200 text-ink'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-paper border border-ink transition-transform ${
                    largeText ? 'translate-x-7 bg-white' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Screen Reader Optimization */}
            <div className="p-4 bg-canvas border-2 border-ink flex items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Volume2 size={16} className="text-ink" />
                  <span className="font-display font-bold text-sm uppercase text-ink">
                    Screen Reader & Audio Assist
                  </span>
                </div>
                <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                  Annotates all punch-card elements with ARIA live region status stamps.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setScreenReader(!screenReader)}
                className={`w-14 h-7 border-2 border-ink transition-colors relative flex items-center px-0.5 ${
                  screenReader ? 'bg-ink text-paper' : 'bg-neutral-200 text-ink'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-paper border border-ink transition-transform ${
                    screenReader ? 'translate-x-7 bg-white' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </CivicCard>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
          <BrutalistButton
            variant="primary"
            size="lg"
            fullWidth
            onClick={handleSave}
            icon={<CheckCircle2 size={18} />}
          >
            COMMIT ACCESSIBILITY PREFERENCES
          </BrutalistButton>
          <BrutalistButton
            variant="outline"
            size="lg"
            fullWidth
            onClick={() => navigate('/dashboard')}
            icon={<ArrowLeft size={18} />}
          >
            RETURN TO DASHBOARD
          </BrutalistButton>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
