import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { reminderApi } from '../../api/notifications';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Plus, Trash2, AlertCircle, CheckCircle2 } from 'lucide-react';

export const ReminderScheduling: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();

  const [elections, setElections] = useState<any[]>([]);
  const [selectedElectionId, setSelectedElectionId] = useState(id || '');
  const [reminders, setReminders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const [scheduledAt, setScheduledAt] = useState('');
  const [type, setType] = useState('email');
  const [message, setMessage] = useState('');
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const loadElections = async () => {
      if (!user) return;
      try {
        const res = await electionApi.listAll(user);
        if (!active) return;
        const list = res.elections || [];
        setElections(list);
        if (id) setSelectedElectionId(id);
        else if (list.length > 0) setSelectedElectionId(list[0].id);
      } catch (err: any) {
        if (active) setError(err?.message || 'Failed to load elections.');
      }
    };
    loadElections();
    return () => {
      active = false;
    };
  }, [user, id]);

  const loadReminders = async (electionId: string) => {
    if (!user) return;
    setLoading(true);
    setError('');
    try {
      const res = await reminderApi.list(user, electionId || undefined);
      setReminders(res.reminders || []);
    } catch (err: any) {
      setError(err?.message || 'Failed to load reminders.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReminders(selectedElectionId);
  }, [user, selectedElectionId]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedElectionId || !scheduledAt) {
      setError('Select an election and provide a schedule date/time.');
      return;
    }
    setCreating(true);
    setError('');
    setNotice('');
    try {
      await reminderApi.create(user, {
        electionId: selectedElectionId,
        scheduledAt: new Date(scheduledAt).toISOString(),
        type,
        message: message.trim() || 'Reminder: please cast your ballot before polls close.',
      });
      setMessage('');
      setScheduledAt('');
      setNotice('Reminder scheduled successfully.');
      await loadReminders(selectedElectionId);
    } catch (err: any) {
      setError(err?.message || 'Failed to schedule reminder.');
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (reminderId: string) => {
    if (!user) return;
    setDeletingId(reminderId);
    setError('');
    setNotice('');
    try {
      await reminderApi.delete(user, reminderId);
      setReminders((prev) => prev.filter((r) => r.id !== reminderId));
      setNotice('Reminder deleted.');
    } catch (err: any) {
      setError(err?.message || 'Failed to delete reminder.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <span className="bg-ink text-paper px-2 py-0.5 font-mono text-xs font-bold">
            REMINDER SCHEDULER
          </span>
        </div>

        <CivicCard
          headerPrefix="// PROTOCOL MILESTONE DISPATCHES"
          title="AUTOMATED REMINDER SCHEDULING"
          shadow="lg"
        >
          <div className="space-y-6">
            {error && (
              <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
                <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
                <span className="font-mono font-bold">{error}</span>
              </div>
            )}

            {notice && (
              <div className="bg-emerald-50 border-2 border-emerald-700 p-3 flex items-center gap-2 text-xs font-mono font-bold text-emerald-900">
                <CheckCircle2 size={16} />
                <span>{notice}</span>
              </div>
            )}

            <div>
              <label className="font-mono text-[11px] font-bold uppercase text-ink block mb-1">
                Target Election
              </label>
              <select
                value={selectedElectionId}
                onChange={(e) => setSelectedElectionId(e.target.value)}
                className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none"
              >
                <option value="">All Elections</option>
                {elections.map((el) => (
                  <option key={el.id} value={el.id}>
                    {el.title} ({el.status})
                  </option>
                ))}
              </select>
            </div>

            <form onSubmit={handleCreate} className="border-2 border-ink p-4 bg-canvas space-y-4">
              <div className="font-mono text-xs font-bold uppercase text-ink">
                Schedule New Reminder
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-mono text-[11px] font-bold uppercase text-ink-muted block mb-1">
                    Scheduled Date & Time *
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={scheduledAt}
                    onChange={(e) => setScheduledAt(e.target.value)}
                    className="w-full bg-paper border-2 border-ink p-2 font-mono text-xs text-ink focus:outline-none"
                  />
                </div>
                <div>
                  <label className="font-mono text-[11px] font-bold uppercase text-ink-muted block mb-1">
                    Channel
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full bg-paper border-2 border-ink p-2 font-mono text-xs font-bold text-ink focus:outline-none"
                  >
                    <option value="email">EMAIL</option>
                    <option value="in_app">IN-APP NOTIFICATION</option>
                    <option value="push">PUSH</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="font-mono text-[11px] font-bold uppercase text-ink-muted block mb-1">
                  Reminder Message
                </label>
                <input
                  type="text"
                  placeholder="Reminder: polls close soon. Cast your ballot today."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-paper border-2 border-ink p-2 font-sans text-xs text-ink focus:outline-none"
                />
              </div>
              <BrutalistButton
                type="submit"
                variant="primary"
                disabled={creating || !selectedElectionId || !scheduledAt}
                icon={<Plus size={15} />}
              >
                {creating ? 'SCHEDULING...' : 'SCHEDULE REMINDER'}
              </BrutalistButton>
            </form>

            <div className="space-y-3">
              <div className="font-mono text-xs font-bold uppercase text-ink border-b border-ink pb-2">
                Scheduled Reminders ({reminders.length})
              </div>
              {loading ? (
                <div className="py-8 text-center font-mono text-xs text-ink-muted">Loading reminders...</div>
              ) : reminders.length === 0 ? (
                <div className="py-8 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
                  No reminders scheduled for this election.
                </div>
              ) : (
                reminders.map((r) => (
                  <div
                    key={r.id}
                    className="border-2 border-ink p-4 bg-paper flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-display font-bold text-sm text-ink uppercase">
                          {r.message || 'Election Reminder'}
                        </span>
                        <StatusStamp
                          status={r.sent ? 'verified' : 'active'}
                          label={r.sent ? 'SENT' : 'SCHEDULED'}
                          size="sm"
                        />
                      </div>
                      <p className="font-mono text-xs text-ink-secondary">
                        {r.scheduledAt ? new Date(r.scheduledAt).toLocaleString() : 'N/A'} • {String(r.type || 'email').toUpperCase()}
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={deletingId === r.id}
                      onClick={() => handleDelete(r.id)}
                      className="px-3 py-1.5 border-2 border-red-700 bg-red-50 text-red-700 hover:bg-red-600 hover:text-paper disabled:opacity-50 font-mono text-xs font-bold uppercase flex items-center gap-1 self-start sm:self-auto"
                    >
                      <Trash2 size={13} />
                      {deletingId === r.id ? 'DELETING...' : 'DELETE'}
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="flex justify-start items-center pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/dashboard')}
                icon={<ArrowLeft size={16} />}
              >
                RETURN TO DASHBOARD
              </BrutalistButton>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
