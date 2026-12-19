import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowRight, ArrowLeft, Cpu, KeyRound, Lock, EyeOff, X } from 'lucide-react';

const DRAFT_KEY = 'vk_election_draft';

function readDraft(): Record<string, any> {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

export const CreateElectionSecuritySettings: React.FC = () => {
  const navigate = useNavigate();
  const initialDraft = readDraft();
  const [cipherSuite, setCipherSuite] = useState(initialDraft.cipherSuite || 'rsa');
  const [zkpEnabled, setZkpEnabled] = useState(initialDraft.zkpEnabled ?? true);
  const [thresholdSharing, setThresholdSharing] = useState(initialDraft.thresholdSharing ?? true);
  const [ephemeralBlinding, setEphemeralBlinding] = useState(initialDraft.ephemeralBlinding ?? true);

  const cipherSuites = [
    {
      id: 'rsa',
      name: 'RSA-2048 / SHA-256 Commitment',
      tag: 'BACKEND DEFAULT',
      status: 'verified' as const,
      desc: 'Asymmetric election keypair encryption with SHA-256 ballot payload commitment hashes.',
    },
    {
      id: 'aes',
      name: 'RSA-4096 / AES-256-GCM Envelope',
      tag: 'HIGH SECURITY PROFILE',
      status: 'active' as const,
      desc: 'Extended key profile preference recorded in the election manifest draft.',
    },
    {
      id: 'ed25519',
      name: 'Ed25519 / ChaCha20-Poly1305',
      tag: 'ARCHIVE PROFILE',
      status: 'draft' as const,
      desc: 'Alternative cryptographic profile metadata for institutional review.',
    },
  ];

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    const currentDraft = readDraft();
    sessionStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({
        ...currentDraft,
        cipherSuite,
        zkpEnabled,
        thresholdSharing,
        ephemeralBlinding,
      })
    );
    navigate('/admin/create-election/step-6');
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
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

        <CivicCard
          headerPrefix="// IMMUTABLE PROTOCOL PRIMITIVES"
          title="CRYPTOGRAPHIC ENCLAVE CONFIGURATION"
          shadow="lg"
        >
          <form onSubmit={handleNext} className="space-y-6">
            <div className="border-b border-wire-hairline pb-4">
              <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                Privacy & Security Preferences
              </h2>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Review and record the encryption and ballot privacy preferences for this election draft.
              </p>
            </div>

            <div className="space-y-3">
              <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1.5">
                <Cpu size={14} />
                Primary Envelope Encryption Profile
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
                    <div className="flex items-center justify-between mb-1.5 gap-2">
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

            <div className="border-2 border-ink p-5 bg-paper space-y-4">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink block border-b border-ink/20 pb-2">
                Ballot Privacy & Anonymity Safeguards
              </span>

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
                    Ballot Integrity Commitment Verification
                  </p>
                  <p className="font-sans text-xs text-ink-secondary mt-0.5">
                    Computes SHA-256 receipt commitments for each encrypted ballot submitted to the backend.
                  </p>
                </div>
                <StatusStamp status={zkpEnabled ? 'verified' : 'draft'} label={zkpEnabled ? 'ENABLED' : 'OFF'} />
              </div>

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
                    One-Time Anonymous Voting Tokens
                  </p>
                  <p className="font-sans text-xs text-ink-secondary mt-0.5">
                    Decouples voter identity from cast ballot payloads via single-use voting tokens.
                  </p>
                </div>
                <StatusStamp status={ephemeralBlinding ? 'active' : 'draft'} label={ephemeralBlinding ? 'ENABLED' : 'OFF'} />
              </div>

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
                    Server-Side Sealed Private Key Custody
                  </p>
                  <p className="font-sans text-xs text-ink-secondary mt-0.5">
                    Election private decryption key stays encrypted until the election closes for official tally.
                  </p>
                </div>
                <StatusStamp status={thresholdSharing ? 'verified' : 'draft'} label={thresholdSharing ? 'ENABLED' : 'OFF'} />
              </div>
            </div>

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
