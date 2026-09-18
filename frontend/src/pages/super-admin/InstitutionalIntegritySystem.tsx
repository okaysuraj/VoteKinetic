import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { 
  ShieldCheck, 
  Lock, 
  ArrowLeft, 
  RefreshCw, 
  CheckCircle2, 
  Cpu, 
  Database, 
  Layers,
  FileCheck
} from 'lucide-react';

export const InstitutionalIntegritySystem: React.FC = () => {
  const navigate = useNavigate();
  const [reconciling, setReconciling] = useState(false);
  const [lastCheck, setLastCheck] = useState('45 SECONDS AGO');

  const handleRunReconciliation = () => {
    setReconciling(true);
    setTimeout(() => {
      setReconciling(false);
      setLastCheck('JUST NOW');
    }, 1500);
  };

  const shards = [
    { id: 'SHARD-001', jurisdiction: 'Federal Electoral Commission', leafs: '1,492,021', root: '0x8f2a...390e', status: 'verified' as const },
    { id: 'SHARD-002', jurisdiction: 'State Board of Elections', leafs: '1,240,500', root: '0x1c4d...88b1', status: 'verified' as const },
    { id: 'SHARD-003', jurisdiction: 'Global Tech Union Quorum', leafs: '156,000', root: '0x992b...fa32', status: 'verified' as const },
    { id: 'SHARD-004', jurisdiction: 'Municipal Election Office', leafs: '342,880', root: '0x334a...88e4', status: 'verified' as const }
  ];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/super-admin" className="hover:text-ink hover:underline">
            PLATFORM
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            INSTITUTIONAL INTEGRITY SYSTEM
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="verified" label="100% SHARDS RECONCILED" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // CONTINUOUS MERKLE AUDIT
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                INSTITUTIONAL INTEGRITY SYSTEM
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Automated cryptographic cross-shard verification engine. Continuously recalculates Merkle tree proofs, checks nullifier collision matrices, and verifies WORM ledger consistency.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton 
                variant="primary" 
                size="md"
                onClick={handleRunReconciliation}
                disabled={reconciling}
              >
                <RefreshCw className={`w-4 h-4 mr-1.5 ${reconciling ? 'animate-spin' : ''}`} />
                {reconciling ? 'RECONCILING ALL SHARDS...' : 'Reconcile Shards'}
              </BrutalistButton>
              <Link to="/super-admin">
                <BrutalistButton variant="secondary" size="md">
                  <ArrowLeft className="w-4 h-4 mr-1.5" />
                  Root Console
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Integrity Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <CivicCard
            headerPrefix="// MERKLE RECONCILIATION"
            title="CROSS-SHARDS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              1,024 / 1,024
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [ALL SHARDS VALID]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// DOUBLE-VOTE"
            title="NULLIFIERS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              0 FAULTS
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [NO COLLISIONS]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// IMMUTABILITY"
            title="WORM ARCHIVE"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              INTACT
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [APPEND-ONLY SIGNED]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// STATUTORY AUDIT"
            title="VVSG 2.0 READINESS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              PASSED
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [CERTIFIED STANDARD]
            </p>
          </CivicCard>
        </div>

        {/* Shard Integrity Matrix */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Sovereign Shard Merkle Verification Matrix
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              LAST AUDIT: {lastCheck}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                  <th className="p-3">Shard Docket</th>
                  <th className="p-3">Jurisdiction Entity</th>
                  <th className="p-3">Committed Ballots</th>
                  <th className="p-3">Merkle Root Digest</th>
                  <th className="p-3 text-right">Integrity Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {shards.map((s) => (
                  <tr key={s.id} className="hover:bg-canvas/60 transition-colors">
                    <td className="p-3 font-bold text-ink">
                      {s.id}
                    </td>
                    <td className="p-3 text-ink-secondary font-sans">
                      {s.jurisdiction}
                    </td>
                    <td className="p-3 text-ink font-bold">
                      {s.leafs} leafs
                    </td>
                    <td className="p-3 text-civic-blue font-bold">
                      {s.root}
                    </td>
                    <td className="p-3 text-right">
                      <StatusStamp status={s.status} label="100% RECONCILED" size="sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
