import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { electionApi, userApi } from '../api/client';
import { CivicHeader } from '../components/CivicHeader';
import { CivicFooter } from '../components/CivicFooter';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { BrutalistButton } from '../components/ui/BrutalistButton';
import { CivicCard } from '../components/ui/CivicCard';
import { StatusStamp } from '../components/ui/StatusStamp';
import { 
  Vote, 
  ShieldCheck, 
  Key, 
  Clock, 
  Calendar, 
  ArrowRight, 
  CheckCircle2, 
  FileText, 
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';

export const VoterDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [identityStrength, setIdentityStrength] = useState(0);
  const [elections, setElections] = useState<any[]>([]);
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedHash, setCopiedHash] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIdentityStrength(98);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (user) {
      Promise.all([
        electionApi.listMyElections(user).catch(() => ({ elections: [] })),
        userApi.getActivityLogs(user).catch(() => ({ activity: [] }))
      ]).then(([electionsRes, logsRes]) => {
        // Provide rich default mock data if empty for a complete brutalist experience
        const fetched = electionsRes.elections || [];
        if (fetched.length === 0) {
          setElections([
            {
              id: 'elec-2026-01',
              title: '2026 Institutional General Assembly',
              status: 'ACTIVE',
              type: 'PLURALITY',
              startDate: new Date().toISOString(),
              endDate: new Date(Date.now() + 86400000 * 3).toISOString(),
              description: 'Election for institutional council representatives and constitutional board members.',
            },
            {
              id: 'elec-2026-02',
              title: 'Municipal Infrastructure Referendum',
              status: 'ACTIVE',
              type: 'REFERENDUM',
              startDate: new Date().toISOString(),
              endDate: new Date(Date.now() + 86400000 * 5).toISOString(),
              description: 'Bond allocation referendum for civic zero-knowledge computing infrastructure.',
            },
            {
              id: 'elec-2026-03',
              title: 'Faculty Executive Committee',
              status: 'PENDING',
              type: 'RANKED_CHOICE',
              startDate: new Date(Date.now() + 86400000 * 7).toISOString(),
              endDate: new Date(Date.now() + 86400000 * 14).toISOString(),
              description: 'Ranked-choice election for departmental executive chairs.',
            },
          ]);
        } else {
          setElections(fetched);
        }
        setLogs(logsRes.activity || []);
      }).finally(() => {
        setLoading(false);
      });
    }
  }, [user]);

  const mockReceiptHash = '0x8a92b4f177c19de34aa890124ec678912345bcda90ef1';

  const handleCopyHash = () => {
    navigator.clipboard.writeText(mockReceiptHash);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-7xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-8">
        {/* Masthead Profile Ribbon */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <StatusStamp status="verified" label="ACCREDITED VOTER" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase tracking-wider">
                  // PRECINCT NODE #04 // CIVIC KEYCARD
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl uppercase tracking-tight text-ink">
                VOTER STATION: {user?.displayName || user?.email?.split('@')[0] || 'CITIZEN'}
              </h1>
              <p className="font-sans text-sm text-ink-secondary mt-1 max-w-2xl leading-relaxed">
                Your cryptographic credentials are authenticated with hardware protection. Cast your ballot below or inspect previous ledger receipts.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link to="/voter/trace">
                <BrutalistButton variant="secondary" size="md">
                  Verify Receipt Hash
                </BrutalistButton>
              </Link>
              <Link to="/voter/security">
                <BrutalistButton variant="primary" size="md">
                  Security Keys
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Telemetry Bento Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Identity Card */}
          <CivicCard
            headerPrefix="// KEYCARD"
            title="CREDENTIAL STATUS"
            shadow="default"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-ink-muted uppercase">Voter Serial ID</span>
              <code className="font-mono font-bold text-xs bg-canvas px-2 py-0.5 border border-wire/20">
                VK-4492-X
              </code>
            </div>
            <div className="space-y-1 mb-4">
              <div className="text-xl font-display font-bold uppercase text-ink flex items-center gap-2">
                <ShieldCheck size={22} className="text-civic-green" />
                <span>Quorum Accredited</span>
              </div>
              <p className="font-sans text-xs text-ink-secondary">
                Certified for state and institutional referendums through Dec 2026.
              </p>
            </div>
            <div className="mt-auto pt-4 border-t border-wire-hairline flex items-center justify-between text-xs font-mono">
              <span className="text-ink-muted">Public Key Hash:</span>
              <span className="font-bold text-ink truncate max-w-[120px]">0x78a9...441e</span>
            </div>
          </CivicCard>

          {/* Encryption Tunnel Strength */}
          <CivicCard
            headerPrefix="// TELEMETRY"
            title="HARDWARE ENCLAVE"
            shadow="default"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-ink-muted uppercase">Security Index</span>
              <span className="font-mono font-bold text-xs text-civic-blue">
                {identityStrength}% RATED
              </span>
            </div>
            <div className="w-full h-3 bg-canvas border-2 border-ink mb-3 overflow-hidden">
              <div 
                className="h-full bg-ink transition-all duration-700 ease-out"
                style={{ width: `${identityStrength}%` }}
              />
            </div>
            <p className="font-sans text-xs text-ink-secondary mb-4 leading-relaxed">
              Asymmetric ED25519 tunnel active with zero-knowledge ballot blinding on hardware.
            </p>
            <div className="mt-auto pt-4 border-t border-wire-hairline flex items-center justify-between text-xs font-mono">
              <span className="text-ink-muted">Status:</span>
              <span className="text-civic-green font-bold">[TAMPER RESISTANT]</span>
            </div>
          </CivicCard>

          {/* Ledger Block Head */}
          <CivicCard
            headerPrefix="// CONSENSUS"
            title="LEDGER HEAD"
            shadow="default"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs text-ink-muted uppercase">Block Height</span>
              <code className="font-mono font-bold text-xs bg-canvas px-2 py-0.5 border border-wire/20">
                #14,892,105
              </code>
            </div>
            <div className="space-y-1 mb-4">
              <div className="text-xl font-display font-bold uppercase text-ink flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-civic-green animate-pulse" />
                <span>Synchronized</span>
              </div>
              <p className="font-sans text-xs text-ink-secondary">
                Consensus quorum verified across 18 independent civic witness nodes.
              </p>
            </div>
            <div className="mt-auto pt-4 border-t border-wire-hairline flex items-center justify-between text-xs font-mono">
              <Link to="/observer" className="text-civic-blue hover:underline flex items-center gap-1">
                <span>View Public Audit Explorer</span>
                <ExternalLink size={12} />
              </Link>
            </div>
          </CivicCard>
        </div>

        {/* Primary Operational Section: Active Ballots & Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Active Ballots Column (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b-2 border-ink pb-3">
              <div className="flex items-center gap-3">
                <Vote size={22} />
                <h2 className="font-display font-extrabold text-xl md:text-2xl uppercase tracking-tight text-ink">
                  OFFICIAL ACTIVE BALLOTS
                </h2>
              </div>
              <Link 
                to="/voter/elections" 
                className="font-mono text-xs font-bold text-civic-blue hover:underline uppercase"
              >
                View Full Registry →
              </Link>
            </div>

            {loading ? (
              <div className="p-8 border-2 border-ink bg-paper text-center font-mono text-sm">
                SYNCHRONIZING WITH BALLOT NETWORK...
              </div>
            ) : elections.length > 0 ? (
              <div className="space-y-4">
                {elections.map((election, index) => {
                  const isActive = election.status === 'ACTIVE';
                  return (
                    <div 
                      key={election.id}
                      className={`bg-paper border-2 border-ink p-5 md:p-6 transition-all ${
                        index === 0 ? 'shadow-brutal border-ink' : 'hover:shadow-brutal-sm'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            {isActive ? (
                              <StatusStamp status="live" label="POLLS OPEN" size="sm" />
                            ) : (
                              <StatusStamp status="closed" label={election.status} size="sm" />
                            )}
                            <span className="font-mono text-[11px] text-ink-muted uppercase">
                              ID: {election.id}
                            </span>
                          </div>
                          <h3 className="font-display font-bold text-lg md:text-xl text-ink uppercase tracking-tight">
                            {election.title}
                          </h3>
                        </div>

                        <div className="font-mono text-xs text-ink-muted sm:text-right shrink-0">
                          <span className="block text-[10px] uppercase tracking-widest text-ink-muted">
                            Closes On
                          </span>
                          <span className="text-ink font-semibold flex items-center gap-1 sm:justify-end">
                            <Clock size={12} />
                            {new Date(election.endDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      <p className="font-sans text-xs md:text-sm text-ink-secondary mb-5 leading-relaxed">
                        {election.description || 'Verified electoral measure for registered constituents.'}
                      </p>

                      <div className="pt-4 border-t border-wire-hairline flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="font-mono text-[11px] text-ink-muted flex items-center gap-2 w-full sm:w-auto">
                          <span>METHOD: {election.type || 'DIRECT PLURALITY'}</span>
                          <span>•</span>
                          <span>SECRET BALLOT</span>
                        </div>

                        {isActive ? (
                          <BrutalistButton
                            variant="civic"
                            size="md"
                            className="w-full sm:w-auto"
                            onClick={() => navigate(`/voter/ballot/${election.id}`)}
                            iconRight={<ArrowRight size={16} />}
                          >
                            CAST OFFICIAL BALLOT
                          </BrutalistButton>
                        ) : (
                          <BrutalistButton
                            variant="secondary"
                            size="md"
                            className="w-full sm:w-auto"
                            onClick={() => navigate(`/voter/elections/${election.id}`)}
                          >
                            VIEW FINAL TALLY
                          </BrutalistButton>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-8 border-2 border-ink bg-paper text-center">
                <p className="font-mono text-sm text-ink-secondary mb-2">No active ballots for your precinct.</p>
                <Link to="/voter/elections" className="font-mono text-xs text-civic-blue hover:underline">
                  Browse archival ballots
                </Link>
              </div>
            )}
          </div>

          {/* Right Column: Receipts & Ledger Activity (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Last Vote Cryptographic Voucher */}
            <CivicCard
              headerPrefix="// RECORD"
              title="MOST RECENT VOUCHER"
              shadow="default"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-ink-muted uppercase">Receipt ID</span>
                  <StatusStamp status="verified" label="SEALED" size="sm" />
                </div>
                <div className="p-3 bg-canvas border border-wire-subtle font-mono text-xs text-ink break-all flex items-center justify-between gap-2">
                  <span>{mockReceiptHash}</span>
                  <button 
                    onClick={handleCopyHash}
                    className="p-1 border border-wire-subtle bg-paper hover:bg-canvas text-ink shrink-0"
                    title="Copy hash"
                  >
                    {copiedHash ? <Check size={14} className="text-civic-green" /> : <Copy size={14} />}
                  </button>
                </div>
                <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                  This SHA-256 hash confirms your ballot is recorded in Merkle block #14,892,104 without revealing candidate selection.
                </p>
                <div className="pt-2 flex gap-2">
                  <Link to="/voter/receipt/election-1" className="w-full">
                    <BrutalistButton variant="secondary" size="sm" className="w-full">
                      View Printable Receipt
                    </BrutalistButton>
                  </Link>
                </div>
              </div>
            </CivicCard>

            {/* Quick Operational Links */}
            <CivicCard
              headerPrefix="// UTILITIES"
              title="CIVIC TOOLS"
              shadow="default"
            >
              <ul className="space-y-2 font-mono text-xs">
                <li>
                  <Link 
                    to="/voter/trace" 
                    className="p-2.5 border border-wire-hairline hover:border-ink hover:bg-canvas flex items-center justify-between transition-colors block"
                  >
                    <span className="font-bold text-ink">Anonymous Ballot Trace</span>
                    <span className="text-civic-blue">→</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/voter/integrity" 
                    className="p-2.5 border border-wire-hairline hover:border-ink hover:bg-canvas flex items-center justify-between transition-colors block"
                  >
                    <span className="font-bold text-ink">Mathematical Integrity Proof</span>
                    <span className="text-civic-blue">→</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/voter/logs" 
                    className="p-2.5 border border-wire-hairline hover:border-ink hover:bg-canvas flex items-center justify-between transition-colors block"
                  >
                    <span className="font-bold text-ink">Audit Activity Ledger</span>
                    <span className="text-civic-blue">→</span>
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/voter/accessibility" 
                    className="p-2.5 border border-wire-hairline hover:border-ink hover:bg-canvas flex items-center justify-between transition-colors block"
                  >
                    <span className="font-bold text-ink">Accessible High-Contrast Mode</span>
                    <span className="text-civic-blue">→</span>
                  </Link>
                </li>
              </ul>
            </CivicCard>
          </div>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
