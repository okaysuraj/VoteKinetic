import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useActiveElections } from '../hooks/useElections';
import { CivicHeader } from '../components/CivicHeader';
import { CivicFooter } from '../components/CivicFooter';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { BrutalistButton } from '../components/ui/BrutalistButton';
import { StatusStamp } from '../components/ui/StatusStamp';
import { CivicCard } from '../components/ui/CivicCard';
import { 
  Vote, 
  Clock, 
  Calendar, 
  ArrowRight, 
  FileText, 
  CheckCircle2, 
  Filter
} from 'lucide-react';

export const ElectionsList: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'active' | 'upcoming' | 'past'>('active');
  const { elections, loading } = useActiveElections();

  const defaultElections = [
    { 
      id: 'elec-01', 
      title: '2026 Institutional General Assembly', 
      status: 'ACTIVE', 
      endDate: 'Nov 05, 2026 • 20:00 UTC', 
      type: 'Direct Plurality',
      description: 'Annual election for the governing board and institutional oversight council.' 
    },
    { 
      id: 'elec-02', 
      title: 'Municipal Public Goods Referendum', 
      status: 'ACTIVE', 
      endDate: 'Tomorrow • 18:00 UTC', 
      type: 'Civic Referendum',
      description: 'Capital expenditure allocation for municipal green energy infrastructure.'
    },
    { 
      id: 'elec-03', 
      title: 'Departmental Faculty Executive Committee', 
      status: 'PENDING', 
      endDate: 'Opens: Jan 12, 2027 • 09:00 UTC', 
      type: 'Ranked Choice',
      description: 'Academic committee leadership rotation election.'
    },
    { 
      id: 'elec-04', 
      title: '2025 Constitutional Amendment Tally', 
      status: 'COMPLETED', 
      endDate: 'Concluded: Nov 14, 2025', 
      type: 'Supermajority Referendum',
      description: 'Formal amendment approving zero-knowledge cryptographic voter protocols.'
    },
  ];

  const displayElections = elections && elections.length > 0 ? elections : defaultElections;

  const filteredElections = displayElections.filter((e: any) => {
    if (filter === 'active') return e.status === 'ACTIVE' || e.status === 'LIVE';
    if (filter === 'upcoming') return e.status === 'PENDING' || e.status === 'SCHEDULED';
    if (filter === 'past') return e.status === 'COMPLETED' || e.status === 'CLOSED';
    return true;
  });

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp status="live" label="BALLOT REGISTRY" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // ALL ACTIVE ELECTORAL DOCKETS
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-4xl uppercase tracking-tight text-ink">
                CIVIC BALLOT REPOSITORY
              </h1>
              <p className="font-sans text-sm text-ink-secondary mt-1 max-w-xl">
                Inspect, review, and cast encrypted votes across your eligible precincts and jurisdictions.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Link to="/voter/trace">
                <BrutalistButton variant="secondary" size="md">
                  Verify Past Ballot Hash
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Brutalist Filter Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b-2 border-ink pb-4">
          <button
            onClick={() => setFilter('active')}
            className={`px-4 py-2 font-display font-bold text-xs uppercase tracking-wider border-2 transition-all ${
              filter === 'active'
                ? 'bg-ink text-paper border-ink shadow-brutal-sm'
                : 'bg-paper text-ink border-wire-subtle hover:border-ink'
            }`}
          >
            [1] OPEN BALLOTS (ACTIVE)
          </button>
          <button
            onClick={() => setFilter('upcoming')}
            className={`px-4 py-2 font-display font-bold text-xs uppercase tracking-wider border-2 transition-all ${
              filter === 'upcoming'
                ? 'bg-ink text-paper border-ink shadow-brutal-sm'
                : 'bg-paper text-ink border-wire-subtle hover:border-ink'
            }`}
          >
            [2] SCHEDULED (UPCOMING)
          </button>
          <button
            onClick={() => setFilter('past')}
            className={`px-4 py-2 font-display font-bold text-xs uppercase tracking-wider border-2 transition-all ${
              filter === 'past'
                ? 'bg-ink text-paper border-ink shadow-brutal-sm'
                : 'bg-paper text-ink border-wire-subtle hover:border-ink'
            }`}
          >
            [3] ARCHIVED (CONCLUDED)
          </button>
        </div>

        {/* Election Dockets List */}
        <div className="space-y-4">
          {loading ? (
            <div className="p-8 border-2 border-ink bg-paper text-center font-mono text-sm">
              QUERYING BALLOT REPOSITORY...
            </div>
          ) : filteredElections.length > 0 ? (
            filteredElections.map((election: any) => {
              const isActive = election.status === 'ACTIVE' || election.status === 'LIVE';
              return (
                <div
                  key={election.id}
                  className="bg-paper border-2 border-ink shadow-brutal p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-brutal-lg"
                >
                  <div className="space-y-2 flex-grow">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {isActive ? (
                        <StatusStamp status="live" label="POLLS OPEN" size="sm" />
                      ) : filter === 'upcoming' ? (
                        <StatusStamp status="pending" label="SCHEDULED" size="sm" />
                      ) : (
                        <StatusStamp status="closed" label="CLOSED" size="sm" />
                      )}
                      <span className="font-mono text-xs text-ink-muted uppercase">
                        DOCKET: {election.id}
                      </span>
                      <span className="text-wire-subtle">•</span>
                      <span className="font-mono text-xs text-ink-secondary">
                        METHOD: {election.type || 'DIRECT PLURALITY'}
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-xl md:text-2xl uppercase tracking-tight text-ink">
                      {election.title}
                    </h2>

                    <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                      {election.description}
                    </p>

                    <div className="font-mono text-xs text-ink-muted flex items-center gap-2 pt-1">
                      <Clock size={13} />
                      <span>POLL TIMELINE: {election.endDate}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
                    <Link to={`/voter/elections/${election.id}`} className="w-full sm:w-auto">
                      <BrutalistButton variant="secondary" size="md" className="w-full sm:w-auto">
                        SPECIFICATIONS
                      </BrutalistButton>
                    </Link>

                    {isActive && (
                      <Link to={`/voter/ballot/${election.id}`} className="w-full sm:w-auto">
                        <BrutalistButton 
                          variant="civic" 
                          size="md" 
                          iconRight={<ArrowRight size={16} />}
                          className="w-full sm:w-auto"
                        >
                          OPEN BALLOT
                        </BrutalistButton>
                      </Link>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-12 border-2 border-ink bg-paper text-center">
              <p className="font-mono text-sm text-ink-secondary">
                No ballots matching filter selection [{filter.toUpperCase()}].
              </p>
            </div>
          )}
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
