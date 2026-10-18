import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Plus, Edit2, ShieldAlert, Save, Loader2, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';

export const EditElection: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();

  const [election, setElection] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('SINGLE_CHOICE');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    const fetchElection = async () => {
      if (!user) return;
      try {
        let electionId = id;
        if (!electionId) {
          const allRes = await electionApi.listAll(user);
          if (allRes.elections && allRes.elections.length > 0) {
            electionId = allRes.elections[0].id;
          }
        }
        if (electionId) {
          const res = await electionApi.getById(user, electionId);
          const el = res.election;
          setElection(el);
          setTitle(el.title || '');
          setDescription(el.description || '');
          setType(el.type || 'SINGLE_CHOICE');
          setStartDate(el.startDate ? new Date(el.startDate).toISOString().slice(0, 16) : '');
          setEndDate(el.endDate ? new Date(el.endDate).toISOString().slice(0, 16) : '');
        }
      } catch (err: any) {
        setError(err?.message || 'Failed to load election details.');
      } finally {
        setLoading(false);
      }
    };

    fetchElection();
  }, [user, id]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !election?.id) return;
    setSaving(true);
    setError('');
    setSuccess(false);

    try {
      await electionApi.update(user, election.id, {
        title,
        description,
        type,
        startDate: new Date(startDate).toISOString(),
        endDate: new Date(endDate).toISOString(),
      });
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    } catch (err: any) {
      setError(err?.error || err?.message || 'Failed to update election.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans">
        <CivicHeader />
        <main className="max-w-4xl mx-auto px-4 py-20 flex-grow flex flex-col items-center justify-center">
          <Loader2 className="animate-spin text-ink mb-4" size={32} />
          <span className="font-mono text-xs uppercase tracking-widest text-ink-muted">Accessing Docket Ledger...</span>
        </main>
        <CivicFooter />
      </div>
    );
  }

  const candidates = election?.candidates || [];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted">DOCKET REF:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">#{election?.id?.slice(0, 8) || id || 'NEW'}</span>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border-2 border-red-600 font-mono text-xs text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="p-3 bg-emerald-50 border-2 border-emerald-600 font-mono text-xs text-emerald-800 flex items-center gap-2">
            <CheckCircle2 size={16} />
            <span>DOCKET REVISION COMMITTED SUCCESSFULLY TO LEDGER.</span>
          </div>
        )}

        {/* Edit Card */}
        <form onSubmit={handleSave}>
          <CivicCard
            headerPrefix="// DOCKET MAINTENANCE & SLATE"
            title="ELECTORAL CONFIGURATION REVISION"
            shadow="lg"
          >
            <div className="space-y-6">
              {/* Election Parameters */}
              <div className="space-y-4">
                <BrutalistInput
                  label="Election Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. 2026 General Student Council Election"
                  required
                />

                <div className="space-y-1.5">
                  <label className="font-mono text-xs font-bold uppercase tracking-wider text-ink block">
                    Description / Purpose
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={3}
                    className="w-full bg-paper border-2 border-ink p-3 font-sans text-sm text-ink placeholder:text-ink-muted focus:outline-none focus:ring-0 shadow-brutal-sm"
                    placeholder="Provide overview of ballot questions and governance scope..."
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs font-bold uppercase tracking-wider text-ink block">
                      Voting Type
                    </label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value)}
                      className="w-full bg-paper border-2 border-ink p-2.5 font-mono text-xs text-ink focus:outline-none shadow-brutal-sm"
                    >
                      <option value="SINGLE_CHOICE">SINGLE CHOICE</option>
                      <option value="MULTI_CHOICE">MULTI CHOICE</option>
                      <option value="RANKED">RANKED CHOICE (IRV)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs font-bold uppercase tracking-wider text-ink block">
                      Polls Open (Local)
                    </label>
                    <input
                      type="datetime-local"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full bg-paper border-2 border-ink p-2 font-mono text-xs text-ink focus:outline-none shadow-brutal-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-xs font-bold uppercase tracking-wider text-ink block">
                      Polls Close (Local)
                    </label>
                    <input
                      type="datetime-local"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full bg-paper border-2 border-ink p-2 font-mono text-xs text-ink focus:outline-none shadow-brutal-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Candidate Slate Header */}
              <div className="border-t-2 border-ink pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h2 className="font-display font-extrabold text-xl text-ink uppercase">
                    Candidate Slate ({candidates.length})
                  </h2>
                  <p className="font-sans text-xs text-ink-secondary mt-0.5">
                    Nominees certified for this election ballot docket.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <BrutalistButton
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => navigate(`/admin/elections/${election?.id || id}/candidates/new`)}
                    icon={<Plus size={14} />}
                  >
                    ADD CANDIDATE
                  </BrutalistButton>
                </div>
              </div>

              {/* Candidate Punch-cards */}
              <div className="space-y-3">
                {candidates.length > 0 ? (
                  candidates.map((candidate: any, idx: number) => (
                    <div
                      key={candidate.id}
                      className="border-2 border-ink p-3 bg-paper flex items-center justify-between shadow-brutal-sm"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-ink text-paper font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                          #{idx + 1}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-display font-extrabold text-sm text-ink uppercase">
                              {candidate.name}
                            </h3>
                            <StatusStamp status="verified" label="CERTIFIED" size="sm" />
                          </div>
                          {candidate.bio && (
                            <p className="font-sans text-xs text-ink-secondary mt-0.5 line-clamp-1">
                              {candidate.bio}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <BrutalistButton
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => navigate(`/admin/elections/${election?.id || id}/candidates/${candidate.id}/edit`)}
                          icon={<Edit2 size={12} />}
                        >
                          EDIT
                        </BrutalistButton>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="border border-wire-hairline p-6 text-center bg-canvas">
                    <p className="font-mono text-xs text-ink-muted uppercase">No candidates enrolled in this docket yet.</p>
                  </div>
                )}
              </div>

              {/* Warning Callout */}
              <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
                <ShieldAlert size={18} className="text-ink flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="font-mono font-bold uppercase text-ink">Electoral Ledger Gate</span>
                  <p className="font-sans text-ink-secondary">
                    Modifications will be committed to the active PostgreSQL database ledger. If polls are currently active, modifying candidate options will trigger an audit alert log.
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
                <BrutalistButton
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/admin/dashboard')}
                  icon={<ArrowLeft size={16} />}
                >
                  DISCARD / RETURN
                </BrutalistButton>
                <BrutalistButton
                  type="submit"
                  variant="primary"
                  disabled={saving}
                  icon={saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                >
                  {saving ? 'COMMITTING TO LEDGER...' : 'SAVE DOCKET REVISION'}
                </BrutalistButton>
              </div>
            </div>
          </CivicCard>
        </form>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
