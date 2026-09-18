import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowRight, ArrowLeft, ShieldCheck, Cpu, KeyRound, Lock, EyeOff, X } from 'lucide-react';

export const CreateElectionSecuritySettings: React.FC = () => {
  const navigate = useNavigate();
  const [cipherSuite, setCipherSuite] = useState('kyber');
  const [zkpEnabled, setZkpEnabled] = useState(true);
  const [thresholdSharing, setThresholdSharing] = useState(true);
  const [ephemeralBlinding, setEphemeralBlinding] = useState(true);

  const cipherSuites = [
    {
      id: 'kyber',
      name: 'ML-KEM-1024 / MLDSA-87 (FIPS 203/204)',
      tag: 'POST-QUANTUM RESISTANT',
      status: 'verified' as const,
      desc: 'NIST Post-Quantum Cryptography standards protecting against future quantum ledger decryption.'
    },
    {
      id: 'rsa',
      name: 'RSA-4096 / AES-256-GCM',
      tag: 'FIPS 140-3 LEVEL 3',
      status: 'active' as const,
      desc: 'Institutional defense-grade asymmetric envelope encryption with authenticated Galois/Counter Mode.'
    },
    {
      id: 'ed25519',
      name: 'Ed25519 / ChaCha20-Poly1305',
      tag: 'HIGH THROUGHPUT LEDGER',
      status: 'draft' as const,
      desc: 'Optimized Edwards-curve digital signatures and stream cipher for rapid peer consensus validation.'
    }
  ];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/admin/create-election/step-6');
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-ink text-paper px-2.5 py-1 font-bold">
              STEP 05 / 06
            </span>
            <span className="font-bold text-ink uppercase">
              CRYPTOGRAPHIC ENCLAVE ARCHITECTURE
            </span>
          </div>
          <Link to="/admin/dashboard" className="font-mono text-xs text-ink-muted hover:text-ink flex items-center gap-1">
            <X size={14} />
            <span>Cancel</span>
          </Link>
        </div>

        {/* Security Card */}
        <CivicCard
          headerPrefix="// IMMUTABLE PROTOCOL PRIMITIVES"
          title="CRYPTOGRAPHIC ENCLAVE CONFIGURATION"
          shadow="lg"
        >
          <form onSubmit={handleNext} className="space-y-6">
            <div className="border-b border-wire-hairline pb-4">
              <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                Privacy & Consensus Primitives
              </h2>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Establish the cryptographic cipher suites, zero-knowledge proofs, and threshold custody parameters for this election.
              </p>
            </div>

            {/* Cipher Suite Selection */}
            <div className="space-y-3">
              <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1.5">
                <Cpu size={14} />
                Primary Envelope Encryption Architecture
              </label>

              <div className="space-y-2.5">
                {cipherSuites.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => setCipherSuite(c.id)}
                    className={`border-2 border-ink p-4 cursor-pointer transition-all ${
                      cipherSuite === c.id
                        ? 'bg-paper shadow-brutal-sm'
                        : 'bg-canvas hover:bg-bone'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded-full border-2 border-ink flex items-center justify-center ${
                          cipherSuite === c.id ? 'bg-ink' : 'bg-transparent'
                        }`}>
                          {cipherSuite === c.id && <div className="w-1.5 h-1.5 bg-paper rounded-full" />}
                        </div>
                        <span className="font-mono text-xs font-bold text-ink uppercase">
                          {c.name}
                        </span>
                      </div>
                      <StatusStamp status={c.status} label={c.tag} />
                    </div>
                    <p className="font-sans text-xs text-ink-secondary pl-6">
                      {c.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Privacy Protocols */}
            <div className="border-2 border-ink p-5 bg-paper space-y-4">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink block border-b border-ink/20 pb-2">
                Ballot Privacy & Anonymity Safeguards
              </span>

              {/* Zero-Knowledge Proofs */}
              <div
                onClick={() => setZkpEnabled(!zkpEnabled)}
                className={`border-2 border-ink p-3.5 flex items-start gap-3 cursor-pointer transition-colors ${
                  zkpEnabled ? 'bg-canvas' : 'bg-paper'
                }`}
              >
                <div className={`w-5 h-5 border-2 border-ink flex items-center justify-center mt-0.5 ${
                  zkpEnabled ? 'bg-ink text-paper' : 'bg-paper'
                }`}>
                  {zkpEnabled && <span className="text-xs font-bold">✓</span>}
                </div>
                <div className="flex-grow">
                  <p className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5">
                    <EyeOff size={14} />
                    Zero-Knowledge Succinct Non-Interactive Proofs (zk-SNARKs)
                  </p>
                  <p className="font-sans text-xs text-ink-secondary mt-0.5">
                    Proves each cast ballot complies with election constraints without revealing voter selection or serial linkage.
                  </p>
                </div>
                <StatusStamp status="verified" label="ZKP-GROTH16" />
              </div>

              {/* Ephemeral Blinded Tokens */}
              <div
                onClick={() => setEphemeralBlinding(!ephemeralBlinding)}
                className={`border-2 border-ink p-3.5 flex items-start gap-3 cursor-pointer transition-colors ${
                  ephemeralBlinding ? 'bg-canvas' : 'bg-paper'
                }`}
              >
                <div className={`w-5 h-5 border-2 border-ink flex items-center justify-center mt-0.5 ${
                  ephemeralBlinding ? 'bg-ink text-paper' : 'bg-paper'
                }`}>
                  {ephemeralBlinding && <span className="text-xs font-bold">✓</span>}
                </div>
                <div className="flex-grow">
                  <p className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5">
                    <Lock size={14} />
                    Chaumian Ephemeral Blinded Session Tokens
                  </p>
                  <p className="font-sans text-xs text-ink-secondary mt-0.5">
                    Separates citizen identity verification from the cast vote token to guarantee perfect mathematical unlinkability.
                  </p>
                </div>
                <StatusStamp status="active" label="BLINDED" />
              </div>

              {/* Multi-party Threshold Custody */}
              <div
                onClick={() => setThresholdSharing(!thresholdSharing)}
                className={`border-2 border-ink p-3.5 flex items-start gap-3 cursor-pointer transition-colors ${
                  thresholdSharing ? 'bg-canvas' : 'bg-paper'
                }`}
              >
                <div className={`w-5 h-5 border-2 border-ink flex items-center justify-center mt-0.5 ${
                  thresholdSharing ? 'bg-ink text-paper' : 'bg-paper'
                }`}>
                  {thresholdSharing && <span className="text-xs font-bold">✓</span>}
                </div>
                <div className="flex-grow">
                  <p className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5">
                    <KeyRound size={14} />
                    Multi-Party Threshold Key Ceremony (3-of-5 Quorum)
                  </p>
                  <p className="font-sans text-xs text-ink-secondary mt-0.5">
                    Private election decryption key is split among municipal trustees. No single entity can decrypt premature results.
                  </p>
                </div>
                <StatusStamp status="verified" label="TSS-SHAMIR" />
              </div>
            </div>

            {/* Stepper Navigation */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/create-election/step-4')}
                icon={<ArrowLeft size={16} />}
              >
                BACK: ELIGIBILITY
              </BrutalistButton>
              <BrutalistButton
                type="submit"
                variant="primary"
                icon={<ArrowRight size={16} />}
              >
                PROCEED: FINAL DOCKET REVIEW
              </BrutalistButton>
            </div>
          </form>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
