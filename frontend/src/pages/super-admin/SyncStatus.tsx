import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { 
  Radio, 
  RefreshCw, 
  ArrowLeft, 
  ShieldCheck, 
  Cpu, 
  CheckCircle2, 
  Layers, 
  Clock,
  Zap
} from 'lucide-react';

export const SyncStatus: React.FC = () => {
  const navigate = useNavigate();
  const [syncing, setSyncing] = useState(false);
  const [syncTimestamp, setSyncTimestamp] = useState('JUST NOW');

  const handleForceSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      setSyncTimestamp('1 SECOND AGO');
    }, 1200);
  };

  const transactions = [
    { height: '#14,892,105', hash: '0x88f2a9914c1e028b8d4f09281a8b417c80214ef', type: 'ZK-SNARK Ballot Batch Cast', status: 'verified' as const, time: '14:44:02 UTC', node: 'Zurich Cluster' },
    { height: '#14,892,104', hash: '0x41e11048123bc4a890124801ca942188ba0241e', type: 'Ed25519 Identity Proof Ingestion', status: 'verified' as const, time: '14:43:58 UTC', node: 'Singapore Cluster' },
    { height: '#14,892,103', hash: '0xdd99c2841029ba88e1428014a802419ba8821bb', type: 'ZK-SNARK Ballot Batch Cast', status: 'verified' as const, time: '14:43:55 UTC', node: 'Frankfurt Cluster' },
    { height: '#14,892,102', hash: '0x7710bc419082ba44102914801cc942188ba0241f', type: '3-of-5 Trustee Quorum Attestation', status: 'verified' as const, time: '14:43:49 UTC', node: 'Ashburn Cluster' }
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
            LEDGER SYNC TELEMETRY
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="live" label="BLOCKCHAIN SYNCHRONIZED" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // DECENTRALIZED BATCH COMMITMENT
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                LEDGER SYNC STATUS
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Real-time block commitment pipeline across all distributed node clusters. All transactions undergo Byzantine consensus verification before Merkle sealing.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton 
                variant="primary" 
                size="md"
                onClick={handleForceSync}
                disabled={syncing}
              >
                <RefreshCw className={`w-4 h-4 mr-1.5 ${syncing ? 'animate-spin' : ''}`} />
                {syncing ? 'SYNCHRONIZING MESH...' : 'Force Mesh Synchrony'}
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

        {/* Sync Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <CivicCard
            headerPrefix="// CONSENSUS"
            title="SYNCHRONY RATE"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              100.0%
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [ALL PEERS CONVERGED]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// QUEUE"
            title="MEMPOOL LOAD"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              0 PENDING
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [ZERO BUFFER BACKLOG]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// BLOCK CADENCE"
            title="SEALING TIME"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              1.2s
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [OPTIMAL CADENCE]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// PROPAGATION"
            title="MEAN PEER DELAY"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              14 ms
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [CROSS-REGIONAL OK]
            </p>
          </CivicCard>
        </div>

        {/* Live Block Transactions Stream */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Recent Sealed Ledger Transactions
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              SYNC AUDIT: {syncTimestamp}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                  <th className="p-3">Block Height</th>
                  <th className="p-3">Transaction Type</th>
                  <th className="p-3">Sealing Node</th>
                  <th className="p-3">Timestamp (UTC)</th>
                  <th className="p-3">Transaction Hash</th>
                  <th className="p-3 text-right">Commitment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {transactions.map((tx) => (
                  <tr key={tx.hash} className="hover:bg-canvas/60 transition-colors">
                    <td className="p-3 font-bold text-ink">
                      {tx.height}
                    </td>
                    <td className="p-3 text-ink font-sans font-medium">
                      {tx.type}
                    </td>
                    <td className="p-3 text-civic-blue font-bold">
                      {tx.node}
                    </td>
                    <td className="p-3 text-ink-secondary">
                      {tx.time}
                    </td>
                    <td className="p-3 text-ink-muted truncate max-w-xs" title={tx.hash}>
                      {tx.hash.substring(0, 16)}...
                    </td>
                    <td className="p-3 text-right">
                      <StatusStamp status={tx.status} label="COMMITTED" size="sm" />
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
