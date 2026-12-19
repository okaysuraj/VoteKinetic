import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { tallyApi, electionApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Download, ShieldCheck, Layers, AlertCircle, Lock } from 'lucide-react';

export const ElectionResultsOverview: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [election, setElection] = useState<any>(null);
  const [candidates, setCandidates] = useState<any[]>([]);
  const [totalVotes, setTotalVotes] = useState(0);
  const [validVotes, setValidVotes] = useState(0);
  const [error, setError] = useState('');
  const [notClosed, setNotClosed] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchResults = async () => {
      if (!user || !id) {
        setLoading(false);
        return;
      }
      setLoading(true);
      setError('');
      setNotClosed(false);
      try {
        const electionRes = await electionApi.getById(user, id);
        if (!active) return;
        const el = electionRes.election;
        setElection(el);

        if (el.status !== 'CLOSED' && el.status !== 'ARCHIVED') {
          setNotClosed(true);
          setCandidates([]);
          setTotalVotes(el._count?.votes ?? 0);
          return;
        }

        try {
          const publicRes = await tallyApi.getPublicResults(user, id);
          if (!active) return;
          setCandidates(publicRes.candidates || []);
          setTotalVotes(publicRes.totalVotes ?? 0);
          setValidVotes(publicRes.validVotes ?? 0);
        } catch {
          const tallyRes = await tallyApi.computeTally(user, id);
          if (!active) return;
          const mapped = (el.candidates || [])
            .map((c: any) => ({
              ...c,
              votes: tallyRes.tally[c.id] || 0,
              percentage: tallyRes.validVotes > 0 ? ((tallyRes.tally[c.id] || 0) / tallyRes.validVotes) * 100 : 0,
            }))
            .sort((a: any, b: any) => b.votes - a.votes);
          setCandidates(mapped);
          setTotalVotes(tallyRes.totalVotes ?? 0);
          setValidVotes(tallyRes.validVotes ?? 0);
        }
      } catch (err: any) {
        if (active) setError(err?.message || 'Failed to load election results.');
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchResults();
    return () => {
      active = false;
    };
  }, [user, id]);

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <div className="flex items-center gap-2">
            {id && (
              <>
                <Link to={`/admin/elections/${id}/results-detailed`}>
                  <BrutalistButton variant="outline" size="sm" icon={<Layers size={13} />}>
                    DETAILS
                  </BrutalistButton>
                </Link>
                <Link to={`/admin/elections/${id}/result-export`}>
                  <BrutalistButton variant="primary" size="sm" icon={<Download size={13} />}>
                    EXPORT BUNDLE
                  </BrutalistButton>
                </Link>
              </>
            )}
          </div>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-wire-hairline pb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp
                  status={notClosed ? 'draft' : 'verified'}
                  label={election?.status || 'TALLY'}
                  size="sm"
                />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // OFFICIAL TALLY
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                {election?.title || 'Election Results'}
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Tallies are computed strictly after an election reaches CLOSED or ARCHIVED status.
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end font-mono text-xs bg-canvas border-2 border-ink p-3">
              <span className="text-ink-muted">{notClosed ? 'BALLOTS CAST:' : 'VALID / TOTAL:'}</span>
              <span className="text-base font-black text-ink">
                {notClosed ? totalVotes.toLocaleString() : `${validVotes.toLocaleString()} / ${totalVotes.toLocaleString()}`}
              </span>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
              <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
              <span className="font-mono font-bold">{error}</span>
            </div>
          )}

          {loading ? (
            <div className="py-10 text-center font-mono text-xs text-ink-muted">Loading results...</div>
          ) : notClosed ? (
            <div className="border-2 border-ink bg-canvas p-6 flex items-start gap-3">
              <Lock size={20} className="text-ink shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h2 className="font-display font-bold text-base uppercase text-ink">
                  Results Sealed Until Election Closes
                </h2>
                <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                  This election is currently <strong>{election?.status}</strong>. To protect ballot secrecy and prevent premature disclosure, decryption and tally computation are only permitted after the election is CLOSED or ARCHIVED.
                </p>
              </div>
            </div>
          ) : candidates.length === 0 ? (
            <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
              No candidate tally rows available for this election.
            </div>
          ) : (
            <div className="space-y-4">
              {candidates.map((c, idx) => {
                const isWinner = idx === 0 && c.votes > 0;
                return (
                  <div
                    key={c.id}
                    className={`border-2 border-ink p-5 bg-canvas space-y-3 transition-all ${
                      isWinner ? 'shadow-brutal bg-paper' : ''
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 ${
                          isWinner ? 'bg-ink text-paper' : 'border-2 border-ink bg-canvas'
                        }`}>
                          #{idx + 1}
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-display font-extrabold text-base md:text-lg text-ink uppercase">
                              {c.name}
                            </h3>
                            {isWinner && (
                              <StatusStamp status="verified" label="LEADING / WINNER" size="sm" />
                            )}
                          </div>
                          {c.bio && <p className="font-mono text-xs text-ink-secondary">{c.bio}</p>}
                        </div>
                      </div>

                      <div className="text-right font-mono">
                        <span className="font-black text-xl text-ink">
                          {Number(c.votes || 0).toLocaleString()} VOTES
                        </span>
                        <span className="text-xs text-ink-secondary font-bold block">
                          {Number(c.percentage || 0).toFixed(1)}% SHARE
                        </span>
                      </div>
                    </div>

                    <div className="h-4 border-2 border-ink bg-canvas p-0.5">
                      <div
                        className={`h-full ${isWinner ? 'bg-ink' : 'bg-ink-muted'}`}
                        style={{ width: `${Math.min(100, Math.max(0, Number(c.percentage || 0)))}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
            <ShieldCheck size={18} className="text-ink flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-mono font-bold uppercase text-ink">Server-Computed Official Tally</span>
              <p className="font-sans text-ink-secondary">
                Results shown here are calculated directly from decrypted ballots stored in PostgreSQL once the election closes.
              </p>
            </div>
          </div>
        </section>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
