import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/client';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Building2, Users, Settings, Vote, ShieldCheck, ExternalLink } from 'lucide-react';

export const OrganizationOverview: React.FC = () => {
  const navigate = useNavigate();
  const { orgId } = useParams();
  const { user } = useAuth();

  const [org, setOrg] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && orgId) {
      organizationApi.getById(user, orgId)
        .then(res => setOrg(res.organization))
        .catch(err => console.error('Failed to load organization', err))
        .finally(() => setLoading(false));
    } else {
      setOrg({
        id: orgId || 'VK-ORG-88293',
        name: 'Federal Democratic Council',
        slug: 'federal-democratic',
        createdAt: '2023-01-15',
        plan: 'Defense Enterprise FIPS-140'
      });
      setLoading(false);
    }
  }, [user, orgId]);

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/organizations"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Switch Workspace</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted">STATUS:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">ACTIVE GOVERNANCE DOMAIN</span>
          </div>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-wire-hairline pb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp status="verified" label="OFFICIALLY ACCREDITED" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // CIVIC WORKSPACE DOMAIN
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                {org?.name || 'Federal Democratic Council'}
              </h1>
              <p className="font-mono text-xs text-ink-secondary mt-1">
                ORG ID: #{org?.id} • PLAN: {org?.plan || 'Enterprise FIPS 140-3'} • SLUG: /{org?.slug}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link to={`/admin/organizations/${orgId || '1'}/members`}>
                <BrutalistButton variant="outline" icon={<Users size={14} />}>
                  PERSONNEL
                </BrutalistButton>
              </Link>
              <Link to={`/admin/organizations/${orgId || '1'}/settings`}>
                <BrutalistButton variant="primary" icon={<Settings size={14} />}>
                  WORKSPACE SETTINGS
                </BrutalistButton>
              </Link>
            </div>
          </div>

          {/* Core Modules Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              to="/admin/dashboard"
              className="border-2 border-ink p-4 bg-canvas hover:bg-paper hover:shadow-brutal-sm transition-all space-y-2 block"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5">
                  <Vote size={15} /> Elections Console
                </span>
                <ExternalLink size={13} className="text-ink-secondary" />
              </div>
              <p className="font-sans text-xs text-ink-secondary">
                Manage active voting measures, live turnout monitoring, and certified ledgers.
              </p>
            </Link>

            <Link
              to={`/admin/organizations/${orgId || '1'}/members`}
              className="border-2 border-ink p-4 bg-canvas hover:bg-paper hover:shadow-brutal-sm transition-all space-y-2 block"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5">
                  <Users size={15} /> Trustees & Staff
                </span>
                <ExternalLink size={13} className="text-ink-secondary" />
              </div>
              <p className="font-sans text-xs text-ink-secondary">
                Assign threshold multi-signature key shards, auditors, and electoral staff.
              </p>
            </Link>

            <Link
              to={`/admin/organizations/${orgId || '1'}/settings`}
              className="border-2 border-ink p-4 bg-canvas hover:bg-paper hover:shadow-brutal-sm transition-all space-y-2 block"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5">
                  <Settings size={15} /> Jurisdiction Config
                </span>
                <ExternalLink size={13} className="text-ink-secondary" />
              </div>
              <p className="font-sans text-xs text-ink-secondary">
                Manage municipal headquarters records, compliance officers, and audit endpoints.
              </p>
            </Link>
          </div>
        </section>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};