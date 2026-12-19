import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowRight, ArrowLeft, Key, Fingerprint, Plus, Trash2, X, Users } from 'lucide-react';

const DRAFT_KEY = 'vk_election_draft';

function readDraft(): Record<string, any> {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

export const CreateElectionEligibilityRules: React.FC = () => {
  const navigate = useNavigate();
  const initialDraft = readDraft();
  const [mfaRequired, setMfaRequired] = useState(initialDraft.mfaRequired ?? true);
  const [biometricRequired, setBiometricRequired] = useState(initialDraft.biometricRequired ?? false);
  const [quorumThreshold, setQuorumThreshold] = useState(String(initialDraft.quorumThreshold ?? '50'));
  const [registrationMode, setRegistrationMode] = useState<'whitelist' | 'domain' | 'open'>(
    initialDraft.registrationMode || 'whitelist'
  );
  const [domains, setDomains] = useState<string[]>(Array.isArray(initialDraft.domains) ? initialDraft.domains : []);
  const [newDomain, setNewDomain] = useState('');

  const handleAddDomain = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newDomain.trim();
    if (!trimmed) return;
    const formatted = trimmed.startsWith('@') ? trimmed : `@${trimmed}`;
    if (!domains.includes(formatted)) {
      setDomains([...domains, formatted]);
    }
    setNewDomain('');
  };

  const handleRemoveDomain = (d: string) => {
    setDomains(domains.filter((item) => item !== d));
  };

  const handleNext = () => {
    const currentDraft = readDraft();
    sessionStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({
        ...currentDraft,
        mfaRequired,
        biometricRequired,
        quorumThreshold: Number(quorumThreshold) || 50,
        registrationMode,
        domains,
      })
    );
    navigate('/admin/create-election/step-5');
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-ink text-paper px-2.5 py-1 font-bold">
              STEP 04 / 06
            </span>
            <span className="font-bold text-ink uppercase">
              ELECTORATE ELIGIBILITY MATRIX
            </span>
          </div>
          <Link to="/admin/dashboard" className="font-mono text-xs text-ink-muted hover:text-ink flex items-center gap-1">
            <X size={14} />
            <span>Cancel</span>
          </Link>
        </div>

        <CivicCard
          headerPrefix="// CITIZEN PARTICIPATION CRITERIA"
          title="ELECTORATE QUALIFICATION RULES"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4">
              <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                Access & Verification Gateways
              </h2>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Establish the participation criteria recorded with this election draft.
              </p>
            </div>

            <div className="space-y-2">
              <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1.5">
                <Users size={14} />
                Voter Roll Inscription Policy
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'whitelist', title: 'Closed White-List', desc: 'Pre-registered citizen IDs only. Strict precinct roll.' },
                  { id: 'domain', title: 'Domain Match', desc: 'Institutional email domain attestation required.' },
                  { id: 'open', title: 'Open Quorum', desc: 'Any verified sovereign identity in the jurisdiction.' },
                ].map((mode) => (
                  <div
                    key={mode.id}
                    onClick={() => setRegistrationMode(mode.id as 'whitelist' | 'domain' | 'open')}
                    className={`border-2 border-ink p-3.5 cursor-pointer transition-all ${
                      registrationMode === mode.id
                        ? 'bg-ink text-paper shadow-brutal-sm'
                        : 'bg-paper text-ink hover:bg-bone'
                    }`}
                  >
                    <span className="font-mono text-xs font-bold uppercase block mb-1">
                      {mode.title}
                    </span>
                    <p className={`font-sans text-[11px] leading-snug ${
                      registrationMode === mode.id ? 'text-paper-muted' : 'text-ink-secondary'
                    }`}>
                      {mode.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-2 border-ink p-5 bg-paper space-y-4">
              <div className="flex items-center justify-between border-b border-ink/20 pb-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  Institutional Email Suffix Restriction
                </span>
                <span className="font-mono text-[10px] bg-canvas border border-ink px-2 py-0.5">
                  {domains.length} DOMAINS AUTHORIZED
                </span>
              </div>

              <form onSubmit={handleAddDomain} className="flex gap-2">
                <input
                  type="text"
                  placeholder="@institution.gov"
                  value={newDomain}
                  onChange={(e) => setNewDomain(e.target.value)}
                  className="flex-grow bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                />
                <BrutalistButton type="submit" variant="primary" icon={<Plus size={14} />}>
                  ADD DOMAIN
                </BrutalistButton>
              </form>

              {domains.length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-1">
                  {domains.map((domain) => (
                    <span
                      key={domain}
                      className="inline-flex items-center gap-2 px-3 py-1.5 border-2 border-ink bg-canvas font-mono text-xs font-bold text-ink"
                    >
                      <span>{domain}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveDomain(domain)}
                        className="hover:text-red-600 transition-colors"
                        title="Remove Domain"
                      >
                        <Trash2 size={13} />
                      </button>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="font-mono text-[11px] text-ink-muted">No domain restrictions configured.</p>
              )}
            </div>

            <div className="border-2 border-ink p-5 bg-paper space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-mono text-xs font-bold uppercase text-ink block">
                    Statutory Quorum Threshold
                  </span>
                  <p className="font-sans text-xs text-ink-secondary mt-0.5">
                    Minimum electorate turnout percentage required for ratification.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-sm font-bold border-2 border-ink px-3 py-1 bg-canvas">
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={quorumThreshold}
                    onChange={(e) => setQuorumThreshold(e.target.value)}
                    className="w-12 bg-transparent text-right font-mono font-bold focus:outline-none"
                  />
                  <span>%</span>
                </div>
              </div>
            </div>

            <div className="border-2 border-ink p-5 bg-paper space-y-4">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink block border-b border-ink/20 pb-2">
                Authentication Enclave Requirements
              </span>

              <div
                onClick={() => setMfaRequired(!mfaRequired)}
                className={`border-2 border-ink p-3.5 flex items-start gap-3 cursor-pointer transition-colors ${
                  mfaRequired ? 'bg-canvas' : 'bg-paper'
                }`}
              >
                <div className={`w-5 h-5 border-2 border-ink flex items-center justify-center mt-0.5 ${
                  mfaRequired ? 'bg-ink text-paper' : 'bg-paper'
                }`}>
                  {mfaRequired && <span className="text-xs font-bold">✓</span>}
                </div>
                <div className="flex-grow">
                  <p className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5">
                    <Key size={14} />
                    Mandatory Dual-Factor Authentication
                  </p>
                  <p className="font-sans text-xs text-ink-secondary mt-0.5">
                    Require secondary verification before issuing one-time voting tokens.
                  </p>
                </div>
                {mfaRequired && <StatusStamp status="active" label="REQUIRED" />}
              </div>

              <div
                onClick={() => setBiometricRequired(!biometricRequired)}
                className={`border-2 border-ink p-3.5 flex items-start gap-3 cursor-pointer transition-colors ${
                  biometricRequired ? 'bg-canvas' : 'bg-paper'
                }`}
              >
                <div className={`w-5 h-5 border-2 border-ink flex items-center justify-center mt-0.5 ${
                  biometricRequired ? 'bg-ink text-paper' : 'bg-paper'
                }`}>
                  {biometricRequired && <span className="text-xs font-bold">✓</span>}
                </div>
                <div className="flex-grow">
                  <p className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5">
                    <Fingerprint size={14} />
                    Hardware Biometric Verification
                  </p>
                  <p className="font-sans text-xs text-ink-secondary mt-0.5">
                    Require WebAuthn / hardware enclave verification where available.
                  </p>
                </div>
                {biometricRequired ? (
                  <StatusStamp status="active" label="ENFORCED" />
                ) : (
                  <StatusStamp status="draft" label="OPTIONAL" />
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/create-election/step-3')}
                icon={<ArrowLeft size={16} />}
              >
                BACK: SCHEDULE
              </BrutalistButton>
              <BrutalistButton
                type="button"
                variant="primary"
                onClick={handleNext}
                icon={<ArrowRight size={16} />}
              >
                PROCEED: CRYPTOGRAPHIC ENCLAVE
              </BrutalistButton>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
