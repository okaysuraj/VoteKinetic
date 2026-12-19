import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { broadcastApi } from '../../api/notifications';
import { electionApi } from '../../api/elections';
import { organizationApi, type OrganizationSummary } from '../../api/organizations';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import {
  ArrowLeft,
  Send,
  Radio,
  Users,
  History,
  ShieldAlert,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Bell,
} from 'lucide-react';

type BroadcastType = 'announcement' | 'reminder' | 'alert';
type AudienceType = 'all' | 'election-specific' | 'org-specific';
type ChannelKey = 'in-app' | 'email' | 'push';

const CHANNEL_OPTIONS: Array<{ key: ChannelKey; label: string; description: string }> = [
  { key: 'in-app', label: 'IN-APP', description: 'Deliver directly to each voter’s notification feed.' },
  { key: 'email', label: 'EMAIL', description: 'Include email delivery channel dispatch.' },
  { key: 'push', label: 'PUSH', description: 'Include mobile push notification channel dispatch.' },
];

export const AdminBroadcastCreation: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [audience, setAudience] = useState<AudienceType>('all');
  const [electionId, setElectionId] = useState('');
  const [orgId, setOrgId] = useState('');
  const [broadcastType, setBroadcastType] = useState<BroadcastType>('announcement');
  const [channels, setChannels] = useState<Record<ChannelKey, boolean>>({
    'in-app': true,
    email: true,
    push: false,
  });
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  const [elections, setElections] = useState<any[]>([]);
  const [electionsLoading, setElectionsLoading] = useState(false);
  const [electionsError, setElectionsError] = useState('');

  const [organizations, setOrganizations] = useState<OrganizationSummary[]>([]);
  const [orgsLoading, setOrgsLoading] = useState(false);
  const [orgsError, setOrgsError] = useState('');

  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    let active = true;
    if (!user || audience !== 'election-specific') return;
    setElectionsLoading(true);
    setElectionsError('');
    electionApi
      .listAll(user)
      .then((res) => {
        if (!active) return;
        setElections(res?.elections || []);
      })
      .catch((err: any) => {
        if (!active) return;
        setElectionsError(err?.error || err?.message || 'Failed to load elections.');
      })
      .finally(() => {
        if (active) setElectionsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user, audience]);

  useEffect(() => {
    let active = true;
    if (!user || audience !== 'org-specific') return;
    setOrgsLoading(true);
    setOrgsError('');
    organizationApi
      .list(user)
      .then((res) => {
        if (!active) return;
        setOrganizations(res?.organizations || []);
      })
      .catch((err: any) => {
        if (!active) return;
        setOrgsError(err?.error || err?.message || 'Failed to load organizations.');
      })
      .finally(() => {
        if (active) setOrgsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user, audience]);

  const selectedChannels = (Object.entries(channels) as Array<[ChannelKey, boolean]>)
    .filter(([, enabled]) => enabled)
    .map(([key]) => key);

  const handleToggleChannel = (key: ChannelKey) => {
    setChannels((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAudienceChange = (next: AudienceType) => {
    setAudience(next);
    if (next !== 'election-specific') setElectionId('');
    if (next !== 'org-specific') setOrgId('');
    setError('');
  };

  const handleDispatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const trimmedTitle = subject.trim();
    const trimmedContent = body.trim();

    if (trimmedTitle.length < 2) {
      setError('Broadcast subject must be at least 2 characters.');
      return;
    }
    if (trimmedContent.length < 2) {
      setError('Broadcast body must be at least 2 characters.');
      return;
    }
    if (audience === 'election-specific' && !electionId) {
      setError('Please select a target election.');
      return;
    }
    if (audience === 'org-specific' && !orgId) {
      setError('Please select a target organization.');
      return;
    }
    if (selectedChannels.length === 0) {
      setError('Select at least one delivery channel.');
      return;
    }

    setIsSending(true);
    setError('');
    setSuccessMsg('');
    try {
      const normalizedType: BroadcastType =
        broadcastType === 'alert' || broadcastType === 'reminder' ? broadcastType : 'announcement';
      const normalizedAudience: AudienceType =
        audience === 'election-specific' || audience === 'org-specific' ? audience : 'all';

      const res = await broadcastApi.create(user, {
        title: trimmedTitle,
        content: trimmedContent,
        type: normalizedType,
        audience: normalizedAudience,
        electionId: normalizedAudience === 'election-specific' ? electionId : null,
        orgId: normalizedAudience === 'org-specific' ? orgId : null,
        channels: selectedChannels,
      });

      const deliveredCount = res?.deliveredCount ?? res?.broadcast?.deliveredCount;
      setSuccessMsg(
        deliveredCount != null
          ? `Broadcast dispatched and delivered to ${deliveredCount.toLocaleString()} recipient${deliveredCount === 1 ? '' : 's'} via ${selectedChannels.join(', ')}.`
          : `Broadcast dispatched via ${selectedChannels.join(', ')}.`,
      );
      setSubject('');
      setBody('');
    } catch (err: any) {
      setError(err?.error || err?.message || 'Failed to dispatch broadcast notice.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <Link
            to="/admin/broadcasts"
            className="font-mono text-xs font-bold text-ink hover:underline flex items-center gap-1 uppercase"
          >
            <History size={13} />
            <span>[DISPATCH ARCHIVE]</span>
          </Link>
        </div>

        {/* Success Confirmation Banner */}
        {successMsg && (
          <div className="bg-emerald-50 border-2 border-emerald-800 shadow-brutal p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-emerald-950">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 size={18} className="text-emerald-700 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="font-mono text-xs font-bold uppercase">DISPATCH CONFIRMED</p>
                <p className="font-sans text-xs">{successMsg}</p>
              </div>
            </div>
            <Link to="/admin/broadcasts" className="shrink-0">
              <BrutalistButton variant="secondary" size="sm" iconLeft={<History size={13} />}>
                VIEW ARCHIVE
              </BrutalistButton>
            </Link>
          </div>
        )}

        {/* Error Banner */}
        {error && (
          <div className="bg-red-50 border-2 border-civic-red shadow-brutal p-4 flex items-start gap-2.5 text-red-950">
            <AlertCircle size={18} className="text-civic-red shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="font-mono text-xs font-bold uppercase">DISPATCH FAILED</p>
              <p className="font-mono text-xs">{error}</p>
            </div>
          </div>
        )}

        {/* Form Card */}
        <CivicCard
          headerPrefix="// CIVIC DISPATCH TRANSMISSION"
          title="COMPOSE ELECTORATE BROADCAST"
          shadow="lg"
        >
          <form onSubmit={handleDispatch} className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Official Public Notice
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Transmit a cryptographically signed broadcast notice to accredited citizens and observers.
                </p>
              </div>
              <StatusStamp status="active" label="TRANSMITTER READY" />
            </div>

            {/* Target Audience & Broadcast Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="broadcast-audience"
                  className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1"
                >
                  <Users size={13} /> Target Recipient Audience *
                </label>
                <select
                  id="broadcast-audience"
                  value={audience}
                  onChange={(e) => handleAudienceChange(e.target.value as AudienceType)}
                  className="w-full h-11 md:h-12 bg-paper border-2 border-ink px-3 font-mono text-xs font-bold text-ink focus:outline-none focus:border-civic-blue"
                >
                  <option value="all">All Active Users (Platform-Wide)</option>
                  <option value="election-specific">Specific Election Electorate</option>
                  <option value="org-specific">Specific Organization Members</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="broadcast-type"
                  className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1"
                >
                  <Radio size={13} /> Broadcast Type *
                </label>
                <select
                  id="broadcast-type"
                  value={broadcastType}
                  onChange={(e) => setBroadcastType(e.target.value as BroadcastType)}
                  className="w-full h-11 md:h-12 bg-paper border-2 border-ink px-3 font-mono text-xs font-bold text-ink focus:outline-none focus:border-civic-blue"
                >
                  <option value="announcement">Announcement (Standard Notice)</option>
                  <option value="reminder">Reminder (Action / Deadline Notice)</option>
                  <option value="alert">Alert (High Urgency Bulletin)</option>
                </select>
              </div>
            </div>

            {/* Conditional Election Picker */}
            {audience === 'election-specific' && (
              <div className="space-y-1.5 bg-canvas border-2 border-ink p-4">
                <label
                  htmlFor="broadcast-election"
                  className="font-mono text-xs font-bold text-ink uppercase block"
                >
                  Target Election *
                </label>
                {electionsLoading ? (
                  <div className="flex items-center gap-2 font-mono text-xs text-ink-muted py-2">
                    <Loader2 size={14} className="animate-spin text-ink" />
                    <span>LOADING ELECTIONS...</span>
                  </div>
                ) : electionsError ? (
                  <p className="font-mono text-xs text-civic-red">{electionsError}</p>
                ) : elections.length === 0 ? (
                  <p className="font-mono text-xs text-ink-muted">No elections available to target.</p>
                ) : (
                  <select
                    id="broadcast-election"
                    required
                    value={electionId}
                    onChange={(e) => setElectionId(e.target.value)}
                    className="w-full h-11 bg-paper border-2 border-ink px-3 font-mono text-xs font-bold text-ink focus:outline-none focus:border-civic-blue"
                  >
                    <option value="">-- SELECT AN ELECTION --</option>
                    {elections.map((el) => (
                      <option key={el.id} value={el.id}>
                        {el.title} ({el.status})
                      </option>
                    ))}
                  </select>
                )}
              </div>
            )}

            {/* Conditional Organization Picker */}
            {audience === 'org-specific' && (
              <div className="space-y-1.5 bg-canvas border-2 border-ink p-4">
                <label
                  htmlFor="broadcast-org"
                  className="font-mono text-xs font-bold text-ink uppercase block"
                >
                  Target Organization *
                </label>
                {orgsLoading ? (
                  <div className="flex items-center gap-2 font-mono text-xs text-ink-muted py-2">
                    <Loader2 size={14} className="animate-spin text-ink" />
                    <span>LOADING ORGANIZATIONS...</span>
                  </div>
                ) : orgsError ? (
                  <p className="font-mono text-xs text-civic-red">{orgsError}</p>
                ) : organizations.length === 0 ? (
                  <p className="font-mono text-xs text-ink-muted">No organizations available to target.</p>
                ) : (
                  <select
                    id="broadcast-org"
                    required
                    value={orgId}
                    onChange={(e) => setOrgId(e.target.value)}
                    className="w-full h-11 bg-paper border-2 border-ink px-3 font-mono text-xs font-bold text-ink focus:outline-none focus:border-civic-blue"
                  >
                    <option value="">-- SELECT AN ORGANIZATION --</option>
                    {organizations.map((org) => (
                      <option key={org.id} value={org.id}>
                        {org.name}{org.domain ? ` (${org.domain})` : ''}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            )}

            {/* Delivery Channels */}
            <div className="space-y-2">
              <div className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1.5">
                <Bell size={13} />
                <span>Delivery Channels *</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {CHANNEL_OPTIONS.map((ch) => {
                  const checked = channels[ch.key];
                  return (
                    <label
                      key={ch.key}
                      className={`cursor-pointer border-2 p-3 flex items-start gap-2.5 transition-colors select-none ${
                        checked
                          ? 'bg-paper border-ink shadow-brutal-sm'
                          : 'bg-canvas border-wire-hairline hover:border-ink'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => handleToggleChannel(ch.key)}
                        className="mt-0.5 h-4 w-4 accent-ink border-2 border-ink rounded-none cursor-pointer"
                      />
                      <div className="space-y-0.5">
                        <span className="font-mono text-xs font-bold text-ink uppercase block">
                          {ch.label}
                        </span>
                        <span className="font-sans text-[11px] text-ink-secondary block leading-snug">
                          {ch.description}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
              {selectedChannels.length === 0 && (
                <p className="font-mono text-xs text-civic-red font-bold">
                  ! Select at least one delivery channel.
                </p>
              )}
            </div>

            {/* Subject */}
            <BrutalistInput
              id="broadcast-subject"
              label="Official Broadcast Subject Line"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Genesis Polling Window Activation Notice"
            />

            {/* Body */}
            <div className="space-y-1.5">
              <label
                htmlFor="broadcast-body"
                className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1"
              >
                <span>Statutory Notice Body Text</span>
                <span className="text-civic-red font-bold">*</span>
              </label>
              <textarea
                id="broadcast-body"
                rows={5}
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Official message text to be displayed across citizen voter consoles..."
                className="w-full bg-paper border-2 border-ink p-3.5 font-sans text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:border-civic-blue resize-none"
              />
            </div>

            {/* Signature Safeguard */}
            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldAlert size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">Administrative Key Stamping</span>
                <p className="font-sans text-ink-secondary">
                  This broadcast will be timestamped and signed with your active administrative session credentials. Dispatches are logged to the permanent audit ledger.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/dashboard')}
                iconLeft={<ArrowLeft size={16} />}
              >
                CANCEL
              </BrutalistButton>
              <BrutalistButton
                type="submit"
                variant="primary"
                disabled={isSending || selectedChannels.length === 0}
                isLoading={isSending}
                iconRight={<Send size={16} />}
              >
                {isSending ? 'SIGNING & DISPATCHING...' : 'DISPATCH OFFICIAL BROADCAST'}
              </BrutalistButton>
            </div>
          </form>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
