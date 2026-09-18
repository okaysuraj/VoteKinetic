import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { 
  Eye, 
  ShieldCheck, 
  Search, 
  SlidersHorizontal, 
  ArrowUpRight, 
  Cpu, 
  CheckCircle2, 
  Clock, 
  FileCheck,
  ChevronRight
} from 'lucide-react';

export const ObserverElectionList: React.FC = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'ALL' | 'LIVE' | 'TALLYING' | 'CLOSED'>('ALL');

  const elections = [
    {
      id: 'VK-2024-GBL-001',
      title: 'National Presidential Election 2024',
      jurisdiction: 'Federal Electoral Commission',
      status: 'live' as const,
      statusLabel: 'LIVE VOTING',
      turnout: '74.2%',
      votesCast: '1,492,021',
      nodes: '128 / 128 Online',
      zkProofs: '420,119 Verified',
      lastBlock: '#14,892,105'
    },
    {
      id: 'VK-2024-MUN-004',
      title: 'Metropolitan City Council District 4',
      jurisdiction: 'Municipal Election Office',
      status: 'pending' as const,
      statusLabel: 'TALLYING',
      turnout: '68.5%',
      votesCast: '342,880',
      nodes: '64 / 64 Online',
      zkProofs: '342,880 Verified',
      lastBlock: '#14,891,980'
    },
    {
      id: 'VK-2024-EDU-012',
      title: 'State University Faculty Senate Quorum',
      jurisdiction: 'Board of Regents',
      status: 'closed' as const,
      statusLabel: 'CERTIFIED CLOSED',
      turnout: '91.3%',
      votesCast: '12,450',
      nodes: '32 / 32 Online',
      zkProofs: '12,450 Verified',
      lastBlock: '#14,889,400'
    }
  ];

  const filteredElections = elections.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          e.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          e.jurisdiction.toLowerCase().includes(searchTerm.toLowerCase());
    if (filterStatus === 'ALL') return matchesSearch;
    if (filterStatus === 'LIVE') return matchesSearch && e.status === 'live';
    if (filterStatus === 'TALLYING') return matchesSearch && e.status === 'pending';
    if (filterStatus === 'CLOSED') return matchesSearch && e.status === 'closed';
    return matchesSearch;
  });

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/dashboard" className="hover:text-ink hover:underline">
            PLATFORM
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            OBSERVER WITNESS ROSTER
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="live" label="ACCREDITED OBSERVER ACCESS" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // ARTICLE 12 CIVIC SCRUTINY CHARTER
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                INDEPENDENT ELECTION REGISTRY
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Public ledger verification directory for accredited third-party witnesses, non-partisan audit teams, and civic monitors. All cryptographic streams are verifiable via open client binaries.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link to="/observer/audit">
                <BrutalistButton variant="primary" size="md">
                  <Eye className="w-4 h-4 mr-1.5" />
                  Live Audit Telemetry
                </BrutalistButton>
              </Link>
              <Link to="/voter/integrity">
                <BrutalistButton variant="secondary" size="md">
                  <ShieldCheck className="w-4 h-4 mr-1.5" />
                  Verify Merkle Root
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Search & Filter Toolbar */}
        <div className="bg-paper border-2 border-ink p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search docket, title, jurisdiction..."
              className="w-full pl-9 pr-3 py-2 bg-canvas border border-ink font-mono text-xs focus:outline-none focus:ring-1 focus:ring-ink"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
            {(['ALL', 'LIVE', 'TALLYING', 'CLOSED'] as const).map((status) => (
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

        {/* Election Audit Cards List */}
        <div className="space-y-4">
          {filteredElections.map((elec) => (
            <div 
              key={elec.id}
              onClick={() => navigate(`/observer/results`)}
              className="bg-paper border-2 border-ink p-6 hover:shadow-brutal transition-all cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 flex-grow">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-ink-muted bg-canvas border border-ink/40 px-2 py-0.5">
                    {elec.id}
                  </span>
                  <StatusStamp status={elec.status} label={elec.statusLabel} size="sm" />
                  <span className="font-mono text-[11px] text-ink-muted uppercase">
                    // {elec.jurisdiction}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-lg md:text-xl text-ink group-hover:underline">
                  {elec.title}
                </h3>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 font-mono text-xs text-ink-secondary">
                  <div>
                    <span className="text-[10px] text-ink-muted block uppercase">Turnout</span>
                    <strong className="text-ink text-sm font-bold">{elec.turnout}</strong>
                    <span className="text-[10px] text-ink-muted block">({elec.votesCast})</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-ink-muted block uppercase">Consensus Nodes</span>
                    <strong className="text-ink text-sm font-bold">{elec.nodes}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-ink-muted block uppercase">ZK-Proof Status</span>
                    <strong className="text-ink text-sm font-bold text-emerald-800">{elec.zkProofs}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-ink-muted block uppercase">Block Height</span>
                    <strong className="text-ink text-sm font-bold">{elec.lastBlock}</strong>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                <BrutalistButton variant="secondary" size="sm">
                  View Tally & Logs
                  <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-0.5 transition-transform" />
                </BrutalistButton>
              </div>
            </div>
          ))}

          {filteredElections.length === 0 && (
            <div className="bg-paper border-2 border-ink p-12 text-center space-y-3">
              <Eye className="w-8 h-8 mx-auto text-ink-muted" />
              <h3 className="font-display font-bold text-base uppercase text-ink">
                No Monitored Contests Match Docket Search
              </h3>
              <p className="font-sans text-xs text-ink-secondary max-w-md mx-auto">
                No matching elections found for filter query. Reset search parameters or connect to alternate node cluster.
              </p>
              <BrutalistButton variant="secondary" size="sm" onClick={() => { setSearchTerm(''); setFilterStatus('ALL'); }}>
                Reset Filters
              </BrutalistButton>
            </div>
          )}
        </div>

        {/* Global Observer Verification Notice */}
        <section className="bg-canvas border-2 border-ink p-4 md:p-5 flex items-start gap-4">
          <FileCheck className="w-5 h-5 text-ink shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-display font-bold text-xs uppercase text-ink">
              Statutory Observer Cryptographic Independence
            </h4>
            <p className="font-sans text-xs text-ink-secondary leading-relaxed">
              Third-party observers are mathematically independent of the platform operator. All proofs are published under non-interactive zero-knowledge schemas (NIZKP) and can be recalculated locally using the VoteKinetic Validator CLI.
            </p>
          </div>
        </section>
      </main>

      <CivicFooter />
    </div>
  );
};
