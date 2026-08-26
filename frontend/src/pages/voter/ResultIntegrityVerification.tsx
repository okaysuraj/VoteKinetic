import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ResultIntegrityVerification = () => {
  const navigate = useNavigate();
  const [logs, setLogs] = useState<string[]>([
    "[14:02:21] SECURE_HANDSHAKE: Node-ID #5929 established.",
    "[14:02:22] LEDGER_SYNCH: Pulling block height 82,903...",
    "[14:02:24] AUTH_SUCCESS: Signature 0x88...B verified.",
    "[14:02:25] CONSENSUS: 7/8 nodes reached agreement.",
    "[14:02:28] HASH_STREAM: Chunk verification started (D02).",
    "[14:02:32] PKI_VALIDATION: Certificate chain intact."
  ]);

  useEffect(() => {
    const newEvents = [
      "LEDGER_CONFIRM: Merkle proof matched root 0x74a...90e.",
      "ZKP_VERIFY: Proof verified in 14.2ms via Groth16.",
      "NODE_PING: Consensus quorum 100% stable across 5,204 peers."
    ];

    const interval = setInterval(() => {
      const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
      const randomEvent = newEvents[Math.floor(Math.random() * newEvents.length)];
      setLogs(prev => [...prev.slice(-6), `[${time}] ${randomEvent}`]);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-headline-md font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/dashboard')}>
            VOTEKINETIC
          </div>
          <nav className="flex gap-8 items-center text-sm font-medium">
            <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/dashboard">Dashboard</Link>
            <Link className="text-secondary border-b-2 border-secondary pb-1 font-semibold" to="/voter/integrity">Results</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/voter/trace">Audit</Link>
          </nav>
          <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-primary">account_circle</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[1200px] w-full mx-auto px-4 md:px-8 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        {/* Top Header Row */}
        <div>
          <div className="flex items-center gap-2 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider mb-1">
            <span>AUDIT CONSOLE</span>
            <span>›</span>
            <span className="text-secondary">INTEGRITY VERIFICATION</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary">Consensus Audit Framework</h1>
          <p className="text-xs text-on-surface-variant mt-0.5">
            Real-time distributed ledger validation for Ballot ID: #VK-2024-X9
          </p>
        </div>

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-on-surface-variant">Validated Nodes</p>
              <p className="text-2xl font-bold text-primary mt-1">128 / 128</p>
            </div>
            <span className="material-symbols-outlined text-secondary text-[32px]">hub</span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-on-surface-variant">Quorum Consensus</p>
              <p className="text-2xl font-bold text-[#166534] mt-1">100.0%</p>
            </div>
            <span className="material-symbols-outlined text-[#166534] text-[32px]">verified</span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-xs text-on-surface-variant">Proof System</p>
              <p className="text-2xl font-bold text-primary mt-1">Groth16 ZKP</p>
            </div>
            <span className="material-symbols-outlined text-primary text-[32px]">security</span>
          </div>
        </div>

        {/* Real-time Telemetry Terminal */}
        <div className="bg-primary text-white rounded-xl p-4 md:p-6 shadow-sm font-mono text-xs space-y-2">
          <div className="flex items-center justify-between border-b border-white/20 pb-2 mb-3">
            <span className="text-[11px] font-bold text-[#93c5fd] uppercase tracking-wider">LIVE NODE EVENT STREAM</span>
            <div className="flex items-center gap-1.5 text-[10px] text-green-400">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              <span>SYNCHRONIZED</span>
            </div>
          </div>

          <div className="space-y-1 text-white/90">
            {logs.map((log, idx) => (
              <p key={idx} className="leading-relaxed truncate">{log}</p>
            ))}
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
