import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Building2, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const OrganizationSelection: React.FC = () => {
  const navigate = useNavigate();

  const orgs = [
    {
      id: '1',
      name: 'Federal Democratic Council',
      role: 'Super Administrator',
      elections: 12,
      jurisdiction: 'National & Sovereign Agency',
      status: 'verified' as const
    },
    {
      id: '2',
      name: 'State Board of Elections',
      role: 'Electoral Board Trustee',
      elections: 4,
      jurisdiction: 'State & Provincial Assembly',
      status: 'verified' as const
    },
    {
      id: '3',
      name: 'Municipal District 04 Board',
      role: 'Judicial Auditor',
      elections: 2,
      jurisdiction: 'Local Municipal Precinct',
      status: 'active' as const
    }
  ];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted">WORKSPACES:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">3 AUTHORIZED DOMAINS</span>
          </div>
        </div>

        {/* Workspaces Card */}
        <CivicCard
          headerPrefix="// MULTI-TENANT ACCESS CONTROL"
          title="SELECT CIVIC WORKSPACE ENVIRONMENT"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4">
              <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                Authorized Governance Jurisdictions
              </h2>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Select an authorized civic authority workspace to administer election instances and inspect ledgers.
              </p>
            </div>

            {/* Organizations Grid */}
            <div className="space-y-3">
              {orgs.map((o) => (
                <div
                  key={o.id}
                  onClick={() => navigate(`/admin/organizations/${o.id}/overview`)}
                  className="border-2 border-ink p-5 bg-paper hover:bg-bone shadow-brutal-sm hover:translate-x-0.5 cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className="w-12 h-12 border-2 border-ink bg-canvas text-ink flex items-center justify-center flex-shrink-0">
                      <Building2 size={24} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-extrabold text-base md:text-lg text-ink uppercase">
                          {o.name}
                        </h3>
                        <StatusStamp status={o.status} label="AUTHORIZED" size="sm" />
                      </div>
                      <p className="font-mono text-xs text-ink-secondary mt-0.5">
                        {o.jurisdiction} • {o.role}
                      </p>
                      <span className="font-mono text-[11px] text-ink font-bold block mt-1">
                        {o.elections} Active Election Instances
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <BrutalistButton
                      type="button"
                      variant="primary"
                      size="sm"
                      icon={<ArrowRight size={14} />}
                    >
                      ENTER WORKSPACE
                    </BrutalistButton>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
