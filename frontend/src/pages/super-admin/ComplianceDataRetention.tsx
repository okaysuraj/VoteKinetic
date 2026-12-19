import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { platformSettingsApi, type PlatformSettingsData } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Save, Lock, Archive, AlertCircle, CheckCircle2 } from 'lucide-react';

export const ComplianceDataRetention: React.FC = () => {
  const { user } = useAuth();
  const [settings, setSettings] = useState<PlatformSettingsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      setLoading(true);
      setError('');
      try {
        const res = await platformSettingsApi.get(user);
        if (active) setSettings(res.settings);
      } catch (err: any) {
        if (active) setError(err?.message || 'Failed to load platform settings.');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [user]);

  const updateField = <K extends keyof PlatformSettingsData>(key: K, value: PlatformSettingsData[K]) => {
    setSettings((prev) => (prev ? { ...prev, [key]: value } : prev));
    setSaved(false);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !settings) return;
    setSaving(true);
    setError('');
    setSaved(false);
    try {
      const res = await platformSettingsApi.update(user, {
        maintenanceMode: settings.maintenanceMode,
        defaultTimezone: settings.defaultTimezone,
        auditLogRetention: settings.auditLogRetention,
        sessionTimeoutMinutes: Number(settings.sessionTimeoutMinutes),
        encryptionStrength: settings.encryptionStrength,
        biometricEnforcement: settings.biometricEnforcement,
        ipWhitelisting: settings.ipWhitelisting,
        fraudDetection: settings.fraudDetection,
      });
      setSettings(res.settings);
      setSaved(true);
    } catch (err: any) {
      setError(err?.message || 'Failed to save platform settings.');
    } finally {
      setSaving(false);
    }
  };

  const ToggleRow = ({
    label,
    desc,
    value,
    onToggle,
  }: {
    label: string;
    desc: string;
    value: boolean;
    onToggle: () => void;
  }) => (
    <div className="bg-canvas border-2 border-ink p-4 flex items-center justify-between gap-4">
      <div>
        <h4 className="font-display font-bold text-xs uppercase text-ink">{label}</h4>
        <p className="font-sans text-xs text-ink-secondary">{desc}</p>
      </div>
      <button
        type="button"
        onClick={onToggle}
        className={`w-12 h-6 border-2 border-ink relative shrink-0 transition-colors ${
          value ? 'bg-ink' : 'bg-paper'
        }`}
      >
        <div
          className={`w-4 h-4 border border-ink transition-transform ${
            value ? 'bg-paper translate-x-6' : 'bg-ink translate-x-0.5'
          }`}
        />
      </button>
    </div>
  );

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/super-admin" className="hover:text-ink hover:underline">
            PLATFORM
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            COMPLIANCE & PLATFORM SETTINGS
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp
                  status={settings?.maintenanceMode ? 'pending' : 'verified'}
                  label={settings?.maintenanceMode ? 'MAINTENANCE MODE' : 'NORMAL OPERATION'}
                  size="sm"
                />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // PERSISTED PLATFORM SETTINGS
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                COMPLIANCE & DATA RETENTION
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-xl leading-relaxed">
                Read and update global platform governance, security enforcement, session timeouts, and audit retention directly in PostgreSQL.
              </p>
            </div>

            <Link to="/super-admin">
              <BrutalistButton variant="secondary" size="md">
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                Root Console
              </BrutalistButton>
            </Link>
          </div>
        </section>

        {error && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{error}</span>
          </div>
        )}

        {saved && (
          <div className="bg-emerald-50 border-2 border-emerald-700 p-3 flex items-center gap-2 text-xs font-mono font-bold text-emerald-900">
            <CheckCircle2 size={16} />
            <span>Platform compliance settings saved.</span>
          </div>
        )}

        {loading || !settings ? (
          <div className="bg-paper border-2 border-ink p-12 text-center font-mono text-xs text-ink-muted">
            {loading ? 'Loading platform settings...' : 'Unable to load settings.'}
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-6">
            <div className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-6">
              <div className="border-b-2 border-ink pb-3 flex items-center justify-between">
                <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
                  <Archive className="w-4 h-4" />
                  Retention, Timezone & Cryptography
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-mono text-xs font-bold text-ink uppercase block">
                    Audit Log Retention Policy
                  </label>
                  <input
                    type="text"
                    value={settings.auditLogRetention}
                    onChange={(e) => updateField('auditLogRetention', e.target.value)}
                    placeholder="e.g. 7 Years"
                    className="w-full px-3.5 py-2.5 bg-canvas border-2 border-ink font-mono text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-xs font-bold text-ink uppercase block">
                    Session Timeout (Minutes)
                  </label>
                  <input
                    type="number"
                    min={5}
                    max={1440}
                    value={settings.sessionTimeoutMinutes}
                    onChange={(e) => updateField('sessionTimeoutMinutes', Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-canvas border-2 border-ink font-mono text-xs focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-xs font-bold text-ink uppercase block">
                    Default Timezone
                  </label>
                  <select
                    value={settings.defaultTimezone}
                    onChange={(e) => updateField('defaultTimezone', e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-canvas border-2 border-ink font-mono text-xs font-bold focus:outline-none"
                  >
                    <option value="UTC">UTC</option>
                    <option value="America/New_York">America/New_York</option>
                    <option value="America/Chicago">America/Chicago</option>
                    <option value="America/Los_Angeles">America/Los_Angeles</option>
                    <option value="Europe/London">Europe/London</option>
                    <option value="Asia/Kolkata">Asia/Kolkata</option>
                    <option value="Asia/Tokyo">Asia/Tokyo</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-xs font-bold text-ink uppercase block">
                    Encryption Strength
                  </label>
                  <select
                    value={settings.encryptionStrength}
                    onChange={(e) => updateField('encryptionStrength', e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-canvas border-2 border-ink font-mono text-xs font-bold focus:outline-none"
                  >
                    <option value="RSA-2048">RSA-2048</option>
                    <option value="RSA-4096">RSA-4096</option>
                    <option value="AES-256-GCM">AES-256-GCM</option>
                  </select>
                </div>
              </div>

              <div className="border-t-2 border-ink pt-6 space-y-4">
                <h3 className="font-display font-bold text-sm uppercase text-ink flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Security & Operational Controls
                </h3>

                <div className="space-y-3">
                  <ToggleRow
                    label="Maintenance Mode"
                    desc="Temporarily restrict platform operations during scheduled maintenance."
                    value={settings.maintenanceMode}
                    onToggle={() => updateField('maintenanceMode', !settings.maintenanceMode)}
                  />
                  <ToggleRow
                    label="Biometric Enforcement"
                    desc="Require biometric / hardware passkey checks where supported."
                    value={settings.biometricEnforcement}
                    onToggle={() => updateField('biometricEnforcement', !settings.biometricEnforcement)}
                  />
                  <ToggleRow
                    label="IP Whitelisting"
                    desc="Enforce trusted IP allowlists for sensitive administrative routes."
                    value={settings.ipWhitelisting}
                    onToggle={() => updateField('ipWhitelisting', !settings.ipWhitelisting)}
                  />
                  <ToggleRow
                    label="Automated Fraud Detection"
                    desc="Enable anomaly monitoring across voting token requests and submissions."
                    value={settings.fraudDetection}
                    onToggle={() => updateField('fraudDetection', !settings.fraudDetection)}
                  />
                </div>
              </div>

              <div className="border-t-2 border-ink pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="font-mono text-xs text-ink-secondary">
                  // Changes persist immediately in platform settings table.
                </span>

                <BrutalistButton
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={saving}
                  className="w-full sm:w-auto"
                >
                  <Save className="w-4 h-4 mr-1.5" />
                  {saving ? 'SAVING...' : 'Save Platform Settings'}
                </BrutalistButton>
              </div>
            </div>
          </form>
        )}
      </main>

      <CivicFooter />
    </div>
  );
};
