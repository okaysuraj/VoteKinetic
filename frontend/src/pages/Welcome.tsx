import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../components/CivicHeader';
import { CivicFooter } from '../components/CivicFooter';
import { BrutalistButton } from '../components/ui/BrutalistButton';
import { CivicCard } from '../components/ui/CivicCard';
import { StatusStamp } from '../components/ui/StatusStamp';
import { 
  ShieldCheck, 
  ArrowRight, 
  Lock, 
  FileCheck2, 
  Cpu, 
  CheckSquare, 
  Square,
  QrCode,
  Activity,
  Layers
} from 'lucide-react';

export const Welcome: React.FC = () => {
  const navigate = useNavigate();
  const [demoChoice, setDemoChoice] = useState<'A' | 'B'>('A');

  // Interactive mock cryptographic hash derived from choice
  const demoHash = demoChoice === 'A' 
    ? '0x8f4b238a9e01c94471db8204ea2f10b77c385a49826315263a1df58b29c988a1'
    : '0x3c99a0f12d8810e74b210874c7e63b0198de74812bc85023947ca6190e2417fd';

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper">
      <CivicHeader />

      <main className="flex-grow flex flex-col items-center">
        {/* Hero Section */}
        <section className="w-full border-b-2 border-ink bg-paper py-12 md:py-20 px-4 md:px-8">
          <div className="max-w-6xl mx-auto flex flex-col items-start text-left">
            {/* Protocol Badge */}
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <StatusStamp status="live" label="BALLOTING NETWORK ONLINE" />
              <span className="font-mono text-xs text-ink-muted uppercase tracking-widest hidden sm:inline">
                // PROTOCOL REV 2026.4
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl tracking-tighter text-ink uppercase leading-[0.95] max-w-5xl mb-6">
              SECURE CIVIC BALLOTS.<br />
              <span className="text-civic-blue underline decoration-4 underline-offset-8">VERIFIED AT THE EDGE.</span>
            </h1>

            {/* Subtitle */}
            <p className="font-sans text-base sm:text-xl text-ink-secondary max-w-3xl leading-relaxed mb-8">
              VoteKinetic is an open, tamper-evident cryptographic voting protocol for institutions of high public trust. Ballots are sealed on voter hardware, cast without coercion, and verifiable on an immutable ledger.
            </p>

            {/* Primary Action Row */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <BrutalistButton 
                variant="civic" 
                size="lg" 
                iconRight={<ArrowRight size={18} />}
                onClick={() => navigate('/login')}
              >
                ACCESS VOTER TERMINAL
              </BrutalistButton>

              <BrutalistButton 
                variant="secondary" 
                size="lg"
                onClick={() => navigate('/register')}
              >
                REGISTER CREDENTIALS
              </BrutalistButton>

              <Link to="/voter/trace" className="font-mono text-xs uppercase tracking-wider text-ink-secondary hover:text-civic-blue underline underline-offset-4 py-2">
                VERIFY AN EXISTING BALLOT RECEIPT →
              </Link>
            </div>
          </div>
        </section>

        {/* Interactive Live Ballot Simulator */}
        <section className="w-full border-b-2 border-ink bg-canvas py-12 px-4 md:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="font-mono text-xs font-bold text-civic-blue uppercase tracking-widest block mb-1">
                  // DEMONSTRATION MODULE
                </span>
                <h2 className="font-display font-bold text-2xl md:text-3xl text-ink uppercase tracking-tight">
                  PHYSICAL BALLOT SIMULATION
                </h2>
              </div>
              <span className="font-mono text-xs text-ink-muted">
                CLIENT-SIDE ASYMMETRIC ENCRYPTION ENGINE
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* The Mock Ballot Card */}
              <div className="lg:col-span-7 bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="border-b-2 border-ink pb-4 mb-6 flex justify-between items-start">
                    <div>
                      <span className="font-mono text-[11px] text-ink-muted uppercase tracking-widest block mb-1">
                        OFFICIAL REFERENDUM BALLOT // FORM VK-DEMO
                      </span>
                      <h3 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                        MEASURE 01: CIVIC LEDGER AUDIT QUORUM
                      </h3>
                    </div>
                    <div className="w-10 h-10 border-2 border-ink bg-canvas flex items-center justify-center font-mono font-bold text-xs shrink-0">
                      01
                    </div>
                  </div>

                  <p className="font-sans text-sm text-ink-secondary mb-6 leading-relaxed">
                    Shall the institution mandate real-time zero-knowledge proof publication for all municipal budget ballots and council decisions?
                  </p>

                  <div className="space-y-3">
                    <div 
                      onClick={() => setDemoChoice('A')}
                      className={`p-4 border-2 transition-all cursor-pointer flex items-center justify-between ${
                        demoChoice === 'A'
                          ? 'border-ink bg-zinc-100 shadow-brutal-sm font-bold'
                          : 'border-wire-hairline hover:border-ink bg-paper'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-6 h-6 border-2 border-ink flex items-center justify-center ${demoChoice === 'A' ? 'bg-ink text-paper' : 'bg-paper'}`}>
                          {demoChoice === 'A' && <CheckSquare size={16} />}
                        </div>
                        <span className="font-display text-base uppercase">YES — ENACT MANDATORY PUBLIC LEDGER</span>
                      </div>
                      <span className="font-mono text-xs text-ink-muted">[VOTE-A]</span>
                    </div>

                    <div 
                      onClick={() => setDemoChoice('B')}
                      className={`p-4 border-2 transition-all cursor-pointer flex items-center justify-between ${
                        demoChoice === 'B'
                          ? 'border-ink bg-zinc-100 shadow-brutal-sm font-bold'
                          : 'border-wire-hairline hover:border-ink bg-paper'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-6 h-6 border-2 border-ink flex items-center justify-center ${demoChoice === 'B' ? 'bg-ink text-paper' : 'bg-paper'}`}>
                          {demoChoice === 'B' && <CheckSquare size={16} />}
                        </div>
                        <span className="font-display text-base uppercase">NO — RETAIN ANNUAL PAPER SUMMARY</span>
                      </div>
                      <span className="font-mono text-xs text-ink-muted">[VOTE-B]</span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t-2 border-ink flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-ink-muted">
                  <span>BALLOT SERIAL: #VK-8839-SIM</span>
                  <span>STATUS: ANONYMIZED ON DEVICE</span>
                </div>
              </div>

              {/* Cryptographic Ledger Telemetry */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="bg-ink text-paper border-2 border-ink shadow-brutal p-6 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
                      <span className="font-mono text-xs text-civic-green font-bold flex items-center gap-1.5">
                        <span className="w-2 h-2 bg-civic-green animate-pulse" />
                        CRYPTOGRAPHIC PROOF ENGINE
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400">SHA-256 SEAL</span>
                    </div>

                    <div className="space-y-4 font-mono">
                      <div>
                        <span className="text-[10px] uppercase text-zinc-400 block mb-1">
                          DERIVED BALLOT COMMITMENT HASH:
                        </span>
                        <div className="p-3 bg-zinc-900 border border-zinc-700 text-xs text-emerald-400 break-all leading-relaxed">
                          {demoHash}
                        </div>
                      </div>

                      <div>
                        <span className="text-[10px] uppercase text-zinc-400 block mb-1">
                          COERCION-RESISTANT BLINDING FACTOR:
                        </span>
                        <div className="p-2 bg-zinc-900 border border-zinc-800 text-[11px] text-zinc-300">
                          r = 0x77ae...29f4 (STORED EXCLUSIVELY ON CLIENT)
                        </div>
                      </div>

                      <div className="pt-2 text-xs text-zinc-300 leading-relaxed font-sans">
                        Clicking either choice instantly recalculates the cryptographic commitment without transmitting unencrypted data across the wire.
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
                    <span className="font-mono text-[11px] text-zinc-400">STATUS: PROVABLY UNTAMPERED</span>
                    <span className="font-mono text-xs text-civic-blue font-bold">[VERIFIED]</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3-Pillar Brutalist Bento Architecture */}
        <section className="w-full py-16 px-4 md:px-8 max-w-6xl mx-auto">
          <div className="mb-10 text-left">
            <span className="font-mono text-xs font-bold text-civic-blue uppercase tracking-widest block mb-2">
              // ARCHITECTURAL FOUNDATION
            </span>
            <h2 className="font-display font-extrabold text-3xl md:text-4xl text-ink uppercase tracking-tight">
              STATE-GRADE PROTOCOL ATTRIBUTES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <CivicCard 
              headerPrefix="// PILLAR 01" 
              title="ZERO-KNOWLEDGE PRIVACY"
              className="h-full"
            >
              <div className="mb-4 text-civic-blue">
                <Lock size={32} />
              </div>
              <h3 className="font-display font-bold text-lg uppercase text-ink mb-2">
                Unbreakable Ballot Secrecy
              </h3>
              <p className="font-sans text-sm text-ink-secondary leading-relaxed">
                Advanced cryptographic blinding guarantees that nobody — including system administrators, employers, or cloud providers — can correlate a voter to their ballot choices.
              </p>
            </CivicCard>

            <CivicCard 
              headerPrefix="// PILLAR 02" 
              title="END-TO-END AUDIT"
              className="h-full"
            >
              <div className="mb-4 text-civic-green">
                <ShieldCheck size={32} />
              </div>
              <h3 className="font-display font-bold text-lg uppercase text-ink mb-2">
                Universal Verifiability
              </h3>
              <p className="font-sans text-sm text-ink-secondary leading-relaxed">
                Every cast ballot issues an immutable cryptographic receipt. Independent observers, political parties, and voters can audit the full tally ledger using mathematical proofs.
              </p>
            </CivicCard>

            <CivicCard 
              headerPrefix="// PILLAR 03" 
              title="CIVIC HARDWARE READY"
              className="h-full"
            >
              <div className="mb-4 text-ink">
                <FileCheck2 size={32} />
              </div>
              <h3 className="font-display font-bold text-lg uppercase text-ink mb-2">
                Physical Receipt Vouchers
              </h3>
              <p className="font-sans text-sm text-ink-secondary leading-relaxed">
                Generates printable high-contrast physical vouchers featuring machine-readable QR verification seals, block serials, and tear-off validation slips for offline reconciliation.
              </p>
            </CivicCard>
          </div>
        </section>

        {/* Final CTA Banner */}
        <section className="w-full border-t-2 border-ink bg-paper py-14 px-4 md:px-8 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h2 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
              READY TO COMMENCE VOTING?
            </h2>
            <p className="font-sans text-base text-ink-secondary leading-relaxed">
              Log in with your accredited credentials or issued institution key to enter your active election polling station.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <BrutalistButton 
                variant="primary" 
                size="lg"
                onClick={() => navigate('/login')}
                iconRight={<ArrowRight size={18} />}
              >
                ENTER VOTING STATION
              </BrutalistButton>
              <BrutalistButton 
                variant="secondary" 
                size="lg"
                onClick={() => navigate('/register')}
              >
                START REGISTRATION
              </BrutalistButton>
            </div>
          </div>
        </section>
      </main>

      <CivicFooter />
    </div>
  );
};
