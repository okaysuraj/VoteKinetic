import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { 
  Eye, 
  ShieldCheck, 
  Key, 
  FileCheck2, 
  Activity, 
  CheckCircle2, 
  Cpu, 
  Layers,
  ArrowRight
} from 'lucide-react';

export const ObserverAuditView: React.FC = () => {
  const navigate = useNavigate();
  const [attestationSigned, setAttestationSigned] = useState(false);

  const handleSignAttestation = () => {
    setAttestationSigned(true);
    setTimeout(() => setAttestationSigned(false), 4000);
  };

  const blocks = [
    { height: '#14,892,105', hash: '0x8a92...b4f1', proofs: 420, witness: 'ACCREDITED WITNESS #01', status: 'VALIDATED' },
    { height: '#14,892,104', hash: '0x3c71...99e2', proofs: 512, witness: 'ACCREDITED WITNESS #04', status: 'VALIDATED' },
    { height: '#14,892,103', hash: '0xef10...44d3', proofs: 380, witness: 'ACCREDITED WITNESS #12', status: 'VALIDATED' },
  ];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/dashboard" className="hover:text-ink hover:underline">
            PLATFORM
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            INDEPENDENT OBSERVER TELEMETRY
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp status="live" label="OBSERVER WITNESS ONLINE" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // INDEPENDENT THIRD-PARTY MONITORING
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                CRYPTOGRAPHIC AUDIT TELEMETRY
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1 max-w-xl leading-relaxed">
                Independent real-time verification of ballot Merkle tree commitments, zero-knowledge batch proofs, and tally ledger consensus.
              </p>
            </div>

            <div className="flex gap-2">
              <Link to="/voter/trace">
                <BrutalistButton variant="secondary" size="md">
                  Single Ballot Trace
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Telemetry Metrics Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <CivicCard
            headerPrefix="// ACCURACY"
            title="MERKLE LEAF RECONCILIATION"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-2">
              1,492,021
            </div>
            <p className="font-mono text-xs text-emerald-700 font-bold mt-auto">
              [100.0% RECONCILED]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// CRYPTOGRAPHY"
            title="ZK-SNARK VERIFICATION"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-2">
              0 EXCEPTIONS
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [ED25519 VALIDATED]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// WITNESS QUORUM"
            title="INDEPENDENT NODES"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-2">
              18 / 18
            </div>
            <p className="font-mono text-xs text-civic-green font-bold mt-auto">
              [CONSENSUS CERTIFIED]
            </p>
          </CivicCard>
        </div>

        {/* Live Block Commitments Ledger Table */}
        <CivicCard
          headerPrefix="// IMMUTABLE BLOCKS"
          title="RECENT VERIFIED BALLOT BATCHES"
          shadow="lg"
        >
          <div className="space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                    <th className="p-3 pl-4">BLOCK HEIGHT</th>
                    <th className="p-3">ROOT COMMITMENT</th>
                    <th className="p-3">PROOF BATCH</th>
                    <th className="p-3">WITNESS ACCREDITATION</th>
                    <th className="p-3 pr-4 text-right">STATUS</th>
                  </tr>
                </thead>
                <tbody className="divide-y border-b border-wire-subtle">
                  {blocks.map((b) => (
                    <tr key={b.height} className="hover:bg-canvas/60 transition-colors">
                      <td className="p-3 pl-4 font-bold text-ink">
                        {b.height}
                      </td>
                      <td className="p-3 text-civic-blue font-bold">
                        {b.hash}
                      </td>
                      <td className="p-3 text-ink-secondary">
                        {b.proofs} BLINDED BALLOTS
                      </td>
                      <td className="p-3 text-ink-muted">
                        {b.witness}
                      </td>
                      <td className="p-3 pr-4 text-right">
                        <StatusStamp status="verified" label={b.status} size="sm" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Cosign Attestation Section */}
            <div className="pt-6 border-t-2 border-ink flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="font-display font-bold text-sm text-ink uppercase block">
                  Observer Attestation Ceremony
                </span>
                <p className="font-sans text-xs text-ink-secondary">
                  Publish an accredited independent signature to witness ledger block integrity.
                </p>
              </div>

              <BrutalistButton
                variant={attestationSigned ? "secondary" : "civic"}
                size="md"
                onClick={handleSignAttestation}
                iconRight={<ShieldCheck size={16} />}
                className="w-full sm:w-auto"
              >
                {attestationSigned ? "ATTESTATION BROADCASTED [OK]" : "SIGN WITNESS ATTESTATION"}
              </BrutalistButton>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="observer" />
    </div>
  );
};
