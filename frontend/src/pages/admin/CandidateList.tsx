import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useElection } from '../../hooks/useElections';
import { electionApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { UserPlus, ArrowLeft, Trash2, Edit, Eye, AlertCircle, SlidersHorizontal } from 'lucide-react';

export const CandidateList: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [elections, setElections] = useState<any[]>([]);
  const [selectedElectionId, setSelectedElectionId] = useState(id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    if (id) {
      setSelectedElectionId(id);
      return;
    }
    let active = true;
    const loadElections = async () => {
      if (!user) return;
      try {
        const res = await electionApi.listAll(user);
        if (!active) return;
        const list = res.elections || [];
        setElections(list);
        if (list.length > 0 && !selectedElectionId) {
          setSelectedElectionId(list[0].id);
        }
      } catch (err: any) {
        if (active) setActionError(err?.message || 'Failed to load elections.');
      }
    };
    loadElections();
    return () => {
      active = false;
    };
  }, [user, id]);

  const { election, loading, error, refresh } = useElection(selectedElectionId);
  const candidates = (election?.candidates || []).filter((c) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return c.name.toLowerCase().includes(q) || (c.bio || '').toLowerCase().includes(q);
  });

  const handleDelete = async (candidateId: string, candidateName: string) => {
    if (!user || !selectedElectionId) return;
    setDeletingId(candidateId);
    setActionError('');
    try {
      await electionApi.deleteCandidate(user, selectedElectionId, candidateId);
      await refresh();
    } catch (err: any) {
      setActionError(err?.message || `Failed to remove ${candidateName}.`);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/admin/dashboard" className="hover:text-ink hover:underline">
            ADMIN CONSOLE
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            BALLOT CANDIDATE SLATE
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp
                  status={election?.status === 'ACTIVE' ? 'live' : 'verified'}
                  label={election?.status || 'BALLOT SLATE'}
                  size="sm"
                />
                {selectedElectionId && (
                  <span className="font-mono text-xs text-ink-muted uppercase">
                    // {selectedElectionId.slice(0, 8)}
                  </span>
                )}
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                {election?.title || 'CERTIFIED CANDIDATE REGISTRY'}
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Manage official candidates appearing on ballots for this election.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {selectedElectionId && (
                <>
                  <Link to={`/admin/elections/${selectedElectionId}/candidates/ordering`}>
                    <BrutalistButton variant="outline" size="md" iconLeft={<SlidersHorizontal size={15} />}>
                      ORDER
                    </BrutalistButton>
                  </Link>
                  <Link to={`/admin/elections/${selectedElectionId}/candidates/new`}>
                    <BrutalistButton variant="primary" size="md" iconLeft={<UserPlus size={16} />}>
                      ADD CANDIDATE
                    </BrutalistButton>
                  </Link>
                </>
              )}
            </div>
          </div>

          {!id && elections.length > 0 && (
            <div className="mt-4 pt-4 border-t border-wire-hairline">
              <label className="font-mono text-[11px] font-bold uppercase text-ink block mb-1">
                Select Election
              </label>
              <select
                value={selectedElectionId}
                onChange={(e) => setSelectedElectionId(e.target.value)}
                className="w-full sm:max-w-md bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none"
              >
                {elections.map((el) => (
                  <option key={el.id} value={el.id}>
                    {el.title} ({el.status})
                  </option>
                ))}
              </select>
            </div>
          )}
        </section>

        {(error || actionError) && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{actionError || error}</span>
          </div>
        )}

        <CivicCard
          headerPrefix="// BALLOT SLATES"
          title={`REGISTERED CANDIDATES (${candidates.length})`}
          shadow="lg"
        >
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search candidates by name or bio..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs text-ink focus:outline-none focus:bg-paper"
            />
          </div>

          {loading ? (
            <div className="py-10 text-center font-mono text-xs text-ink-muted">
              Loading candidates...
            </div>
          ) : candidates.length === 0 ? (
            <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas space-y-3">
              <p className="font-mono text-xs text-ink-muted">No candidates registered for this election yet.</p>
              {selectedElectionId && (
                <Link to={`/admin/elections/${selectedElectionId}/candidates/new`}>
                  <BrutalistButton variant="primary" size="sm" iconLeft={<UserPlus size={14} />}>
                    ADD FIRST CANDIDATE
                  </BrutalistButton>
                </Link>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {candidates.map((c, idx) => (
                <div
                  key={c.id}
                  className="p-5 border-2 border-wire-hairline hover:border-ink bg-canvas flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-xs font-bold bg-ink text-paper px-2 py-0.5">
                        #{idx + 1}
                      </span>
                      <span className="font-display font-bold text-lg text-ink uppercase">
                        {c.name}
                      </span>
                    </div>
                    {c.bio && (
                      <p className="font-sans text-xs text-ink-secondary leading-relaxed max-w-xl">
                        {c.bio}
                      </p>
                    )}
                    <div className="font-mono text-[10px] text-ink-muted pt-1">
                      ID: {c.id}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 flex-wrap">
                    <button
                      type="button"
                      onClick={() => navigate(`/admin/candidates/${c.id}/preview?electionId=${encodeURIComponent(selectedElectionId)}`)}
                      className="px-3 py-1.5 border-2 border-ink bg-paper hover:bg-zinc-100 font-display font-bold text-xs uppercase flex items-center gap-1"
                    >
                      <Eye size={13} />
                      PREVIEW
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(`/admin/candidates/${c.id}/edit?electionId=${encodeURIComponent(selectedElectionId)}`)}
                      className="px-3 py-1.5 border-2 border-ink bg-paper hover:bg-zinc-100 font-display font-bold text-xs uppercase flex items-center gap-1"
                    >
                      <Edit size={13} />
                      EDIT
                    </button>
                    <button
                      type="button"
                      disabled={deletingId === c.id}
                      onClick={() => handleDelete(c.id, c.name)}
                      className="px-3 py-1.5 border-2 border-red-700 bg-red-50 text-red-700 hover:bg-red-600 hover:text-paper disabled:opacity-50 font-display font-bold text-xs uppercase flex items-center gap-1"
                    >
                      <Trash2 size={13} />
                      {deletingId === c.id ? 'REMOVING...' : 'DELETE'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 pt-4 border-t-2 border-ink flex justify-between items-center text-xs font-mono">
            <Link to="/admin/dashboard" className="text-ink hover:underline flex items-center gap-1 font-bold">
              <ArrowLeft size={14} />
              <span>RETURN TO CONSOLE</span>
            </Link>
            <span className="text-ink-muted">REAL-TIME BALLOT REGISTRY</span>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
