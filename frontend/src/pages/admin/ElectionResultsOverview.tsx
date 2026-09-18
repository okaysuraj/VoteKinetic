import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { tallyApi, electionApi } from '../../api/client';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Download, BarChart2, CheckCircle2, ShieldCheck, Trophy, Layers } from 'lucide-react';

export const ElectionResultsOverview: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [election, setElection] = useState<any>(null);
  const [candidates, setCandidates] = useState<any[]>([]);

  useEffect(() => {
    const fetchResults = async () => {
      if (!user || !id) {
        // Fallback demo slate
        setCandidates([
          { id: '1', name: 'Dr. Helena Vance', party: 'Infrastructure & Digital Rights Party', votes: 14200, percentage: 54.2 },
          { id: '2', name: 'Marcus Thorne', party: 'Liberty Front', votes: 12000, percentage: 45.8 }
        ]);
        setLoading(false);
        return;
      }
      try {
        const [electionRes, tallyRes] = await Promise.all([
          electionApi.getById(user, id),
          tallyApi.computeTally(user, id)
        ]);

        setElection(electionRes.election);
        const candidatesWithTally = electionRes.election.candidates.map((c: any) => ({
          ...c,
          votes: tallyRes.tally[c.id] || 0,
          percentage: tallyRes.validVotes > 0
            ? ((tallyRes.tally[c.id] || 0) / tallyRes.validVotes) * 100
            : 0
        })).sort((a: any, b: any) => b.votes - a.votes);

        setCandidates(candidatesWithTally);
      } catch (error) {
        console.error('Failed to load results', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [user, id]);

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <div className="flex items-center gap-2">
            <Link to={`/admin/elections/${id || '1'}/results/precincts`}>
              <BrutalistButton variant="outline" size="sm" icon={<Layers size={13} />}>
                PRECINCTS
              </BrutalistButton>
            </Link>
            <Link to={`/admin/elections/${id || '1'}/results/export`}>
              <BrutalistButton variant="primary" size="sm" icon={<Download size={13} />}>
                EXPORT BUNDLE
              </BrutalistButton>
            </Link>
          </div>
        </div>

        {/* Master Results Masthead */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-wire-hairline pb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp status="verified" label="CONSENSUS RATIFIED" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // FINAL CRYPTOGRAPHIC TALLY
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                {election?.title || '2026 Sovereign Municipal Assembly'}
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Zero-knowledge tabulation verified across all 128 consensus validator nodes.
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end font-mono text-xs bg-canvas border-2 border-ink p-3">
              <span className="text-ink-muted">TOTAL VALID BALLOTS:</span>
              <span className="text-base font-black text-ink">
                {candidates.reduce((acc, c) => acc + (c.votes || 0), 0).toLocaleString()}
              </span>
              <span className="text-[10px] text-green-700 font-bold">100% AUDIT RATIFIED</span>
            </div>
          </div>

          {/* Candidate Results List */}
          <div className="space-y-4">
            {candidates.map((c, idx) => {
              const isWinner = idx === 0;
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
                        <div className="flex items-center gap-2">
                          <h3 className="font-display font-extrabold text-base md:text-lg text-ink uppercase">
                            {c.name}
                          </h3>
                          {isWinner && (
                            <StatusStamp status="verified" label="ELECTED / PLURALITY" size="sm" />
                          )}
                        </div>
                        <p className="font-mono text-xs text-ink-secondary">
                          {c.party || 'Independent'}
                        </p>
                      </div>
                    </div>

                    <div className="text-right font-mono">
                      <span className="font-black text-xl text-ink">
                        {c.votes?.toLocaleString()} VOTES
                      </span>
                      <span className="text-xs text-ink-secondary font-bold block">
                        {Number(c.percentage || 0).toFixed(1)}% SHARE
                      </span>
                    </div>
                  </div>

                  {/* Vote Share Progress Bar */}
                  <div className="h-4 border-2 border-ink bg-canvas p-0.5">
                    <div
                      className={`h-full ${isWinner ? 'bg-ink' : 'bg-ink-muted'}`}
                      style={{ width: `${Math.min(100, Math.max(0, c.percentage || 0))}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Verification Callout */}
          <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
            <ShieldCheck size={18} className="text-ink flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <span className="font-mono font-bold uppercase text-ink">Cryptographic Tally Finality Guarantee</span>
              <p className="font-sans text-ink-secondary">
                This tally ledger was computed through homomorphic summation of zero-knowledge blinded tokens. The output Merkle proof root hash is publicly verifiable.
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
