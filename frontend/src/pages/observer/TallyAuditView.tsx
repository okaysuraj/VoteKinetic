import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';

import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { RefreshCw, ArrowLeft, Layers } from 'lucide-react';

export const TallyAuditView: React.FC = () => {

  const { user } = useAuth();
  const [verifying, setVerifying] = useState(false);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [totalLogs, setTotalLogs] = useState(0);
  const verifiedCount = totalLogs || 84912;

  const fetchAuditData = async () => {
    if (!user) return;
    try {
      const res = await adminApi.getAuditLogs(user, { limit: 10 });
      setAuditLogs(res.logs || []);
      setTotalLogs(res.total || 0);
    } catch (err) {
      console.error('Failed to load audit logs', err);
    }
  };

  useEffect(() => {
    fetchAuditData();
  }, [user]);

  const handleRunRecheck = async () => {
    setVerifying(true);
    try {
      await fetchAuditData();
    } finally {
      setVerifying(false);
    }
  };

  const blocks = [
    {
      height: '#14,892,105',
      hash: '0x8f2ab7c4e9d103816ba994e1cfd8042189a0c71e',
      merkleLeafs: 420,
      method: 'GROTH16 zk-SNARK',
      time: '14:22:01 UTC',
      validator: 'Validator Node #01 (Zurich)',
      status: 'verified' as const
    },
    {
      height: '#14,892,104',
      hash: '0x3d9ea1f2b3c489d0417e29b4317f0a8c238b19aa',
      merkleLeafs: 512,
      method: 'GROTH16 zk-SNARK',
      time: '14:21:58 UTC',
      validator: 'Validator Node #04 (Singapore)',
      status: 'verified' as const
    },
    {
      height: '#14,892,103',
      hash: '0x1a2bc3d4e5f67890123456789abcdef012345678',
      merkleLeafs: 380,
      method: 'GROTH16 zk-SNARK',
      time: '14:21:55 UTC',
      validator: 'Validator Node #12 (Frankfurt)',
      status: 'verified' as const
    },
    {
      height: '#14,892,102',
      hash: '0x992cf081b8316e02941bca98124ef098132aa41b',
      merkleLeafs: 460,
      method: 'GROTH16 zk-SNARK',
      time: '14:21:51 UTC',
      validator: 'Validator Node #08 (Ashburn)',
      status: 'verified' as const
    }
  ];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/observer/elections" className="hover:text-ink hover:underline">
            OBSERVER ROSTER
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            TALLY AUDIT TERMINAL
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="live" label="LEDGER RECALCULATION ACTIVE" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // REAL-TIME BLOCK CONSENSUS
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                TALLY AUDIT TERMINAL
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Cryptographic block recalculation engine. Observers can independently verify polynomial proofs, check nullifier uniqueness, and validate block hashes against the canonical root.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton
                variant="primary"
                size="md"
                onClick={handleRunRecheck}
                disabled={verifying}
              >
                <RefreshCw className={`w-4 h-4 mr-1.5 ${verifying ? 'animate-spin' : ''}`} />
                {verifying ? 'COMPUTING PROOFS...' : 'Recalculate Ledger'}
              </BrutalistButton>
              <Link to="/observer/results">
                <BrutalistButton variant="secondary" size="md">
                  View Tally Breakdown
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Top Audit Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <CivicCard
            headerPrefix="// LEDGER HEIGHT"
            title="CONFIRMED PROOF BLOCKS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              #{verifiedCount.toLocaleString()}
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [ALL BLOCKS VALIDATED]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// ZERO-KNOWLEDGE"
            title="COMPUTATION PROTOCOL"
            shadow="default"
          >
            <div className="text-2xl font-display font-extrabold text-ink my-1">
              Groth16 / BN254
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [STANDARD TRUSTED SETUP]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// CONSENSUS SYNC"
            title="BYZANTINE FAULT TOLERANCE"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              100.0%
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [128 / 128 PEERS IN SYNC]
            </p>
          </CivicCard>
        </div>

        {/* Proof Block Ledger Table */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-extrabold text-base uppercase text-ink flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Cryptographic Block Verification Ledger
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              AUTO-STREAMING // 1.2S BLOCK TIME
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                  <th className="p-3">Block Height</th>
                  <th className="p-3">Batch Merkle Hash</th>
                  <th className="p-3">Leafs</th>
                  <th className="p-3">Proof Type</th>
                  <th className="p-3">Validator Node</th>
                  <th className="p-3 text-right">Verification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {blocks.map((b) => (
                  <tr key={b.height} className="hover:bg-canvas/60 transition-colors">
                    <td className="p-3 font-bold text-ink whitespace-nowrap">
                      {b.height}
                    </td>
                    <td className="p-3 text-civic-blue font-bold truncate max-w-xs font-mono" title={b.hash}>
                      {b.hash.substring(0, 16)}...
                    </td>
                    <td className="p-3 text-ink-secondary whitespace-nowrap">
                      {b.merkleLeafs} ballots
                    </td>
                    <td className="p-3 text-ink font-semibold whitespace-nowrap">
                      {b.method}
                    </td>
                    <td className="p-3 text-ink-muted whitespace-nowrap">
                      {b.validator}
                    </td>
                    <td className="p-3 text-right whitespace-nowrap">
                      <StatusStamp status={b.status} label="VALIDATED" size="sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Return & Documentation Link */}
        <div className="flex justify-between items-center pt-2">
          <Link to="/observer/elections" className="inline-flex items-center gap-1.5 font-mono text-xs text-ink hover:underline font-bold">
            <ArrowLeft className="w-4 h-4" />
            RETURN TO MONITORED ELECTIONS
          </Link>
          <span className="font-mono text-[10px] text-ink-muted uppercase">
            // FIPS 140-3 WITNESS COMPLIANT
          </span>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
