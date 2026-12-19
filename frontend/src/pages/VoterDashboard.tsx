// Primary Voter Dashboard and Civic Command Center.

import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { electionApi } from '../api/elections';
import { userApi } from '../api/account';
import { notificationApi } from '../api/notifications';
import { CivicHeader } from '../components/CivicHeader';
import { CivicFooter } from '../components/CivicFooter';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { BrutalistButton } from '../components/ui/BrutalistButton';
import { CivicCard } from '../components/ui/CivicCard';
import { StatusStamp } from '../components/ui/StatusStamp';
import { Vote, ShieldCheck, Clock, ArrowRight, Bell, Copy, Check } from 'lucide-react';

/**
 * VoterDashboard component presenting personal civic participation console
 * backed by live elections, notifications count, and user activity logs.
 */
export const VoterDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [elections, setElections] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [copiedHash, setCopiedHash] = useState(false);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    Promise.all([
      electionApi.listMyElections(user).catch(() => ({ elections: [] })),
      userApi.getActivityLogs(user).catch(() => ({ activity: [] })),
      notificationApi.list(user).catch(() => ({ notifications: [], unreadCount: 0 })),
    ])
      .then(([electionsRes, logsRes, notifRes]) => {
        setElections(electionsRes.elections || []);
        setLogs(logsRes.activity || []);
        setUnreadCount(notifRes.unreadCount ?? 0);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [user]);

  const parseDetails = (entry: any): Record<string, any> => {
    if (!entry?.details) return {};
    if (typeof entry.details === 'object') return entry.details;
    try {
      return JSON.parse(entry.details);
    } catch {
      return {};
    }
  };

  const latestVoteLog = logs.find((l: any) => {
    const action = String(l?.action || '').toUpperCase();
    const details = parseDetails(l);
    return (
      action === 'BALLOT_CAST_ANONYMOUS' ||
      action === 'VOTE_CAST' ||
      action === 'VOTE_SUBMITTED' ||
      Boolean(details.voteHash || details.receipt || details.hash)
    );
  });
  const latestDetails = latestVoteLog ? parseDetails(latestVoteLog) : {};
  const activeReceiptHash: string | null =
    latestDetails.voteHash || latestDetails.receipt || latestDetails.hash || null;

  const activeElectionsCount = elections.filter(e => e.status === 'ACTIVE').length;

  const handleCopyHash = () => {
    if (activeReceiptHash) {
      navigator.clipboard.writeText(activeReceiptHash);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 2000);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-8">
        {/* Masthead Profile Ribbon */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <StatusStamp
                  status={user?.emailVerified ? 'verified' : 'pending'}
                  label={user?.emailVerified ? 'EMAIL VERIFIED' : 'VERIFICATION PENDING'}
                  size="sm"
                />
                <span className="font-mono text-xs text-ink-muted uppercase tracking-wider">
                  // VOTER CONSOLE
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-ink">
                VOTER STATION: {user?.displayName || user?.email?.split('@')[0] || 'VOTER'}
              </h1>
              <p className="font-sans text-sm text-ink-secondary mt-1 max-w-2xl leading-relaxed">
                Inspect your eligible elections, cast RSA-2048 encrypted ballots, or verify an anonymous SHA-256 receipt.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link to="/voter/verification">
                <BrutalistButton variant="secondary" size="md">
                  Verify Receipt Hash
                </BrutalistButton>
              </Link>
              <Link to="/voter/security">
                <BrutalistButton variant="primary" size="md">
                  Security & Sessions
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Telemetry Bento Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Identity Card */}
          <CivicCard headerPrefix="// ACCOUNT" title="CREDENTIAL STATUS" shadow="default">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-ink-muted uppercase">Account ID</span>
              <code className="font-mono font-bold text-xs bg-canvas px-2 py-0.5 border border-wire/20">
                {user?.uid ? `VK-${user.uid.slice(0, 8).toUpperCase()}` : 'UNAVAILABLE'}
              </code>
            </div>
            <div className="space-y-1 mb-4">
              <div className="text-xl font-display font-bold uppercase text-ink flex items-center gap-2">
                <ShieldCheck size={22} className={user?.emailVerified ? 'text-civic-green' : 'text-amber-600'} />
                <span>{user?.emailVerified ? 'Verified' : 'Unverified Email'}</span>
              </div>
              <p className="font-sans text-xs text-ink-secondary truncate">
                {user?.email || 'No email on file'}
              </p>
            </div>
            <div className="mt-auto pt-4 border-t border-wire-hairline flex items-center justify-between text-xs font-mono">
              <span className="text-ink-muted">Profile:</span>
              <Link
                to={user?.emailVerified ? '/voter/profile' : '/verify-email'}
                className="text-civic-blue hover:underline font-bold"
              >
                {user?.emailVerified ? 'Manage Profile →' : 'Verify Email →'}
              </Link>
            </div>
          </CivicCard>

          {/* Eligible Elections Summary */}
          <CivicCard headerPrefix="// BALLOTS" title="ELIGIBLE ELECTIONS" shadow="default">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-ink-muted uppercase">Active Now</span>
              <span className="font-mono font-bold text-xs text-civic-blue">
                {activeElectionsCount} OPEN
              </span>
            </div>
            <div className="space-y-1 mb-4">
              <div className="text-3xl font-mono font-extrabold text-ink">
                {loading ? '—' : elections.length}
              </div>
              <p className="font-sans text-xs text-ink-secondary">
                Total elections listing your email on the eligible voter roll.
              </p>
            </div>
            <div className="mt-auto pt-4 border-t border-wire-hairline flex items-center justify-between text-xs font-mono">
              <span className="text-ink-muted">Registry:</span>
              <Link to="/voter/elections" className="text-civic-blue hover:underline font-bold">
                Browse All →
              </Link>
            </div>
          </CivicCard>

          {/* Notifications Summary */}
          <CivicCard headerPrefix="// INBOX" title="NOTIFICATIONS" shadow="default">
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-ink-muted uppercase">Unread Messages</span>
              <StatusStamp
                status={unreadCount > 0 ? 'live' : 'neutral'}
                label={unreadCount > 0 ? `${unreadCount} UNREAD` : 'ALL READ'}
                size="sm"
              />
            </div>
            <div className="space-y-1 mb-4">
              <div className="text-xl font-display font-bold uppercase text-ink flex items-center gap-2">
                <Bell size={20} />
                <span>{unreadCount} Pending</span>
              </div>
              <p className="font-sans text-xs text-ink-secondary">
                Election announcements and account notices from the backend inbox.
              </p>
            </div>
            <div className="mt-auto pt-4 border-t border-wire-hairline flex items-center justify-between text-xs font-mono">
              <Link to="/voter/notifications" className="text-civic-blue hover:underline font-bold">
                Open Notifications Inbox →
              </Link>
            </div>
          </CivicCard>
        </div>

        {/* Primary Operational Section: Active Ballots & Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Active Ballots Column (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b-2 border-ink pb-3">
              <div className="flex items-center gap-3">
                <Vote size={22} />
                <h2 className="font-display font-extrabold text-xl md:text-2xl uppercase tracking-tight text-ink">
                  MY ELIGIBLE BALLOTS
                </h2>
              </div>
              <Link
                to="/voter/elections"
                className="font-mono text-xs font-bold text-civic-blue hover:underline uppercase"
              >
                View Full Registry →
              </Link>
            </div>

            {loading ? (
              <div className="p-8 border-2 border-ink bg-paper text-center font-mono text-sm">
                LOADING ELIGIBLE ELECTIONS...
              </div>
            ) : elections.length > 0 ? (
              <div className="space-y-4">
                {elections.map((election, index) => {
                  const isActive = election.status === 'ACTIVE';
                  return (
                    <div
                      key={election.id}
                      className={`bg-paper border-2 border-ink p-5 md:p-6 transition-all ${
                        index === 0 ? 'shadow-brutal border-ink' : 'hover:shadow-brutal-sm'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            {isActive ? (
                              <StatusStamp status="live" label="POLLS OPEN" size="sm" />
                            ) : (
                              <StatusStamp status="closed" label={election.status} size="sm" />
                            )}
                            <span className="font-mono text-[11px] text-ink-muted uppercase">
                              ID: {election.id}
                            </span>
                          </div>
                          <h3 className="font-display font-bold text-lg md:text-xl text-ink uppercase tracking-tight">
                            {election.title}
                          </h3>
                        </div>

                        <div className="font-mono text-xs text-ink-muted sm:text-right shrink-0">
                          <span className="block text-[10px] uppercase tracking-widest text-ink-muted">
                            Closes On
                          </span>
                          <span className="text-ink font-semibold flex items-center gap-1 sm:justify-end">
                            <Clock size={12} />
                            {new Date(election.endDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <p className="font-sans text-xs md:text-sm text-ink-secondary mb-5 leading-relaxed">
                        {election.description || 'Registered election for eligible constituents.'}
                      </p>

                      <div className="pt-4 border-t border-wire-hairline flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="font-mono text-[11px] text-ink-muted flex items-center gap-2 w-full sm:w-auto">
                          <span>TYPE: {election.type || 'SINGLE_CHOICE'}</span>
                          <span>•</span>
                          <span>RSA-2048</span>
                        </div>

                        {isActive ? (
                          <BrutalistButton
                            variant="civic"
                            size="md"
                            className="w-full sm:w-auto"
                            onClick={() => navigate(`/voter/elections/${election.id}`)}
                            iconRight={<ArrowRight size={16} />}
                          >
                            OPEN ELECTION
                          </BrutalistButton>
                        ) : (
                          <BrutalistButton
                            variant="secondary"
                            size="md"
                            className="w-full sm:w-auto"
                            onClick={() => navigate(`/voter/elections/${election.id}`)}
                          >
                            VIEW DETAILS
                          </BrutalistButton>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 border-2 border-ink bg-paper text-center">
                <p className="font-mono text-sm text-ink-secondary mb-2">
                  No elections are currently assigned to your email.
                </p>
                <Link to="/voter/elections" className="font-mono text-xs text-civic-blue hover:underline">
                  Browse active ballots
                </Link>
              </div>
            )}
          </div>

          {/* Right Column: Receipts & Ledger Activity (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <CivicCard headerPrefix="// RECORD" title="RECENT ACTIVITY" shadow="default">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-ink-muted uppercase">
                    {activeReceiptHash ? 'Receipt Hash' : 'Audit Entries'}
                  </span>
                  <StatusStamp
                    status={activeReceiptHash ? 'verified' : 'neutral'}
                    label={activeReceiptHash ? 'RECORDED' : `${logs.length} LOGGED`}
                    size="sm"
                  />
                </div>
                {activeReceiptHash ? (
                  <>
                    <div className="p-3 bg-canvas border border-wire-subtle font-mono text-xs text-ink break-all flex items-center justify-between gap-2">
                      <span>{activeReceiptHash}</span>
                      <button
                        onClick={handleCopyHash}
                        className="p-1 border border-wire-subtle bg-paper hover:bg-canvas text-ink shrink-0"
                        title="Copy hash"
                      >
                        {copiedHash ? <Check size={14} className="text-civic-green" /> : <Copy size={14} />}
                      </button>
                    </div>
                    <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                      Verify any 64-character SHA-256 ballot receipt anonymously using the receipt verifier.
                    </p>
                  </>
                ) : (
                  <div className="p-4 bg-canvas border border-wire-subtle font-mono text-xs text-ink-muted text-center">
                    Vote receipts are returned anonymously once on submission and are never linked to your account. Save your receipt after voting.
                  </div>
                )}
              </div>
            </CivicCard>

            {/* Quick Operational Links */}
            <CivicCard headerPrefix="// UTILITIES" title="CIVIC TOOLS" shadow="default">
              <ul className="space-y-2 font-mono text-xs">
                <li>
                  <Link
                    to="/voter/verification"
                    className="p-2.5 border border-wire-hairline hover:border-ink hover:bg-canvas flex items-center justify-between transition-colors block"
                  >
                    <span className="font-bold text-ink">Verify Ballot Receipt (SHA-256)</span>
                    <span className="text-civic-blue">→</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/voter/integrity"
                    className="p-2.5 border border-wire-hairline hover:border-ink hover:bg-canvas flex items-center justify-between transition-colors block"
                  >
                    <span className="font-bold text-ink">Integrity Verification</span>
                    <span className="text-civic-blue">→</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/voter/logs"
                    className="p-2.5 border border-wire-hairline hover:border-ink hover:bg-canvas flex items-center justify-between transition-colors block"
                  >
                    <span className="font-bold text-ink">Audit Activity Logs</span>
                    <span className="text-civic-blue">→</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/voter/offline-queue"
                    className="p-2.5 border border-wire-hairline hover:border-ink hover:bg-canvas flex items-center justify-between transition-colors block"
                  >
                    <span className="font-bold text-ink">Offline Ballot Queue</span>
                    <span className="text-civic-blue">→</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/voter/accessibility"
                    className="p-2.5 border border-wire-hairline hover:border-ink hover:bg-canvas flex items-center justify-between transition-colors block"
                  >
                    <span className="font-bold text-ink">Accessibility & Language</span>
                    <span className="text-civic-blue">→</span>
                  </Link>
                </li>
              </ul>
            </CivicCard>
          </div>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
