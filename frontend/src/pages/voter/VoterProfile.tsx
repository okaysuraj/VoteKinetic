import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/account';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { User, Key, ShieldCheck, Copy, Check, Lock, AlertTriangle, CheckCircle2, Save } from 'lucide-react';

interface ProfileRecord {
  id: string;
  email: string;
  displayName?: string | null;
  createdAt?: string;
  roles?: Array<{ role: { name: string }; organization?: { name: string } | null }>;
  preferences?: Record<string, any> | null;
}

export const VoterProfile: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<ProfileRecord | null>(null);
  const [displayName, setDisplayName] = useState('');
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    Promise.all([
      userApi.getProfile(user),
      userApi.getActivityLogs(user).catch(() => ({ activity: [] })),
    ])
      .then(([profileRes, logsRes]: [any, any]) => {
        const p: ProfileRecord | null = profileRes?.user || null;
        setProfile(p);
        setDisplayName(p?.displayName || user.displayName || '');
        setLogs(logsRes?.activity || []);
      })
      .catch((err: any) => {
        setError(err?.message || 'Failed to load profile from server.');
      })
      .finally(() => setLoading(false));
  }, [user]);

  const voterId = profile?.id || (user?.uid ? `VK-${user.uid.slice(0, 8).toUpperCase()}` : 'UNAVAILABLE');
  const roleNames = profile?.roles?.map(r => r.role.name) || [];

  const handleCopyId = () => {
    navigator.clipboard.writeText(voterId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setSaveMessage(null);
    setError(null);
    try {
      const res: any = await userApi.updateProfile(user, { displayName: displayName.trim() });
      setProfile(prev => ({ ...(prev || { id: voterId, email: user.email || '' }), ...(res?.user || {}) }));
      setSaveMessage('Profile updated and persisted to the database.');
    } catch (err: any) {
      setError(err?.message || 'Failed to save profile changes.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp
              status={user?.emailVerified ? 'verified' : 'pending'}
              label={user?.emailVerified ? 'EMAIL VERIFIED' : 'EMAIL UNVERIFIED'}
              size="sm"
            />
            <span className="font-mono text-[11px] text-ink-muted uppercase">USER PROFILE</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            VOTER CREDENTIAL DOSSIER
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            View and update your persisted VoteKinetic account record and inspect recent audit activity.
          </p>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border-2 border-civic-red text-civic-red font-mono text-xs font-bold flex items-center gap-2">
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        )}

        {saveMessage && (
          <div className="p-4 bg-emerald-50 border-2 border-emerald-800 text-emerald-900 font-mono text-xs font-bold flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>{saveMessage}</span>
          </div>
        )}

        {/* Master Voter Keycard */}
        <div className="p-6 bg-paper border-2 border-ink shadow-brutal flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 border-2 border-ink bg-canvas flex items-center justify-center text-ink shrink-0">
              <User size={36} strokeWidth={2} />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-display font-extrabold text-2xl uppercase text-ink">
                  {loading ? 'LOADING...' : profile?.displayName || user?.displayName || user?.email?.split('@')[0] || 'Voter'}
                </h2>
                {roleNames.map(r => (
                  <span key={r} className="font-mono text-[10px] font-bold px-2 py-0.5 bg-ink text-paper uppercase">
                    {r}
                  </span>
                ))}
              </div>
              <p className="font-mono text-xs text-ink-secondary">
                {profile?.email || user?.email || 'No email'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 border-2 border-ink bg-canvas p-2 shrink-0 self-stretch sm:self-auto justify-between">
            <div className="px-2">
              <span className="font-mono text-[10px] text-ink-muted uppercase block">
                RECORD ID
              </span>
              <code className="font-mono text-xs font-bold text-ink tracking-wider break-all">
                {voterId.length > 16 ? `${voterId.slice(0, 12)}...` : voterId}
              </code>
            </div>
            <button
              type="button"
              onClick={handleCopyId}
              className="p-2 border border-ink bg-paper hover:bg-neutral-100 active:translate-x-[1px] active:translate-y-[1px] transition-all font-mono text-xs font-bold flex items-center gap-1"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-700" />
                  <span className="text-emerald-700">COPIED</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>COPY</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Editable Profile + Security Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CivicCard headerPrefix="// DATABASE RECORD" title="EDIT PROFILE" shadow="md">
            <form className="space-y-4" onSubmit={handleSaveProfile}>
              <BrutalistInput
                label="Display Name"
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Your full name"
                disabled={loading}
              />
              <div className="font-mono text-xs space-y-2 border-t border-wire-subtle pt-3">
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">EMAIL:</span>
                  <span className="font-bold text-ink truncate">{profile?.email || user?.email}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">VERIFIED:</span>
                  <span className={`font-bold ${user?.emailVerified ? 'text-emerald-700' : 'text-amber-700'}`}>
                    {user?.emailVerified ? 'YES' : 'NO'}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-ink-muted">REGISTERED:</span>
                  <span className="font-bold text-ink">
                    {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString() : '—'}
                  </span>
                </div>
              </div>
              <BrutalistButton
                type="submit"
                variant="civic"
                size="md"
                fullWidth
                isLoading={saving}
                disabled={loading || saving}
                iconLeft={<Save size={16} />}
              >
                SAVE PROFILE
              </BrutalistButton>
            </form>
          </CivicCard>

          <CivicCard headerPrefix="// CREDENTIAL ACTIONS" title="SECURITY MANAGEMENT" shadow="md">
            <div className="space-y-3">
              <BrutalistButton
                variant="outline"
                size="md"
                fullWidth
                onClick={() => navigate('/reset-password')}
                iconLeft={<Key size={16} />}
              >
                UPDATE PASSWORD
              </BrutalistButton>
              <BrutalistButton
                variant="outline"
                size="md"
                fullWidth
                onClick={() => navigate('/voter/security')}
                iconLeft={<Lock size={16} />}
              >
                ACTIVE SESSIONS
              </BrutalistButton>
              <BrutalistButton
                variant="outline"
                size="md"
                fullWidth
                onClick={() => navigate('/voter/logs')}
                iconLeft={<ShieldCheck size={16} />}
              >
                VIEW ACTIVITY LOGS ({logs.length})
              </BrutalistButton>
              {!user?.emailVerified && (
                <BrutalistButton
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={() => navigate('/verify-email')}
                >
                  VERIFY EMAIL ADDRESS
                </BrutalistButton>
              )}
            </div>
          </CivicCard>
        </div>

        {/* Recent Activity Summary */}
        <CivicCard headerPrefix="// AUDIT TRAIL" title="RECENT ACCOUNT ACTIVITY" shadow="md">
          {loading ? (
            <div className="py-6 text-center font-mono text-xs text-ink-muted">LOADING ACTIVITY...</div>
          ) : logs.length === 0 ? (
            <div className="py-6 text-center font-mono text-xs text-ink-muted">
              No account audit events recorded yet.
            </div>
          ) : (
            <div className="space-y-2">
              {logs.slice(0, 5).map((entry: any) => (
                <div
                  key={entry.id}
                  className="p-3 bg-canvas border border-wire-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs"
                >
                  <span className="font-bold text-ink">{entry.action}</span>
                  <span className="text-ink-muted">
                    {entry.createdAt ? new Date(entry.createdAt).toLocaleString() : '—'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
