import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/account';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Laptop, ShieldCheck, LogOut, CheckCircle2, ShieldAlert, AlertTriangle, Trash2 } from 'lucide-react';

interface SessionRecord {
  id: string;
  deviceInfo?: string | null;
  ipAddress?: string | null;
  userAgent?: string | null;
  lastActive?: string | null;
  createdAt?: string | null;
}

export const SecuritySessionManagement: React.FC = () => {
  const { user } = useAuth();
  const [sessions, setSessions] = useState<SessionRecord[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [revokingId, setRevokingId] = useState<string | null>(null);
  const [revokingAll, setRevokingAll] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const [sessionsRes, logsRes] = await Promise.all([
        userApi.getSessions(user),
        userApi.getActivityLogs(user).catch(() => ({ activity: [] })),
      ]);
      setSessions(sessionsRes?.sessions || []);
      setLogs(logsRes?.activity || []);
    } catch (err: any) {
      setError(err?.message || 'Failed to load sessions.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const handleRevokeOne = async (sessionId: string) => {
    if (!user) return;
    setRevokingId(sessionId);
    setNotice(null);
    setError(null);
    try {
      await userApi.revokeSession(user, sessionId);
      setSessions(prev => prev.filter(s => s.id !== sessionId));
      setNotice(`Session ${sessionId} revoked.`);
    } catch (err: any) {
      setError(err?.message || 'Failed to revoke session.');
    } finally {
      setRevokingId(null);
    }
  };

  const handleRevokeAll = async () => {
    if (!user || sessions.length === 0) return;
    setRevokingAll(true);
    setNotice(null);
    setError(null);
    try {
      await Promise.all(sessions.map(s => userApi.revokeSession(user, s.id)));
      setSessions([]);
      setNotice('All recorded database sessions have been revoked.');
    } catch (err: any) {
      setError(err?.message || 'Failed to revoke one or more sessions.');
      await loadData();
    } finally {
      setRevokingAll(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp status="live" label={`${sessions.length} SESSIONS`} size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">SESSION MANAGEMENT</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            SECURITY & SESSIONS
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            Inspect and revoke active device sessions recorded for your VoteKinetic account.
          </p>
        </div>

        {notice && (
          <div className="p-4 bg-emerald-100 border-2 border-emerald-800 text-emerald-900 font-mono text-xs flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>{notice}</span>
          </div>
        )}

        {error && (
          <div className="p-4 bg-red-50 border-2 border-civic-red text-civic-red font-mono text-xs font-bold flex items-center gap-2">
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        )}

        <CivicCard headerPrefix="// SESSION REGISTRY" title="ACTIVE DATABASE SESSIONS" shadow="md">
          {loading ? (
            <div className="py-8 text-center font-mono text-xs text-ink-muted">LOADING SESSIONS...</div>
          ) : sessions.length === 0 ? (
            <div className="py-8 text-center font-mono text-xs text-ink-muted space-y-2">
              <p>No active device session records are stored for your account.</p>
              <p className="text-[11px]">Authentication tokens are managed by Firebase Auth.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {sessions.map((session) => (
                <div key={session.id} className="p-4 bg-canvas border-2 border-ink space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 border border-ink bg-paper flex items-center justify-center text-ink shrink-0">
                        <Laptop size={20} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-display font-bold text-sm uppercase text-ink break-words">
                          {session.deviceInfo || session.userAgent || `Session ${session.id.slice(0, 8)}`}
                        </h4>
                        <p className="font-mono text-[11px] text-ink-muted break-all">
                          ID: {session.id}
                        </p>
                      </div>
                    </div>
                    <BrutalistButton
                      variant="danger"
                      size="sm"
                      isLoading={revokingId === session.id}
                      disabled={revokingId === session.id || revokingAll}
                      onClick={() => handleRevokeOne(session.id)}
                      iconLeft={<Trash2 size={14} />}
                    >
                      REVOKE
                    </BrutalistButton>
                  </div>
                  <div className="font-mono text-[11px] text-ink-secondary border-t border-wire-subtle pt-2 flex flex-wrap justify-between gap-2">
                    <span>
                      LAST ACTIVE:{' '}
                      {session.lastActive ? new Date(session.lastActive).toLocaleString() : '—'}
                    </span>
                    <span>IP: {session.ipAddress || 'NOT RECORDED'}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CivicCard>

        <CivicCard headerPrefix="// SECURITY EVENTS" title="RECENT ACTIVITY LOGS" shadow="md">
          {loading ? (
            <div className="py-6 text-center font-mono text-xs text-ink-muted">LOADING EVENTS...</div>
          ) : logs.length === 0 ? (
            <div className="py-6 text-center font-mono text-xs text-ink-muted">
              No recent security events recorded.
            </div>
          ) : (
            <div className="space-y-2">
              {logs.slice(0, 6).map(log => (
                <div
                  key={log.id}
                  className="p-3 bg-canvas border border-wire-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck size={14} className="text-emerald-700 shrink-0" />
                    <span className="font-bold text-ink">{log.action}</span>
                  </div>
                  <span className="text-ink-muted">
                    {log.createdAt ? new Date(log.createdAt).toLocaleString() : '—'}
                  </span>
                </div>
              ))}
              <div className="pt-2">
                <Link to="/voter/logs" className="font-mono text-xs text-civic-blue font-bold hover:underline">
                  View all activity logs →
                </Link>
              </div>
            </div>
          )}
        </CivicCard>

        <div className="p-5 bg-paper border-2 border-ink shadow-brutal flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-start gap-3">
            <ShieldAlert size={20} className="text-civic-red shrink-0 mt-0.5" />
            <div>
              <h3 className="font-display font-bold text-sm uppercase text-ink">
                Revoke All Recorded Sessions
              </h3>
              <p className="font-sans text-xs text-ink-secondary mt-0.5 leading-relaxed">
                Removes every session entry stored for your account in the database.
              </p>
            </div>
          </div>
          <BrutalistButton
            variant="danger"
            size="md"
            onClick={handleRevokeAll}
            isLoading={revokingAll}
            disabled={sessions.length === 0 || revokingAll}
            iconLeft={<LogOut size={16} />}
            className="shrink-0 w-full sm:w-auto"
          >
            REVOKE ALL SESSIONS
          </BrutalistButton>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
