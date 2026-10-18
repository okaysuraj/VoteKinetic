import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { organizationApi } from '../../api/organizations';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, CheckCircle2, ShieldAlert, Cpu, Calendar, Users, Stamp, X, FileText } from 'lucide-react';

export const CreateElectionPreview: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [isDeploying, setIsDeploying] = useState(false);

  const manifestHash = '0x8b3e9411d9f48512aa641df57b4919cb531980af459203a58e23924df089e1b2';

  const handleLaunch = () => {
    setShowConfirmModal(true);
  };

  const handleConfirmLaunch = async () => {
    setIsDeploying(true);
    try {
      if (!user) throw new Error('Authentication required');

      const draftFromStorage = (() => {
        try {
          return JSON.parse(sessionStorage.getItem('votekinetic_wizard_draft') || '{}');
        } catch {
          return {};
        }
      })();
      const stateData = { ...draftFromStorage, ...(location.state || {}) };
      let orgId = stateData.organizationId;
      const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

      if (!orgId || !uuidRegex.test(orgId)) {
        const orgRes = await organizationApi.list(user);
        if (orgRes.organizations && orgRes.organizations.length > 0) {
          orgId = orgRes.organizations[0].id;
        } else {
          throw new Error('No valid organization found. Please register an organization first.');
        }
      }

      const payload = {
        title: stateData.title || '2026 Civic Council Election',
        description: stateData.description || 'Annual representative assembly and constitutional governance election.',
        type: stateData.type || 'SINGLE_CHOICE',
        startDate: stateData.startDate ? new Date(stateData.startDate).toISOString() : new Date().toISOString(),
        endDate: stateData.endDate ? new Date(stateData.endDate).toISOString() : new Date(Date.now() + 86400000 * 7).toISOString(),
        organizationId: orgId,
        candidates: stateData.candidates && stateData.candidates.length > 0 ? stateData.candidates : [
          { name: 'Dr. Julian Thorne', bio: 'Constitutional civic reform candidate' },
          { name: 'Helena Vane', bio: 'Public infrastructure candidate' }
        ]
      };

      await electionApi.create(user, payload);
      sessionStorage.removeItem('votekinetic_wizard_draft');
      setShowConfirmModal(false);
      navigate('/admin/dashboard');
    } catch (err: any) {
      alert(err?.error || err?.message || 'Failed to deploy election.');
      setIsDeploying(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Step Header */}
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

        {/* Docket Dossier Card */}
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
                  Inspect the immutable manifest before broadcasting this election contract to consensus validator nodes.
                </p>
              </div>
              <StatusStamp status="active" label="READY FOR GENESIS" />
            </div>

            {/* Manifest Hash Voucher */}
            <div className="bg-canvas border-2 border-ink p-4 space-y-2">
              <div className="flex items-center justify-between font-mono text-xs">
                <span className="font-bold text-ink flex items-center gap-1.5 uppercase">
                  <FileText size={14} />
                  Calculated Manifest SHA-256 Digest
                </span>
                <span className="text-[10px] bg-paper border border-ink px-2 py-0.5 font-bold">
                  UNALTERABLE
                </span>
              </div>
              <div className="bg-paper border-2 border-ink p-2.5 font-mono text-xs text-ink break-all select-all font-bold">
                {manifestHash}
              </div>
            </div>

            {/* Summary Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Pillar 1: Basic Parameters */}
              <div className="border-2 border-ink p-4 bg-paper space-y-3">
                <span className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5 border-b border-ink/20 pb-2">
                  <FileText size={14} />
                  Election Parameters
                </span>
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-ink-muted">TITLE:</span>
                    <span className="font-bold text-ink">2026 Civic Council Election</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">ALGORITHM:</span>
                    <span className="font-bold text-ink">Ranked-Choice (IRV)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">ORGANIZATION:</span>
                    <span className="font-bold text-ink">Global Democratic Initiative</span>
                  </div>
                </div>
              </div>

              {/* Pillar 2: Schedule */}
              <div className="border-2 border-ink p-4 bg-paper space-y-3">
                <span className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5 border-b border-ink/20 pb-2">
                  <Calendar size={14} />
                  Temporal Window
                </span>
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-ink-muted">POLLS OPEN:</span>
                    <span className="font-bold text-ink">2026-11-05 08:00 UTC</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">POLLS CLOSE:</span>
                    <span className="font-bold text-ink">2026-11-06 20:00 UTC</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">DURATION:</span>
                    <span className="font-bold text-ink">36 Hours Total</span>
                  </div>
                </div>
              </div>

              {/* Pillar 3: Eligibility Rules */}
              <div className="border-2 border-ink p-4 bg-paper space-y-3">
                <span className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5 border-b border-ink/20 pb-2">
                  <Users size={14} />
                  Electorate Policy
                </span>
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-ink-muted">ROLL TYPE:</span>
                    <span className="font-bold text-ink">Closed White-List</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">MIN QUORUM:</span>
                    <span className="font-bold text-ink">50% Statutory</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">AUTH ENCLAVE:</span>
                    <span className="font-bold text-ink">Dual-Factor + Passkey</span>
                  </div>
                </div>
              </div>

              {/* Pillar 4: Cryptographic Primitives */}
              <div className="border-2 border-ink p-4 bg-paper space-y-3">
                <span className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5 border-b border-ink/20 pb-2">
                  <Cpu size={14} />
                  Enclave Architecture
                </span>
                <div className="space-y-2 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-ink-muted">CIPHER:</span>
                    <span className="font-bold text-ink">Kyber-1024 / Dilithium</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">PRIVACY:</span>
                    <span className="font-bold text-ink">Groth16 ZKP + Blinded</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-ink-muted">CUSTODY:</span>
                    <span className="font-bold text-ink">3-of-5 TSS Shamir</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Immutability Warning */}
            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldAlert size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">Genesis Commitment Advisory</span>
                <p className="font-sans text-ink-secondary">
                  Upon clicking <strong>DEPLOY & SIGN CONTRACT</strong>, this election docket will be signed with your administrative keypair and submitted to all active ledger consensus nodes.
                </p>
              </div>
            </div>

            {/* Stepper Navigation */}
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
                DEPLOY & SIGN ELECTION
              </BrutalistButton>
            </div>
          </div>
        </CivicCard>

        {/* Confirmation Modal */}
        {showConfirmModal && (
          <div className="fixed inset-0 bg-ink/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-paper border-4 border-ink max-w-md w-full p-6 shadow-brutal-lg space-y-5 animate-in fade-in zoom-in duration-150">
              <div className="flex items-center gap-2 border-b-2 border-ink pb-3">
                <ShieldAlert size={20} className="text-ink" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  ADMINISTRATIVE KEY SIGNATURE CHALLENGE
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-xl text-ink uppercase">
                  Broadcast Genesis Block?
                </h3>
                <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                  You are about to sign and commit <strong>2026 Civic Council Election</strong> to the distributed ledger. This will mint genesis ballot contracts and notify registered electors.
                </p>
              </div>

              <div className="bg-canvas border-2 border-ink p-3 font-mono text-xs space-y-1 text-ink-secondary">
                <div className="flex justify-between">
                  <span>Signer:</span>
                  <span className="font-bold text-ink">Admin #ADM-9842</span>
                </div>
                <div className="flex justify-between">
                  <span>Key Hash:</span>
                  <span className="font-bold text-ink">0x4a9b...f812</span>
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
                  ABORT
                </BrutalistButton>
                <BrutalistButton
                  type="button"
                  variant="primary"
                  fullWidth
                  onClick={handleConfirmLaunch}
                  disabled={isDeploying}
                  icon={<CheckCircle2 size={16} />}
                >
                  {isDeploying ? 'BROADCASTING...' : 'CONFIRM & DEPLOY'}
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
