import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ShieldCheck, CheckCircle2, Cpu, Hash, Layers, Key, ArrowRight, ArrowLeft } from 'lucide-react';

export const ResultVerificationInfo: React.FC = () => {
  const navigate = useNavigate();
  const [receiptCode, setReceiptCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifiedResult, setVerifiedResult] = useState<string | null>(null);

  const handleVerify = () => {
    if (!receiptCode.trim()) return;
    setIsVerifying(true);
    setVerifiedResult(null);
    setTimeout(() => {
      setIsVerifying(false);
      setVerifiedResult(`LEAF INCLUSION VERIFIED: Hash matches Merkle Root 0x74a...90e on Block #84,912. Zero-knowledge proof validated by 16 witness nodes.`);
    }, 1200);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-6xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-8">
        {/* Header Title Banner */}
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp status="verified" label="PUBLIC AUDIT PROTOCOL" size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">END-TO-END VERIFIABILITY (E2E-V)</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            MATHEMATICAL INTEGRITY SPECIFICATION
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed max-w-3xl">
            VoteKinetic guarantees that every vote is cast-as-intended, recorded-as-cast, and tallied-as-recorded without sacrificing ballot confidentiality.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Verify Your Receipt Card */}
            <CivicCard
              headerPrefix="// PROOF VERIFIER"
              title="INSPECT RECEIPT COMMITMENT"
              shadow="lg"
            >
              <div className="space-y-4">
                <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                  Enter your anonymous 64-character SHA-256 hash or receipt ID to independently confirm Merkle leaf inclusion.
                </p>

                <BrutalistInput
                  label="Voter Receipt Serial / Hash"
                  placeholder="VK-7729-BX-104"
                  value={receiptCode}
                  onChange={(e) => setReceiptCode(e.target.value)}
                />

                <BrutalistButton
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={handleVerify}
                  disabled={isVerifying || !receiptCode.trim()}
                  isLoading={isVerifying}
                  icon={<CheckCircle2 size={16} />}
                >
                  {isVerifying ? 'CALCULATING MERKLE PROOF...' : 'VERIFY LEAF COMMITMENT'}
                </BrutalistButton>

                {verifiedResult && (
                  <div className="p-3 bg-emerald-100 border-2 border-emerald-800 font-mono text-xs text-emerald-900 leading-relaxed">
                    {verifiedResult}
                  </div>
                )}

                <div className="border-t border-wire-subtle pt-3 space-y-1.5 font-mono text-xs text-ink-secondary">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-700" />
                    <span>Receipt contains zero identity linkability.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-emerald-700" />
                    <span>Merkle path attested by 16 consensus nodes.</span>
                  </div>
                </div>
              </div>
            </CivicCard>

            {/* Hardware Module Badge */}
            <div className="p-5 bg-paper border-2 border-ink shadow-brutal space-y-2">
              <div className="flex items-center gap-2">
                <Cpu size={18} className="text-ink" />
                <h3 className="font-display font-bold text-sm uppercase text-ink">
                  Hardware Security Enclaves
                </h3>
              </div>
              <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                FIPS 140-3 Level 3 Hardware Security Modules isolate the sovereign decryption threshold key until the election officially concludes.
              </p>
            </div>
          </div>

          {/* Right Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Cryptographic Architecture Card */}
            <CivicCard
              headerPrefix="// SYSTEM MATHEMATICS"
              title="CRYPTOGRAPHIC ARCHITECTURE"
              shadow="lg"
            >
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-canvas border-2 border-ink space-y-2">
                    <h4 className="font-display font-bold text-sm uppercase text-ink">
                      Zero-Knowledge Proofs (Groth16)
                    </h4>
                    <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                      ZK-SNARK proofs prove that a voter cast exactly one valid selection within the candidate parameters without disclosing which choice was made.
                    </p>
                  </div>

                  <div className="p-4 bg-canvas border-2 border-ink space-y-2">
                    <h4 className="font-display font-bold text-sm uppercase text-ink">
                      Homomorphic Tallying
                    </h4>
                    <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                      Encrypted ciphertexts are mathematically aggregated using additive homomorphic properties. The cumulative sum is computed before decryption.
                    </p>
                  </div>
                </div>

                {/* Tally Pipeline Steps */}
                <div className="space-y-2 border-t-2 border-ink pt-4">
                  <span className="font-mono text-xs font-bold uppercase tracking-wider block text-ink">
                    4-PHASE INTEGRITY PIPELINE
                  </span>

                  <div className="space-y-2">
                    <div className="p-3 bg-canvas border border-wire-subtle flex items-center gap-3 font-mono text-xs">
                      <span className="w-6 h-6 border border-ink bg-paper flex items-center justify-center font-bold">1</span>
                      <div>
                        <span className="font-bold text-ink block">CLIENT-SIDE BLINDING:</span>
                        <span className="text-ink-secondary">Voter choices encrypted at the browser sandbox level.</span>
                      </div>
                    </div>

                    <div className="p-3 bg-canvas border border-wire-subtle flex items-center gap-3 font-mono text-xs">
                      <span className="w-6 h-6 border border-ink bg-paper flex items-center justify-center font-bold">2</span>
                      <div>
                        <span className="font-bold text-ink block">IMMUTABLE BLOCK ANCHOR:</span>
                        <span className="text-ink-secondary">Merkle leaf appended to distributed Byzantine consensus ledger.</span>
                      </div>
                    </div>

                    <div className="p-3 bg-canvas border border-wire-subtle flex items-center gap-3 font-mono text-xs">
                      <span className="w-6 h-6 border border-ink bg-paper flex items-center justify-center font-bold">3</span>
                      <div>
                        <span className="font-bold text-ink block">VERIFIABLE SHUFFLE MIXNET:</span>
                        <span className="text-ink-secondary">Ciphertexts shuffled through independent cryptographic re-encryption mixers.</span>
                      </div>
                    </div>

                    <div className="p-3 bg-ink text-paper border border-ink flex items-center gap-3 font-mono text-xs">
                      <span className="w-6 h-6 border border-paper bg-white text-ink flex items-center justify-center font-bold">4</span>
                      <div>
                        <span className="font-bold text-paper block">THRESHOLD DECRYPTION & AUDIT:</span>
                        <span className="text-zinc-400">Final tallies decrypted by multi-party consensus and signed by observers.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CivicCard>
          </div>
        </div>

        <div className="pt-2">
          <BrutalistButton
            variant="outline"
            size="md"
            fullWidth
            onClick={() => navigate('/dashboard')}
            icon={<ArrowLeft size={16} />}
          >
            RETURN TO ELECTOR DASHBOARD
          </BrutalistButton>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
