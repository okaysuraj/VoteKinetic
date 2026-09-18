import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/client';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { 
  Vote, 
  Users, 
  ShieldCheck, 
  Plus, 
  Activity, 
  FileText, 
  ExternalLink,
  History,
  Settings,
  BarChart3,
  Copy,
  Archive,
  ArrowRight
} from 'lucide-react';

export const ElectionAdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [elections, setElections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      electionApi.listAll(user)
        .then(res => setElections(res.elections || []))
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [user]);

  const defaultElections = [
    { 
      id: 'REF-2026-01', 
      name: '2026 Institutional General Assembly', 
      status: 'ACTIVE', 
      type: 'Direct Plurality', 
      participation: 74, 
      registeredVoters: 24500, 
      ballotsCast: 18130 
    },
    { 
      id: 'MUN-2026-05', 
      name: 'Municipal Public Goods Referendum', 
      status: 'ACTIVE', 
      type: 'Civic Referendum', 
      participation: 62, 
      registeredVoters: 38200, 
      ballotsCast: 23684 
    },
    { 
      id: 'FAC-2026-12', 
      name: 'Faculty Executive Council Rotation', 
      status: 'PENDING', 
      type: 'Ranked Choice', 
      participation: null, 
      registeredVoters: 1200, 
      ballotsCast: 0 
    },
    { 
      id: 'CON-2025-09', 
      name: '2025 Constitutional Governance Accord', 
      status: 'COMPLETED', 
      type: 'Supermajority', 
      participation: 89, 
      registeredVoters: 15400, 
      ballotsCast: 13706 
    }
  ];

  const displayElections = elections.length > 0 ? elections.map((e, i) => ({
    id: e.id || `ELEC-${i + 1}`,
    name: e.title || `Election ${i + 1}`,
    status: (e.status || 'ACTIVE').toUpperCase(),
    type: e.type || 'Direct Plurality',
    participation: e.stats?.turnoutPercentage || 68,
    registeredVoters: e.stats?.totalVoters || 12000,
    ballotsCast: e.stats?.votesCast || 8160,
  })) : defaultElections;

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-8">
        {/* Cockpit Masthead Ribbon */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp status="live" label="COMMAND CONSOLE" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // LEVEL 4 ELECTORAL PRIVILEGES // PRECINCT CONTROLLER
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-ink">
                ELECTORAL OPERATIONS CENTER
              </h1>
              <p className="font-sans text-sm text-ink-secondary mt-1 max-w-2xl leading-relaxed">
                Supervise active balloting windows, manage cryptographic voter accreditation rosters, and inspect cryptographic tally proofs.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link to="/admin/voters">
                <BrutalistButton variant="secondary" size="md">
                  Voter Registry
                </BrutalistButton>
              </Link>
              <Link to="/admin/create-election/step-1">
                <BrutalistButton 
                  variant="primary" 
                  size="md"
                  iconLeft={<Plus size={16} />}
                >
                  CREATE NEW ELECTION
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Telemetry Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <CivicCard
            headerPrefix="// METRIC 01"
            title="ACTIVE BALLOTS"
            shadow="default"
          >
            <span className="font-mono text-[10px] text-ink-muted uppercase tracking-widest block mb-1">
              POLLS CURRENTLY OPEN
            </span>
            <div className="text-4xl font-display font-extrabold text-ink my-2">
              02
            </div>
            <p className="font-mono text-xs text-civic-blue mt-auto">
              [ALL WITNESS NODES ACTIVE]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// METRIC 02"
            title="ACCREDITED VOTERS"
            shadow="default"
          >
            <span className="font-mono text-[10px] text-ink-muted uppercase tracking-widest block mb-1">
              ROSTER PARTICIPANTS
            </span>
            <div className="text-4xl font-display font-extrabold text-ink my-2">
              63,900
            </div>
            <p className="font-mono text-xs text-emerald-700 font-bold mt-auto">
              +1,240 RECENTLY CERTIFIED
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// METRIC 03"
            title="BALLOTS RECORDED"
            shadow="default"
          >
            <span className="font-mono text-[10px] text-ink-muted uppercase tracking-widest block mb-1">
              AVERAGE TURNOUT VELOCITY
            </span>
            <div className="text-4xl font-display font-extrabold text-ink my-2">
              68.4%
            </div>
            <p className="font-mono text-xs text-ink-muted mt-auto">
              41,814 TOTAL CAST VOTES
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// METRIC 04"
            title="CONSENSUS INTEGRITY"
            shadow="default"
          >
            <span className="font-mono text-[10px] text-ink-muted uppercase tracking-widest block mb-1">
              MERKLE PROOF RELIABILITY
            </span>
            <div className="text-4xl font-display font-extrabold text-civic-green my-2">
              100%
            </div>
            <p className="font-mono text-xs text-ink-muted mt-auto">
              ZERO AUDIT EXCEPTIONS
            </p>
          </CivicCard>
        </div>

        {/* Master Elections Ledger Table */}
        <CivicCard
          headerPrefix="// ELECTORAL DOCKETS"
          title="MANAGED ELECTIONS REPOSITORY"
          shadow="lg"
        >
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-ink pb-4">
              <span className="font-mono text-xs text-ink-secondary">
                SHOWING ALL ACCREDITED PRECINCT CONTESTS
              </span>
              <div className="flex items-center gap-2">
                <Link to="/observer">
                  <BrutalistButton variant="secondary" size="sm" iconRight={<ExternalLink size={12} />}>
                    Open Observer Tally
                  </BrutalistButton>
                </Link>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                    <th className="p-3 pl-4">DOCKET SERIAL & NAME</th>
                    <th className="p-3">STATUS</th>
                    <th className="p-3">METHOD</th>
                    <th className="p-3">PARTICIPATION %</th>
                    <th className="p-3 pr-4 text-right">ADMIN ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y border-b border-wire-subtle">
                  {displayElections.map((row) => {
                    const isActive = row.status === 'ACTIVE' || row.status === 'LIVE';
                    return (
                      <tr key={row.id} className="hover:bg-canvas/60 transition-colors">
                        <td className="p-3 pl-4">
                          <span className="font-display font-bold text-sm text-ink block">
                            {row.name}
                          </span>
                          <span className="text-[10px] text-ink-muted">
                            ID: {row.id}
                          </span>
                        </td>
                        <td className="p-3">
                          {isActive ? (
                            <StatusStamp status="live" label="LIVE" size="sm" />
                          ) : row.status === 'PENDING' ? (
                            <StatusStamp status="pending" label="SCHEDULED" size="sm" />
                          ) : (
                            <StatusStamp status="closed" label="CLOSED" size="sm" />
                          )}
                        </td>
                        <td className="p-3 text-ink-secondary">
                          {row.type}
                        </td>
                        <td className="p-3">
                          {row.participation !== null ? (
                            <div className="flex items-center gap-2.5">
                              <div className="w-24 h-2.5 bg-canvas border border-ink overflow-hidden shrink-0">
                                <div 
                                  className="h-full bg-ink"
                                  style={{ width: `${row.participation}%` }}
                                />
                              </div>
                              <span className="font-bold text-ink">{row.participation}%</span>
                            </div>
                          ) : (
                            <span className="text-ink-muted">--</span>
                          )}
                        </td>
                        <td className="p-3 pr-4 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => navigate(`/admin/elections/${row.id}/status`)}
                              className="px-2 py-1 border border-wire-subtle bg-paper hover:border-ink text-ink font-semibold"
                              title="Audit Timeline"
                            >
                              Timeline
                            </button>
                            <button
                              onClick={() => navigate(`/admin/edit-election/${row.id}`)}
                              className="px-2 py-1 border border-wire-subtle bg-paper hover:border-ink text-ink font-semibold"
                              title="Configure"
                            >
                              Config
                            </button>
                            <button
                              onClick={() => navigate(`/voter/elections/${row.id}`)}
                              className="px-2 py-1 border border-wire-subtle bg-ink text-paper hover:bg-zinc-800 font-semibold"
                              title="Inspect Ballot"
                            >
                              Inspect
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
