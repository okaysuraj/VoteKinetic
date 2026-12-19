import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi, type ElectionSummary } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Eye, ShieldCheck, Search, FileCheck, ChevronRight, AlertCircle } from 'lucide-react';

export const ObserverElectionList: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [elections, setElections] = useState<ElectionSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'ACTIVE' | 'CLOSED' | 'DRAFT'>('ALL');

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
        const [activeRes, myRes] = await Promise.all([
          electionApi.listActive(user).catch(() => ({ elections: [] })),
          electionApi.listMyElections(user).catch(() => ({ elections: [] })),
        ]);
        if (!active) return;
        const map = new Map<string, ElectionSummary>();
        for (const el of [...(activeRes.elections || []), ...(myRes.elections || [])]) {
          if (el?.id) map.set(el.id, el);
        }
        setElections(Array.from(map.values()));
      } catch (err: any) {
        if (active) setError(err?.message || 'Failed to load observable elections.');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [user]);

  const filteredElections = elections.filter((e) => {
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      e.title.toLowerCase().includes(q) ||
      e.id.toLowerCase().includes(q) ||
      (e.description || '').toLowerCase().includes(q);
    if (!matchesSearch) return false;
    if (filterStatus === 'ALL') return true;
    if (filterStatus === 'CLOSED') return e.status === 'CLOSED' || e.status === 'ARCHIVED';
    return e.status === filterStatus;
  });

  const stampFor = (status: string): 'live' | 'closed' | 'pending' | 'draft' => {
    if (status === 'ACTIVE') return 'live';
    if (status === 'CLOSED' || status === 'ARCHIVED') return 'closed';
    if (status === 'SCHEDULED' || status === 'PAUSED') return 'pending';
    return 'draft';
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/dashboard" className="hover:text-ink hover:underline">
            PLATFORM
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            OBSERVER WITNESS ROSTER
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="live" label="OBSERVER ACCESS" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // LIVE ELECTION DIRECTORY
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                INDEPENDENT ELECTION REGISTRY
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Live list of active and accessible elections available for independent audit observation and result verification.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link to="/observer/audit">
                <BrutalistButton variant="primary" size="md">
                  <Eye className="w-4 h-4 mr-1.5" />
                  Audit Logs
                </BrutalistButton>
              </Link>
              <Link to="/voter/integrity">
                <BrutalistButton variant="secondary" size="md">
                  <ShieldCheck className="w-4 h-4 mr-1.5" />
                  Verify Receipt
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {error && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{error}</span>
          </div>
        )}

        <div className="bg-paper border-2 border-ink p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search election title or ID..."
              className="w-full pl-9 pr-3 py-2 bg-canvas border border-ink font-mono text-xs focus:outline-none focus:ring-1 focus:ring-ink"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
            {(['ALL', 'ACTIVE', 'CLOSED', 'DRAFT'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-3 py-1.5 font-mono text-xs uppercase border transition-colors ${
                  filterStatus === status
                    ? 'bg-ink text-paper border-ink font-bold'
                    : 'bg-paper text-ink border-ink hover:bg-canvas'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {loading ? (
            <div className="bg-paper border-2 border-ink p-12 text-center font-mono text-xs text-ink-muted">
              Loading observable elections...
            </div>
          ) : filteredElections.length > 0 ? (
            filteredElections.map((elec) => (
              <div
                key={elec.id}
                onClick={() => navigate(`/observer/results?electionId=${encodeURIComponent(elec.id)}`)}
                className="bg-paper border-2 border-ink p-6 hover:shadow-brutal transition-all cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 flex-grow">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-ink-muted bg-canvas border border-ink/40 px-2 py-0.5">
                      {elec.id.slice(0, 8)}
                    </span>
                    <StatusStamp status={stampFor(elec.status)} label={elec.status} size="sm" />
                    <span className="font-mono text-[11px] text-ink-muted uppercase">
                      // {elec.type}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-lg md:text-xl text-ink group-hover:underline">
                    {elec.title}
                  </h3>

                  {elec.description && (
                    <p className="font-sans text-xs text-ink-secondary line-clamp-2">{elec.description}</p>
                  )}

                  <div className="flex flex-wrap gap-4 pt-1 font-mono text-[11px] text-ink-secondary">
                    <span>START: <strong className="text-ink">{elec.startDate ? new Date(elec.startDate).toLocaleDateString() : 'N/A'}</strong></span>
                    <span>END: <strong className="text-ink">{elec.endDate ? new Date(elec.endDate).toLocaleDateString() : 'N/A'}</strong></span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                  <BrutalistButton variant="secondary" size="sm">
                    View Results
                    <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
                  </BrutalistButton>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-paper border-2 border-ink p-12 text-center space-y-3">
              <Eye className="w-8 h-8 mx-auto text-ink-muted" />
              <h3 className="font-display font-bold text-base uppercase text-ink">
                No Matching Elections Found
              </h3>
              <p className="font-sans text-xs text-ink-secondary max-w-md mx-auto">
                No observable elections match your current filter criteria.
              </p>
              <BrutalistButton variant="secondary" size="sm" onClick={() => { setSearchTerm(''); setFilterStatus('ALL'); }}>
                Reset Filters
              </BrutalistButton>
            </div>
          )}
        </div>

        <section className="bg-canvas border-2 border-ink p-4 md:p-5 flex items-start gap-4">
          <FileCheck className="w-5 h-5 text-ink shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-display font-bold text-xs uppercase text-ink">
              Independent Oversight Access
            </h4>
            <p className="font-sans text-xs text-ink-secondary leading-relaxed">
              This list aggregates active and eligible elections returned directly from the backend API. Official results become accessible once an election closes.
            </p>
          </div>
        </section>
      </main>

      <CivicFooter />
    </div>
  );
};
