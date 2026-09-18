import React, { useState } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Building2, MapPin, ShieldCheck, Save, Users } from 'lucide-react';

export const OrganizationSettings: React.FC = () => {
  const navigate = useNavigate();
  const { orgId } = useParams();
  const [name, setName] = useState('Federal Democratic Council');
  const [address, setAddress] = useState('1200 Federal Plaza, Suite 400, Capital District');
  const [officerEmail, setOfficerEmail] = useState('clerk@federaldemocratic.gov');
  const [jurisdiction, setJurisdiction] = useState('State & Sovereign Municipality');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(-1);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to={orgId ? `/admin/organizations/${orgId}/overview` : '/admin/dashboard'}
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Workspace</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted">WORKSPACE REF:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">#{orgId || 'VK-ORG-88293'}</span>
          </div>
        </div>

        {/* Settings Card */}
        <CivicCard
          headerPrefix="// INSTITUTIONAL GOVERNANCE"
          title="ORGANIZATION JURISDICTION PARAMETERS"
          shadow="lg"
        >
          <form onSubmit={handleSave} className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Institutional Identity & Governance
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Configure corporate identity, sovereign jurisdiction, and designated compliance officers.
                </p>
              </div>
              <StatusStamp status="verified" label="ACCREDITED WORKSPACE" />
            </div>

            {/* Name & Jurisdiction */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                  <Building2 size={13} /> Legal Entity Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase">
                  Sovereign Jurisdiction Level *
                </label>
                <input
                  type="text"
                  required
                  value={jurisdiction}
                  onChange={(e) => setJurisdiction(e.target.value)}
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                />
              </div>
            </div>

            {/* Address & Compliance Officer */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                  <MapPin size={13} /> Headquarters Municipal Address *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs text-ink focus:outline-none focus:bg-paper"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase">
                  Designated Compliance & Election Clerk Email *
                </label>
                <input
                  type="email"
                  required
                  value={officerEmail}
                  onChange={(e) => setOfficerEmail(e.target.value)}
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs text-ink focus:outline-none focus:bg-paper"
                />
              </div>
            </div>

            {/* Trust Attestation */}
            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldCheck size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">Institutional Signer Verification</span>
                <p className="font-sans text-ink-secondary">
                  Organization records govern the public metadata stamped into smart ballot genesis blocks. Changing the legal entity name requires multi-signature re-attestation.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
                icon={<ArrowLeft size={16} />}
              >
                DISCARD
              </BrutalistButton>
              <BrutalistButton
                type="submit"
                variant="primary"
                icon={<Save size={16} />}
              >
                SAVE JURISDICTION SETTINGS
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
