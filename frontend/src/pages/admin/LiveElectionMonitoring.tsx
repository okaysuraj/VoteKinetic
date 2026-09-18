import React, { useState } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Activity, Play, Pause, BarChart3, ShieldCheck, CheckCircle2, Cpu } from 'lucide-react';

export const LiveElectionMonitoring: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isPaused, setIsPaused] = useState(false);

  const logs = [
    { time: '14:42:01 UTC', event: 'Block #48,291 Sealed', hash: '0x8a2f...390e', status: 'verified' as const, latency: '42ms' },
    { time: '14:41:55 UTC', event: 'Batch 8,290 Verified', hash: '0x1c4d...88b1', status: 'verified' as const, latency: '38ms' },
    { time: '14:41:40 UTC', event: 'Groth16 ZKP Proof Validated', hash: '0x992b...fa32', status: 'verified' as const, latency: '19ms' },
    { time: '14:41:22 UTC', event: 'Blinded Token Voucher Emitted', hash: '0x33e8...11a9', status: 'active' as const, latency: '12ms' },
    { time: '14:41:05 UTC', event: 'Validator Node #12 Sync Quorum', hash: '0x44fa...77c2', status: 'verified' as const, latency: '28ms' }
  ];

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
            <Link
              to={`/admin/elections/${id || '1'}/turnout`}
              className="font-mono text-xs font-bold text-ink hover:underline flex items-center gap-1"
            >
              <BarChart3 size={13} />
              <span>[TURNOUT]</span>
            </Link>
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="font-mono text-xs font-bold border-2 border-ink bg-paper px-2.5 py-1 hover:bg-ink hover:text-paper transition-colors flex items-center gap-1"
            >
              {isPaused ? <Play size={12} /> : <Pause size={12} />}
              <span>{isPaused ? 'RESUME STREAM' : 'PAUSE'}</span>
            </button>
          </div>
        </div>

        {/* Master Live Telemetry Header */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-wire-hairline pb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp status={isPaused ? 'draft' : 'live'} label={isPaused ? 'STREAM PAUSED' : 'CONSENSUS RUNNING'} size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // REAL-TIME NODE GOSSIP MONITOR
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                LIVE CONSENSUS MONITORING
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Real-time cryptographic audit trail of peer validator blocks, zero-knowledge proofs, and token vouchers.
              </p>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              <div className="bg-canvas border-2 border-ink p-3 text-right">
                <span className="text-ink-muted block text-[10px]">CONSENSUS STATUS</span>
                <span className="font-bold text-green-700">100% BYZANTINE QUORUM</span>
              </div>
            </div>
          </div>

          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="border-2 border-ink p-4 bg-canvas space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase text-ink-muted block">
                Total Ballots Ingested
              </span>
              <span className="font-display font-black text-2xl md:text-3xl text-ink">
                428,910
              </span>
              <span className="font-mono text-[10px] text-green-700 block font-bold">
                +1,240 BALLOTS / MIN
              </span>
            </div>

            <div className="border-2 border-ink p-4 bg-canvas space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase text-ink-muted block">
                Validator Network Peers
              </span>
              <span className="font-display font-black text-2xl md:text-3xl text-ink">
                128 / 128
              </span>
              <span className="font-mono text-[10px] text-ink-secondary block font-bold">
                0 OFFLINE OR DESYNCED
              </span>
            </div>

            <div className="border-2 border-ink p-4 bg-canvas space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase text-ink-muted block">
                Average Block Latency
              </span>
              <span className="font-display font-black text-2xl md:text-3xl text-ink">
                28.4 ms
              </span>
              <span className="font-mono text-[10px] text-green-700 block font-bold">
                SUB-SECOND FINALITY
              </span>
            </div>
          </div>
        </section>

        {/* Real-time Ledger Stream Card */}
        <CivicCard
          headerPrefix="// IMMUTABLE CONSENSUS LOG"
          title="VALIDATOR EVENT STREAM"
          shadow="lg"
        >
          <div className="space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse font-mono text-xs">
                <thead>
                  <tr className="border-b-2 border-ink bg-canvas text-left">
                    <th className="p-3 font-bold uppercase">Timestamp (UTC)</th>
                    <th className="p-3 font-bold uppercase">Consensus Event</th>
                    <th className="p-3 font-bold uppercase">Cryptographic Hash</th>
                    <th className="p-3 font-bold uppercase text-right">Enclave Latency</th>
                    <th className="p-3 font-bold uppercase text-center">Audit Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y border-b-2 border-ink">
                  {logs.map((log, idx) => (
                    <tr key={idx} className="hover:bg-bone transition-colors">
                      <td className="p-3 text-ink-secondary">{log.time}</td>
                      <td className="p-3 font-bold text-ink flex items-center gap-2">
                        <Cpu size={14} className="text-ink" />
                        <span>{log.event}</span>
                      </td>
                      <td className="p-3 text-ink font-bold">{log.hash}</td>
                      <td className="p-3 text-right text-ink-secondary">{log.latency}</td>
                      <td className="p-3 text-center">
                        <StatusStamp status={log.status} label="RATIFIED" size="sm" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="font-mono text-xs text-ink-secondary">
                Audited with SHA-256 state tree Merkle proofs.
              </span>
              <Link to={`/admin/elections/${id || '1'}/results`}>
                <BrutalistButton variant="primary" icon={<BarChart3 size={14} />}>
                  VIEW TABULATION RESULTS
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
