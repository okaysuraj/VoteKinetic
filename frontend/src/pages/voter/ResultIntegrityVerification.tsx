import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Activity, ShieldCheck, Terminal, Cpu, ArrowLeft, CheckCircle2 } from 'lucide-react';

export const ResultIntegrityVerification: React.FC = () => {
  const navigate = useNavigate();
  const [logs, setLogs] = useState<string[]>([
    "[14:02:21] SECURE_HANDSHAKE: Validator-Node #5929 established.",
    "[14:02:22] LEDGER_SYNCH: Pulling block height 82,903...",
    "[14:02:24] AUTH_SUCCESS: Signature 0x88...B verified.",
    "[14:02:25] CONSENSUS: 16/16 witness nodes reached agreement.",
    "[14:02:28] HASH_STREAM: Chunk verification started (D02).",
    "[14:02:32] PKI_VALIDATION: Certificate chain intact."
  ]);

  useEffect(() => {
    const newEvents = [
      "LEDGER_CONFIRM: Merkle proof matched root 0x74a...90e.",
      "ZKP_VERIFY: Proof verified in 14.2ms via Groth16.",
      "NODE_PING: Consensus quorum 100% stable across 5,204 peers.",
      "SHUFFLE_AUDIT: Verifiable mixnet permutation certified by Observer #03."
    ];

    const interval = setInterval(() => {
      const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
      const randomEvent = newEvents[Math.floor(Math.random() * newEvents.length)];
      setLogs(prev => [...prev.slice(-6), `[${time}] ${randomEvent}`]);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-5xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        {/* Header Title Banner */}
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp status="live" label="LIVE CONSENSUS TELEMETRY" size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">DOCKET #VK-2026-X9</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            INTEGRITY VERIFICATION
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            Real-time cryptographic audit stream broadcasting zero-knowledge proof evaluations across sovereign peer nodes.
          </p>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <CivicCard
            headerPrefix="// NODE CLUSTER"
            title="ACTIVE WITNESSES"
            shadow="sm"
          >
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-mono font-extrabold text-3xl text-ink">128 / 128</span>
              <span className="font-mono text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 border border-emerald-800">
                100% ONLINE
              </span>
            </div>
          </CivicCard>

          <CivicCard
            headerPrefix="// LEDGER STATE"
            title="QUORUM CONSENSUS"
            shadow="sm"
          >
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-mono font-extrabold text-3xl text-emerald-700">100.0%</span>
              <span className="font-mono text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 border border-emerald-800">
                AGREEMENT
              </span>
            </div>
          </CivicCard>

          <CivicCard
            headerPrefix="// CRYPTOGRAPHY"
            title="PROOF SYSTEM"
            shadow="sm"
          >
            <div className="flex items-baseline justify-between mt-1">
              <span className="font-mono font-extrabold text-2xl text-ink">Groth16 ZKP</span>
              <span className="font-mono text-[10px] font-bold text-civic-blue bg-blue-50 px-2 py-0.5 border border-blue-200">
                BLS12-381
              </span>
            </div>
          </CivicCard>
        </div>

        {/* Real-time Telemetry Terminal */}
        <CivicCard
          headerPrefix="// IMMUTABLE EVENT BUS"
          title="DISTRIBUTED NODE TELEMETRY"
          shadow="lg"
          className="w-full"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b-2 border-ink pb-2">
              <div className="flex items-center gap-2 font-mono text-xs">
                <Terminal size={16} className="text-ink" />
                <span className="font-bold text-ink uppercase">PEER STREAM FEED</span>
              </div>
              <div className="flex items-center gap-1.5 font-mono text-[11px] text-emerald-700 font-bold">
                <span className="w-2 h-2 rounded-none bg-emerald-600 animate-ping"></span>
                <span>SYNCHRONIZED (0.04s)</span>
              </div>
            </div>

            {/* Terminal Window */}
            <div className="p-4 bg-ink text-emerald-400 border-2 border-ink font-mono text-xs space-y-2 min-h-[160px]">
              {logs.map((log, idx) => (
                <div key={idx} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-zinc-500 shrink-0">›</span>
                  <span className="break-all">{log}</span>
                </div>
              ))}
            </div>

            <div className="p-3 bg-canvas border border-wire-subtle font-mono text-xs text-ink-secondary flex items-center justify-between">
              <span>ROOT COMMITMENT: 0x74a98...90e4f</span>
              <span>PEER HANDSHAKE: MUTUAL TLS 1.3</span>
            </div>
          </div>
        </CivicCard>

        <div className="pt-2">
          <BrutalistButton
            variant="outline"
            size="md"
            fullWidth
            onClick={() => navigate('/dashboard')}
            icon={<ArrowLeft size={16} />}
          >
            RETURN TO DASHBOARD
          </BrutalistButton>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
