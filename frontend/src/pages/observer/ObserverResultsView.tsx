import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi, tallyApi, type ElectionSummary } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Download, ArrowLeft, Hash, Layers, AlertCircle, Lock } from 'lucide-react';

export const ObserverResultsView: React.FC = () => {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const electionIdParam = searchParams.get('electionId') || '';

  const [elections, setElections] = useState<ElectionSummary[]>([]);
  const [selectedId, setSelectedId] = useState(electionIdParam);
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notClosed, setNotClosed] = useState(false);

  useEffect(() => {
    let active = true;
    const loadElections = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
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
        const list = Array.from(map.values());
        setElections(list);
        if (!selectedId && list.length > 0) {
          const closedFirst = list.find((e) => e.status === 'CLOSED' || e.status === 'ARCHIVED') || list[0];
          setSelectedId(closedFirst.id);
        } else if (list.length === 0 && !selectedId) {
          setLoading(false);
        }
      } catch (err: any) {
        if (active) {
          setError(err?.message || 'Failed to load elections.');
          setLoading(false);
        }
      }
    };
    loadElections();
    return () => {
      active = false;
    };
  }, [user]);

  useEffect(() => {
    let active = true;
    const loadResults = async () => {
      if (!user || !selectedId) return;
      setLoading(true);
      setError('');
      setNotClosed(false);
      setResults(null);
      try {
        const res = await tallyApi.getPublicResults(user, selectedId);
        if (active) setResults(res);
      } catch (err: any) {
        if (!active) return;
        const msg = err?.message || '';
        if (msg.toLowerCase().includes('close') || err?.status === 403) {
          setNotClosed(true);
        } else {
          setError(msg || 'Failed to load published results.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadResults();
    return () => {
      active = false;
    };
  }, [user, selectedId]);

  const handleDownloadJson = () => {
    if (!results) return;
    const blob = new Blob([JSON.stringify(results, null, 2)], { type: 'application/json;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `observer-results-${results.electionId.slice(0, 8)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/observer/elections" className="hover:text-ink hover:underline">
            OBSERVER ROSTER
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            PUBLISHED RESULTS AUDIT
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp
                  status={results ? 'verified' : notClosed ? 'draft' : 'pending'}
                  label={results ? results.status : notClosed ? 'OPEN / UNSEALED' : 'RESULTS'}
                  size="sm"
                />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // PUBLIC RESULT VERIFICATION
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                {results?.title || 'OBSERVER RESULTS VIEW'}
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Verified published tally returned directly from the server once an election closes.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton
                variant="primary"
                size="md"
                disabled={!results}
                onClick={handleDownloadJson}
              >
                <Download className="w-4 h-4 mr-1.5" />
                Export JSON
              </BrutalistButton>
              <Link to="/observer/tally-audit">
                <BrutalistButton variant="secondary" size="md">
                  <Hash className="w-4 h-4 mr-1.5" />
                  Tally Audit Logs
                </BrutalistButton>
              </Link>
            </div>
          </div>

          {elections.length > 0 && (
            <div className="pt-4 border-t border-wire-hairline">
              <label className="font-mono text-[11px] font-bold uppercase text-ink block mb-1">
                Select Election
              </label>
              <select
                value={selectedId}
                onChange={(e) => {
                  setSelectedId(e.target.value);
                  setSearchParams({ electionId: e.target.value });
                }}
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

        {error && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{error}</span>
          </div>
        )}

        {loading ? (
          <div className="bg-paper border-2 border-ink p-12 text-center font-mono text-xs text-ink-muted">
            Loading published results...
          </div>
        ) : notClosed ? (
          <div className="bg-paper border-2 border-ink p-8 flex items-start gap-3">
            <Lock size={20} className="text-ink shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h2 className="font-display font-bold text-base uppercase text-ink">
                Results Published Only After Election Closes
              </h2>
              <p className="font-sans text-xs text-ink-secondary">
                Select a CLOSED or ARCHIVED election to inspect the official public tally.
              </p>
            </div>
          </div>
        ) : results ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-extrabold text-base md:text-lg uppercase text-ink flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Official Candidate Tally
              </h2>
              <span className="font-mono text-xs text-ink-muted">
                VALID: {results.validVotes} / TOTAL: {results.totalVotes}
              </span>
            </div>

            {(results.candidates || []).map((c: any, idx: number) => {
              const isWinner = results.winnerId ? results.winnerId === c.id : idx === 0 && c.votes > 0;
              return (
                <div
                  key={c.id}
                  className={`bg-paper border-2 p-6 transition-all ${
                    isWinner ? 'border-ink shadow-brutal' : 'border-ink shadow-sm'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-ink-muted bg-canvas border border-ink/40 px-2 py-0.5">
                          CANDIDATE #{idx + 1}
                        </span>
                        {isWinner && (
                          <span className="px-2.5 py-0.5 font-mono text-[10px] font-extrabold bg-emerald-700 text-white uppercase tracking-wider">
                            WINNER
                          </span>
                        )}
                      </div>
                      <h3 className="font-display font-extrabold text-xl text-ink">{c.name}</h3>
                      {c.bio && <p className="font-sans text-xs text-ink-secondary">{c.bio}</p>}
                    </div>

                    <div className="text-left sm:text-right font-mono">
                      <span className="text-2xl md:text-3xl font-display font-black text-ink block">
                        {Number(c.percentage || 0).toFixed(1)}%
                      </span>
                      <span className="text-xs text-ink-secondary font-bold">
                        {Number(c.votes || 0).toLocaleString()} VOTES
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 w-full bg-canvas border border-ink h-3 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${isWinner ? 'bg-ink' : 'bg-ink/50'}`}
                      style={{ width: `${Math.min(100, Math.max(0, Number(c.percentage || 0)))}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-paper border-2 border-ink p-12 text-center font-mono text-xs text-ink-muted">
            Select an election to view results.
          </div>
        )}

        <div className="flex justify-between items-center pt-2">
          <Link to="/observer/elections" className="inline-flex items-center gap-1.5 font-mono text-xs text-ink hover:underline font-bold">
            <ArrowLeft className="w-4 h-4" />
            RETURN TO OBSERVER DIRECTORY
          </Link>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
