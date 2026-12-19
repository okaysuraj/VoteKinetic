import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/account';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Eye, Type, Volume2, CheckCircle2, ArrowLeft, AlertTriangle, Minimize2 } from 'lucide-react';

export const AccessibilityLanguage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const osReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [activeLang, setActiveLang] = useState('en');
  const [highContrast, setHighContrast] = useState(true);
  const [largeText, setLargeText] = useState(false);
  const [screenReader, setScreenReader] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(Boolean(osReducedMotion));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const languages = [
    { id: 'en', label: 'English (US)', code: 'EN-US' },
    { id: 'es', label: 'Español (ES)', code: 'ES-EU' },
    { id: 'fr', label: 'Français (FR)', code: 'FR-QC' },
    { id: 'vi', label: 'Tiếng Việt (VN)', code: 'VI-VN' },
  ];

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    userApi.getProfile(user)
      .then((res: any) => {
        const prefs = res?.user?.preferences || {};
        if (typeof prefs.language === 'string') setActiveLang(prefs.language);
        if (typeof prefs.highContrast === 'boolean') setHighContrast(prefs.highContrast);
        if (typeof prefs.largeText === 'boolean') setLargeText(prefs.largeText);
        if (typeof prefs.screenReader === 'boolean') setScreenReader(prefs.screenReader);
        if (typeof prefs.reducedMotion === 'boolean') {
          setReducedMotion(prefs.reducedMotion || Boolean(osReducedMotion));
        }
      })
      .catch((err: any) => setError(err?.message || 'Failed to load saved preferences.'))
      .finally(() => setLoading(false));
  }, [user, osReducedMotion]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    setSavedNotice(null);
    setError(null);
    try {
      await userApi.updateProfile(user, {
        preferences: {
          language: activeLang,
          highContrast,
          largeText,
          screenReader,
          reducedMotion,
        },
      });
      setSavedNotice('Accessibility and language preferences saved to your account.');
    } catch (err: any) {
      setError(err?.message || 'Failed to save preferences.');
    } finally {
      setSaving(false);
    }
  };

  const renderToggle = (checked: boolean, onToggle: () => void, label: string) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onToggle}
      disabled={loading}
      className={`w-14 h-7 border-2 border-ink relative flex items-center px-0.5 shrink-0 ${
        reducedMotion ? '' : 'transition-colors'
      } ${checked ? 'bg-ink text-paper' : 'bg-neutral-200 text-ink'}`}
    >
      <div
        className={`w-5 h-5 bg-paper border border-ink ${
          reducedMotion ? '' : 'transition-transform'
        } ${checked ? 'translate-x-7 bg-white' : 'translate-x-0'}`}
      />
    </button>
  );

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp status="live" label="ACCOUNT PREFERENCES" size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">
              {osReducedMotion ? 'OS REDUCED MOTION: ON' : 'OS REDUCED MOTION: OFF'}
            </span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            ACCESSIBILITY &amp; LOCALE
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            Configure display and language preferences persisted in your VoteKinetic user profile.
          </p>
        </div>

        {savedNotice && (
          <div className="p-3.5 bg-emerald-100 border-2 border-emerald-800 text-emerald-900 font-mono text-xs flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>{savedNotice}</span>
          </div>
        )}

        {error && (
          <div className="p-3.5 bg-red-50 border-2 border-civic-red text-civic-red font-mono text-xs font-bold flex items-center gap-2">
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        )}

        <CivicCard headerPrefix="// LOCALE" title="PREFERRED BALLOT LANGUAGE" shadow="md">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {languages.map(lang => {
              const isActive = activeLang === lang.id;
              return (
                <button
                  type="button"
                  key={lang.id}
                  onClick={() => setActiveLang(lang.id)}
                  disabled={loading}
                  className={`p-4 border-2 text-left flex items-center justify-between ${
                    reducedMotion ? '' : 'transition-all'
                  } ${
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
                    {isActive ? '[■]' : '[ ]'}
                  </span>
                </button>
              );
            })}
          </div>
        </CivicCard>

        <CivicCard headerPrefix="// DISPLAY" title="DISPLAY & MOTION PREFERENCES" shadow="md">
          <div className="space-y-4">
            <div className="p-4 bg-canvas border-2 border-ink flex items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Eye size={16} className="text-ink" />
                  <span className="font-display font-bold text-sm uppercase text-ink">
                    High-Contrast Mode
                  </span>
                </div>
                <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                  High-contrast ink-on-paper borders for maximum legibility.
                </p>
              </div>
              {renderToggle(highContrast, () => setHighContrast(v => !v), 'Toggle high contrast')}
            </div>

            <div className="p-4 bg-canvas border-2 border-ink flex items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Type size={16} className="text-ink" />
                  <span className="font-display font-bold text-sm uppercase text-ink">
                    Expanded Typographic Scale
                  </span>
                </div>
                <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                  Request larger ballot text sizing across sessions.
                </p>
              </div>
              {renderToggle(largeText, () => setLargeText(v => !v), 'Toggle large text')}
            </div>

            <div className="p-4 bg-canvas border-2 border-ink flex items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Volume2 size={16} className="text-ink" />
                  <span className="font-display font-bold text-sm uppercase text-ink">
                    Screen Reader Optimization
                  </span>
                </div>
                <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                  Preference for assistive technology announcements.
                </p>
              </div>
              {renderToggle(screenReader, () => setScreenReader(v => !v), 'Toggle screen reader mode')}
            </div>

            <div className="p-4 bg-canvas border-2 border-ink flex items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Minimize2 size={16} className="text-ink" />
                  <span className="font-display font-bold text-sm uppercase text-ink">
                    Reduced Motion
                  </span>
                </div>
                <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                  {osReducedMotion
                    ? 'Respecting your OS prefers-reduced-motion setting.'
                    : 'Disable interface transitions and animations.'}
                </p>
              </div>
              {renderToggle(
                reducedMotion,
                () => setReducedMotion(v => (osReducedMotion ? true : !v)),
                'Toggle reduced motion'
              )}
            </div>
          </div>
        </CivicCard>

        <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
          <BrutalistButton
            variant="primary"
            size="lg"
            fullWidth
            isLoading={saving}
            disabled={loading || saving}
            onClick={handleSave}
            iconLeft={<CheckCircle2 size={18} />}
          >
            SAVE PREFERENCES
          </BrutalistButton>
          <BrutalistButton
            variant="outline"
            size="lg"
            fullWidth
            onClick={() => navigate('/dashboard')}
            iconLeft={<ArrowLeft size={18} />}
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
