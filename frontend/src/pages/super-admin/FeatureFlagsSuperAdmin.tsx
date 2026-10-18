import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { systemApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';

import { StatusStamp } from '../../components/ui/StatusStamp';
import { Flag, ArrowLeft, Save } from 'lucide-react';

export const FeatureFlagsSuperAdmin: React.FC = () => {

  const { user } = useAuth();
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  const [flags, setFlags] = useState<Record<string, boolean>>({
    biometric: true,
    zkp: true,
    offlineQueue: true,
    quantumCipher: false,
    latinSquareShuffle: true,
    strictNullifierCheck: true
  });

  useEffect(() => {
    if (user) {
      systemApi.getFeatureFlags(user)
        .then(res => {
          if (res.flags && Object.keys(res.flags).length > 0) {
            setFlags(prev => ({ ...prev, ...res.flags }));
          }
        })
        .catch(err => console.error('Failed to fetch flags', err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  const toggleFlag = (key: string) => {
    setFlags(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = async () => {
    if (!user) return;
    try {
      await Promise.all(
        Object.entries(flags).map(([key, enabled]) =>
          systemApi.updateFeatureFlag(user, { key, enabled })
        )
      );
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      console.error('Failed to save flags', err);
    }
  };

  const flagConfigs = [
    {
      key: 'biometric' as const,
      title: 'Biometric Hardware Enclave (WebAuthn)',
      desc: 'Enforce FIPS 140-3 biometric passkey challenge on ballot submission across all tenants.',
      impact: 'CRITICAL SECURITY'
    },
    {
      key: 'zkp' as const,
      title: 'Zero-Knowledge Groth16 Batch Proofs',
      desc: 'Verify cryptographic zero-knowledge polynomial proofs before sealing blocks to ledger.',
      impact: 'CONSENSUS INTEGRITY'
    },
    {
      key: 'offlineQueue' as const,
      title: 'Decentralized Offline Vote Queue',
      desc: 'Allow voters in low-connectivity areas to cache encrypted ballots in client hardware storage.',
      impact: 'VOTER ACCESSIBILITY'
    },
    {
      key: 'quantumCipher' as const,
      title: 'NIST Post-Quantum Kyber-1024 Cipher',
      desc: 'Migrate active session keys from standard RSA-4096 to post-quantum lattice-based encryption.',
      impact: 'FUTURE DEFENSE'
    },
    {
      key: 'latinSquareShuffle' as const,
      title: 'Latin-Square Candidate Randomization',
      desc: 'Dynamically reorder ballot candidates per voter to eliminate alphabetical primacy bias.',
      impact: 'BALLOT FAIRNESS'
    },
    {
      key: 'strictNullifierCheck' as const,
      title: 'Strict Cryptographic Nullifier Verification',
      desc: 'Immediate discard of duplicate nullifiers without exposing voter serial numbers.',
      impact: 'DOUBLE-VOTE DETERRENCE'
    }
  ];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/super-admin" className="hover:text-ink hover:underline">
            PLATFORM
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            GLOBAL FEATURE FLAGS
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="live" label="REAL-TIME PROPAGATION" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // IMMEDIATE PROTOCOL SWITCHES
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                GLOBAL FEATURE FLAGS
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-xl leading-relaxed">
                Platform-level operational toggles affecting all connected institutional tenant nodes and voter portal deployments.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton
                variant="primary"
                size="md"
                onClick={handleSave}
              >
                <Save className="w-4 h-4 mr-1.5" />
                {saved ? 'POLICIES COMMITTED' : 'Commit Flags'}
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

        {/* Flags Control Matrix */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-6">
          <div className="flex items-center justify-between border-b-2 border-ink pb-3">
            <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
              <Flag className="w-4 h-4" />
              Active System Capabilities
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              6 ARCHITECTURAL SWITCHES
            </span>
          </div>

          <div className="space-y-4">
            {flagConfigs.map((flag) => {
              const active = flags[flag.key];
              return (
                <div
                  key={flag.key}
                  className="bg-canvas border-2 border-ink p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-display font-bold text-sm text-ink uppercase">
                        {flag.title}
                      </span>
                      <span className="px-2 py-0.5 font-mono text-[9px] font-bold bg-canvas border border-ink/40 text-ink-muted uppercase">
                        {flag.impact}
                      </span>
                    </div>
                    <p className="font-sans text-xs text-ink-secondary max-w-lg">
                      {flag.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
                    <span className="font-mono text-xs font-bold text-ink">
                      {active ? 'ACTIVE' : 'DISABLED'}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleFlag(flag.key)}
                      className={`w-12 h-6 border-2 border-ink relative transition-colors ${
                        active ? 'bg-ink' : 'bg-paper'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 border border-ink transition-transform ${
                          active ? 'bg-paper translate-x-6' : 'bg-ink translate-x-0.5'
                        }`}
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Commit Footer */}
          <div className="pt-4 border-t-2 border-ink flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-mono text-xs text-ink-secondary">
              // Modifying flags broadcasts signed state updates to all consensus validator nodes.
            </span>
            <BrutalistButton
              variant="primary"
              size="md"
              onClick={handleSave}
            >
              <Save className="w-4 h-4 mr-1.5" />
              {saved ? 'POLICIES COMMITTED' : 'Commit Flags'}
            </BrutalistButton>
          </div>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
