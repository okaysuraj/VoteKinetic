import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { organizationApi } from '../../api/organizations';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, CheckCircle2, ShieldAlert, Cpu, Calendar, Users, Stamp, X, FileText, AlertCircle } from 'lucide-react';

const DRAFT_KEY = 'vk_election_draft';

function readDraft(): Record<string, any> {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

export const CreateElectionPreview: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);
  const [error, setError] = useState('');
  const [manifestHash, setManifestHash] = useState('');

  const draft = useMemo(() => readDraft(), []);

  useEffect(() => {
    let active = true;
    const computeDigest = async () => {
      try {
        const canonical = JSON.stringify({
          title: draft.title || '',
          description: draft.description || '',
          type: draft.type || 'SINGLE_CHOICE',
          startDate: draft.startDate || '',
          endDate: draft.endDate || '',
          organizationId: draft.organizationId || '',
          registrationMode: draft.registrationMode || 'whitelist',
          quorumThreshold: draft.quorumThreshold ?? 50,
          cipherSuite: draft.cipherSuite || 'rsa',
        });
        if (window.crypto?.subtle) {
          const encoded = new TextEncoder().encode(canonical);
          const hashBuf = await window.crypto.subtle.digest('SHA-256', encoded);
          const hex = Array.from(new Uint8Array(hashBuf))
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('');
          if (active) setManifestHash(`0x${hex}`);
        } else if (active) {
          setManifestHash('Web Crypto API unavailable');
        }
      } catch {
        if (active) setManifestHash('Digest calculation unavailable');
      }
    };
    computeDigest();
    return () => {
      active = false;
    };
  }, [draft]);

  const validateDraft = (): string | null => {
    if (!draft.title || String(draft.title).trim().length < 3) {
      return 'Election title is missing or too short. Return to Step 1.';
    }
    if (!draft.startDate || !draft.endDate) {
      return 'Start and end schedule timestamps are required. Return to Step 3.';
    }
    const startMs = Date.parse(draft.startDate);
    const endMs = Date.parse(draft.endDate);
    if (Number.isNaN(startMs) || Number.isNaN(endMs)) {
      return 'Invalid schedule dates in draft. Return to Step 3.';
    }
    if (endMs <= startMs) {
      return 'End date must be strictly after start date. Return to Step 3.';
    }
    return null;
  };

  const handleLaunch = () => {
    const validationErr = validateDraft();
    if (validationErr) {
      setError(validationErr);
      return;
    }
    setError('');
    setShowConfirmModal(true);
  };

  const handleConfirmLaunch = async () => {
    const validationErr = validateDraft();
    if (validationErr) {
      setError(validationErr);
      setShowConfirmModal(false);
      return;
    }
    setIsDeploying(true);
    setError('');
    try {
      if (!user) throw new Error('Authentication required.');

      let orgId = draft.organizationId;
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
      if (!orgId || !uuidRegex.test(orgId)) {
        const orgRes = await organizationApi.list(user);
        if (orgRes.organizations && orgRes.organizations.length > 0) {
          orgId = orgRes.organizations[0].id;
        } else {
          throw new Error('No organization found. Create an organization first.');
        }
      }

      const validType =
        draft.type === 'MULTI_CHOICE' || draft.type === 'RANKED' || draft.type === 'SINGLE_CHOICE'
          ? draft.type
          : 'SINGLE_CHOICE';

      const payload = {
        title: String(draft.title).trim(),
        description: String(draft.description || '').trim(),
        type: validType,
        startDate: new Date(draft.startDate).toISOString(),
        endDate: new Date(draft.endDate).toISOString(),
        organizationId: orgId,
        candidates: Array.isArray(draft.candidates) ? draft.candidates : [],
      };

      const res = (await electionApi.create(user, payload)) as { election?: { id: string } };
      const createdId = res?.election?.id;
      sessionStorage.removeItem(DRAFT_KEY);
      setShowConfirmModal(false);
      if (createdId) {
        navigate(`/admin/elections/${createdId}/candidates`);
      } else {
        navigate('/admin/dashboard');
      }
    } catch (err: any) {
      setError(err?.error || err?.message || 'Failed to deploy election.');
      setShowConfirmModal(false);
    } finally {
      setIsDeploying(false);
    }
  };

  const durationLabel = (() => {
    if (!draft.startDate || !draft.endDate) return 'Not set';
    const diffHours = (Date.parse(draft.endDate) - Date.parse(draft.startDate)) / 3600000;
    if (Number.isNaN(diffHours) || diffHours <= 0) return 'Invalid window';
    return diffHours >= 48 ? `${(diffHours / 24).toFixed(1)} Days` : `${diffHours.toFixed(1)} Hours`;
  })();

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-ink text-paper px-2.5 py-1 font-bold">
              STEP 06 / 06
            </span>
            <span className="font-bold text-ink uppercase">
              FINAL DOCKET RATIFICATION & DEPLOYMENT
            </span>
          </div>
          <Link to="/admin/dashboard" className="font-mono text-xs text-ink-muted hover:text-ink flex items-center gap-1">
            <X size={14} />
            <span>Cancel</span>
          </Link>
        </div>

        <CivicCard
          headerPrefix="// IMMUTABLE BALLOT DOCKET"
          title="GENESIS CONTRACT PRE-FLIGHT DOSSIER"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Genesis Block Ratification
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Inspect your draft manifest before creating the election record and adding candidates.
                </p>
              </div>
              <StatusStamp status="active" label="READY FOR CREATION" />
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-600 p-4 flex items-start gap-3 text-xs text-red-900">
                <AlertCircle size={18} className="text-red-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono font-bold uppercase block">Deployment Blocked</span>
                  <p className="font-sans mt-0.5">{error}</p>
                </div>
              </div>
            )}

            <div className="bg-canvas border-2 border-ink p-4 space-y-2">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-ink flex items-center gap-1.5 uppercase">
                  <FileText size={14} />
                  Draft Manifest SHA-256 Digest
                </span>
                <span className="text-[10px] bg-paper border border-ink px-2 py-0.5 font-bold">
                  COMPUTED LIVE
                </span>
              </div>
              <div className="bg-paper border-2 border-ink p-2.5 font-mono text-xs text-ink break-all select-all font-bold">
                {manifestHash || 'Computing SHA-256 digest...'}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border-2 border-ink p-4 bg-paper space-y-3">
                <span className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5 border-b border-ink/20 pb-2">
                  <FileText size={14} />
                  Election Parameters
                </span>
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-ink-muted">TITLE:</span>
                    <span className="font-bold text-ink text-right">{draft.title || 'Not provided'}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-ink-muted">ALGORITHM:</span>
                    <span className="font-bold text-ink">{draft.type || 'SINGLE_CHOICE'}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-ink-muted">ORGANIZATION:</span>
                    <span className="font-bold text-ink text-right">{draft.organizationName || 'Primary Organization'}</span>
                  </div>
                </div>
              </div>

              <div className="border-2 border-ink p-4 bg-paper space-y-3">
                <span className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5 border-b border-ink/20 pb-2">
                  <Calendar size={14} />
                  Temporal Window
                </span>
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex justify-between gap-2">
                    <span className="text-ink-muted">POLLS OPEN:</span>
                    <span className="font-bold text-ink">{draft.startDate ? new Date(draft.startDate).toLocaleString() : 'Not set'}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-ink-muted">POLLS CLOSE:</span>
                    <span className="font-bold text-ink">{draft.endDate ? new Date(draft.endDate).toLocaleString() : 'Not set'}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-ink-muted">DURATION:</span>
                    <span className="font-bold text-ink">{durationLabel}</span>
                  </div>
                </div>
              </div>

              <div className="border-2 border-ink p-4 bg-paper space-y-3">
                <span className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5 border-b border-ink/20 pb-2">
                  <Users size={14} />
                  Electorate Policy
                </span>
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-ink-muted">ROLL TYPE:</span>
                    <span className="font-bold text-ink uppercase">{draft.registrationMode || 'whitelist'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">MIN QUORUM:</span>
                    <span className="font-bold text-ink">{draft.quorumThreshold ?? 50}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">DOMAINS:</span>
                    <span className="font-bold text-ink">
                      {Array.isArray(draft.domains) && draft.domains.length > 0 ? draft.domains.length : 'None'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-2 border-ink p-4 bg-paper space-y-3">
                <span className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5 border-b border-ink/20 pb-2">
                  <Cpu size={14} />
                  Security Profile
                </span>
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-ink-muted">CIPHER:</span>
                    <span className="font-bold text-ink uppercase">{draft.cipherSuite || 'rsa'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">COMMITMENT HASH:</span>
                    <span className="font-bold text-ink">{draft.zkpEnabled === false ? 'OFF' : 'ON'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">BLINDED TOKENS:</span>
                    <span className="font-bold text-ink">{draft.ephemeralBlinding === false ? 'OFF' : 'ON'}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldAlert size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">Next Step: Candidate Slate</span>
                <p className="font-sans text-ink-secondary">
                  Creating this election generates its RSA keypair on the backend and navigates you directly to the candidate management screen so you can add real candidates.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/create-election/step-5')}
                icon={<ArrowLeft size={16} />}
              >
                BACK: SECURITY
              </BrutalistButton>
              <BrutalistButton
                type="button"
                variant="primary"
                onClick={handleLaunch}
                icon={<Stamp size={16} />}
              >
                CREATE ELECTION & ADD CANDIDATES
              </BrutalistButton>
            </div>
          </div>
        </CivicCard>

        {showConfirmModal && (
          <div className="fixed inset-0 bg-ink/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-paper border-4 border-ink max-w-md w-full p-6 shadow-brutal-lg space-y-5">
              <div className="flex items-center gap-2 border-b-2 border-ink pb-3">
                <ShieldAlert size={20} className="text-ink" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  CONFIRM ELECTION CREATION
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-xl text-ink uppercase">
                  Create Draft Election?
                </h3>
                <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                  You are about to create <strong>{draft.title}</strong> with backend RSA key generation. You can add candidates immediately afterwards.
                </p>
              </div>

              <div className="bg-canvas border-2 border-ink p-3 font-mono text-xs space-y-1 text-ink-secondary">
                <div className="flex justify-between gap-2">
                  <span>Signed-in Admin:</span>
                  <span className="font-bold text-ink truncate">{user?.email || 'Authenticated Admin'}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Type:</span>
                  <span className="font-bold text-ink">{draft.type || 'SINGLE_CHOICE'}</span>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <BrutalistButton
                  type="button"
                  variant="outline"
                  fullWidth
                  onClick={() => setShowConfirmModal(false)}
                  disabled={isDeploying}
                >
                  CANCEL
                </BrutalistButton>
                <BrutalistButton
                  type="button"
                  variant="primary"
                  fullWidth
                  onClick={handleConfirmLaunch}
                  disabled={isDeploying}
                  icon={<CheckCircle2 size={16} />}
                >
                  {isDeploying ? 'CREATING...' : 'CONFIRM & CREATE'}
                </BrutalistButton>
              </div>
            </div>
          </div>
        )}
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
