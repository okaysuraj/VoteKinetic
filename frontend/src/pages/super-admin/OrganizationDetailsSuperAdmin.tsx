import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { 
  Building2, 
  CreditCard, 
  Key, 
  ArrowLeft, 
  ShieldCheck, 
  Cpu, 
  Layers, 
  ExternalLink,
  Lock,
  Calendar,
  ChevronRight
} from 'lucide-react';

export const OrganizationDetailsSuperAdmin: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const org = {
    id: id || 'ORG-9921-X',
    name: 'Federal Department of Justice',
    sector: 'Governmental Agency',
    tier: 'SOVEREIGN ENTERPRISE',
    provisionedAt: '2024-01-15 08:30:00 UTC',
    officer: 'sarah.chen@justice.gov',
    rootPublicKey: 'ed25519_pk_0x8f2a9914c1e028b8d4f09281a8b417c80214ef',
    nodeCount: 42,
    registeredVoters: '1,240,500',
    totalBallots: '3,492,020',
    status: 'active' as const
  };

  const elections = [
    { id: 'VK-2024-GBL-001', title: 'Federal Departmental Leadership Quorum', status: 'live' as const, votes: '412,091' },
    { id: 'VK-2024-REG-014', title: 'Judiciary Ethics Committee Ballot', status: 'closed' as const, votes: '88,400' }
  ];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/super-admin/orgs" className="hover:text-ink hover:underline">
            TENANT ORGANIZATIONS
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            WORKSPACE INSPECTION // {org.id}
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-xs font-bold text-ink-muted bg-canvas border border-ink/40 px-2 py-0.5">
                  {org.id}
                </span>
                <StatusStamp status="active" label="OPERATIONAL SHARD" size="sm" />
                <span className="px-2.5 py-0.5 font-mono text-[10px] font-bold bg-civic-blue text-white uppercase">
                  {org.tier}
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                {org.name}
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-xl leading-relaxed">
                Dedicated civic tenant workspace. Operates under cryptographic isolation parameters with root Ed25519 administrative certs.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link to={`/super-admin/orgs/${org.id}/billing`}>
                <BrutalistButton variant="secondary" size="md">
                  <CreditCard className="w-4 h-4 mr-1.5" />
                  Billing & Quota
                </BrutalistButton>
              </Link>
              <Link to="/super-admin/orgs">
                <BrutalistButton variant="secondary" size="md">
                  <ArrowLeft className="w-4 h-4 mr-1.5" />
                  Directory
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Telemetry Metrics Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <CivicCard
            headerPrefix="// CLUSTERS"
            title="DEDICATED NODES"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {org.nodeCount}
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [100% OPERATIONAL]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// ELECTORATE"
            title="REGISTERED VOTERS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {org.registeredVoters}
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [CIVIC ENCLAVE]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// ARCHIVED"
            title="TOTAL BALLOTS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {org.totalBallots}
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [WORM RETENTION OK]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// SECTOR"
            title="JURISDICTION"
            shadow="default"
          >
            <div className="text-xl font-display font-bold text-ink my-1 truncate">
              {org.sector}
            </div>
            <p className="font-mono text-xs text-ink-muted mt-auto">
              [STATE ENTITY]
            </p>
          </CivicCard>
        </div>

        {/* Cryptographic Key Authority & Shard Spec */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-4">
          <div className="flex items-center justify-between border-b-2 border-ink pb-3">
            <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
              <Key className="w-4 h-4" />
              Cryptographic Enclave Parameters
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              PROVISIONED // {org.provisionedAt}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
            <div>
              <span className="text-[10px] text-ink-muted uppercase block">Root Officer Contact</span>
              <span className="font-bold text-ink">{org.officer}</span>
            </div>
            <div>
              <span className="text-[10px] text-ink-muted uppercase block">Shard Protocol Enclave</span>
              <span className="font-bold text-civic-blue">FIPS 140-3 Hardware Level 4</span>
            </div>
            <div className="sm:col-span-2">
              <span className="text-[10px] text-ink-muted uppercase block">Root Ed25519 Master Certificate Digest</span>
              <span className="font-bold text-ink truncate block" title={org.rootPublicKey}>
                {org.rootPublicKey}
              </span>
            </div>
          </div>
        </div>

        {/* Hosted Elections Slate */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-extrabold text-base uppercase text-ink flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Elections Hosted by Tenant
            </h3>
            <span className="font-mono text-xs text-ink-muted">
              {elections.length} MONITORED CONTESTS
            </span>
          </div>

          <div className="space-y-3">
            {elections.map((elec) => (
              <div 
                key={elec.id}
                className="bg-canvas border-2 border-ink p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-xs font-bold text-ink-muted">{elec.id}</span>
                    <StatusStamp status={elec.status} label={elec.status === 'live' ? 'LIVE VOTING' : 'CLOSED'} size="sm" />
                  </div>
                  <h4 className="font-display font-bold text-sm text-ink">{elec.title}</h4>
                </div>

                <div className="flex items-center gap-4 font-mono text-xs">
                  <div>
                    <span className="text-[10px] text-ink-muted block uppercase">Ballots</span>
                    <strong className="text-ink font-bold">{elec.votes}</strong>
                  </div>
                  <Link to="/admin/dashboard">
                    <button className="px-3 py-1.5 bg-paper border border-ink font-mono text-xs uppercase font-bold hover:bg-ink hover:text-paper transition-colors">
                      Admin Desk
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
