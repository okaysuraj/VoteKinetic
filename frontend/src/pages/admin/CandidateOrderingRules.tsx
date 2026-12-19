import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, ArrowUp, ArrowDown, ArrowDownAZ, Save, CheckCircle2, AlertCircle } from 'lucide-react';

interface CandidateItem {
  id: string;
  name: string;
  bio?: string;
  order?: number;
}

export const CandidateOrderingRules: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [elections, setElections] = useState<any[]>([]);
  const [selectedElectionId, setSelectedElectionId] = useState(id || '');
  const [candidates, setCandidates] = useState<CandidateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    let active = true;
    const init = async () => {
      if (!user) return;
      if (id) {
        setSelectedElectionId(id);
        return;
      }
      try {
        const res = await electionApi.listAll(user);
        if (!active) return;
        const list = res.elections || [];
        setElections(list);
        if (list.length > 0) setSelectedElectionId(list[0].id);
        else setLoading(false);
      } catch (err: any) {
        if (active) {
          setError(err?.message || 'Failed to load elections.');
          setLoading(false);
        }
      }
    };
    init();
    return () => {
      active = false;
    };
  }, [user, id]);

  useEffect(() => {
    let active = true;
    const loadCandidates = async () => {
      if (!user || !selectedElectionId) return;
      setLoading(true);
      setError('');
      setSavedMsg('');
      try {
        const res = await electionApi.getById(user, selectedElectionId);
        if (!active) return;
        const list = [...(res.election?.candidates || [])] as CandidateItem[];
        list.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        setCandidates(list);
      } catch (err: any) {
        if (active) setError(err?.message || 'Failed to load candidates.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadCandidates();
    return () => {
      active = false;
    };
  }, [user, selectedElectionId]);

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= candidates.length) return;
    const next = [...candidates];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    setCandidates(next);
    setSavedMsg('');
  };

  const sortAlphabetically = () => {
    const next = [...candidates].sort((a, b) => a.name.localeCompare(b.name));
    setCandidates(next);
    setSavedMsg('');
  };

  const handleSave = async () => {
    if (!user || !selectedElectionId) return;
    setSaving(true);
    setError('');
    setSavedMsg('');
    try {
      const orders = candidates.map((c, idx) => ({ id: c.id, order: idx }));
      await electionApi.reorderCandidates(user, selectedElectionId, orders);
      setSavedMsg('Candidate ballot order saved.');
    } catch (err: any) {
      setError(err?.message || 'Failed to save candidate order.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to={selectedElectionId ? `/admin/elections/${selectedElectionId}/candidates` : '/admin/candidates'}
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Candidate Slate</span>
          </Link>
          {selectedElectionId && (
            <span className="bg-ink text-paper px-2 py-0.5 font-mono text-xs font-bold">
              #{selectedElectionId.slice(0, 8)}
            </span>
          )}
        </div>

        <CivicCard
          headerPrefix="// BALLOT PRESENTATION ORDER"
          title="CANDIDATE ORDERING"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Reorder Ballot Sequence
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Arrange candidate positions and persist the exact display order to the database.
                </p>
              </div>
              <StatusStamp status="active" label={`${candidates.length} CANDIDATES`} />
            </div>

            {!id && elections.length > 0 && (
              <div>
                <label className="font-mono text-[11px] font-bold uppercase text-ink block mb-1">
                  Election
                </label>
                <select
                  value={selectedElectionId}
                  onChange={(e) => setSelectedElectionId(e.target.value)}
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none"
                >
                  {elections.map((el) => (
                    <option key={el.id} value={el.id}>
                      {el.title} ({el.status})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
                <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
                <span className="font-mono font-bold">{error}</span>
              </div>
            )}

            {savedMsg && (
              <div className="bg-emerald-50 border-2 border-emerald-700 p-3 flex items-center gap-2 text-xs font-mono font-bold text-emerald-900">
                <CheckCircle2 size={16} />
                <span>{savedMsg}</span>
              </div>
            )}

            <div className="flex justify-end">
              <BrutalistButton
                type="button"
                variant="outline"
                size="sm"
                onClick={sortAlphabetically}
                disabled={candidates.length < 2}
                iconLeft={<ArrowDownAZ size={14} />}
              >
                SORT ALPHABETICALLY
              </BrutalistButton>
            </div>

            {loading ? (
              <div className="py-10 text-center font-mono text-xs text-ink-muted">Loading candidates...</div>
            ) : candidates.length === 0 ? (
              <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
                No candidates to order for this election.
              </div>
            ) : (
              <div className="space-y-2.5">
                {candidates.map((c, idx) => (
                  <div
                    key={c.id}
                    className="border-2 border-ink bg-paper p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 bg-ink text-paper font-mono text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm uppercase text-ink truncate">{c.name}</div>
                        {c.bio && <div className="font-sans text-xs text-ink-secondary truncate">{c.bio}</div>}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => move(idx, -1)}
                        disabled={idx === 0}
                        className="p-1.5 border-2 border-ink bg-canvas hover:bg-ink hover:text-paper disabled:opacity-30"
                        title="Move up"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => move(idx, 1)}
                        disabled={idx === candidates.length - 1}
                        className="p-1.5 border-2 border-ink bg-canvas hover:bg-ink hover:text-paper disabled:opacity-30"
                        title="Move down"
                      >
                        <ArrowDown size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
                icon={<ArrowLeft size={16} />}
              >
                BACK
              </BrutalistButton>
              <BrutalistButton
                type="button"
                variant="primary"
                onClick={handleSave}
                disabled={saving || candidates.length === 0}
                icon={<Save size={16} />}
              >
                {saving ? 'SAVING ORDER...' : 'SAVE BALLOT ORDER'}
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
