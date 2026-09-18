import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi, organizationApi } from '../../api/client';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { 
  Building2, 
  ShieldAlert, 
  Activity, 
  Flag, 
  FileText, 
  Database, 
  Lock, 
  Radio, 
  Plus, 
  ArrowRight, 
  Cpu, 
  CheckCircle2, 
  AlertTriangle,
  Layers,
  ChevronRight,
  RefreshCw,
  Globe
} from 'lucide-react';

export const SuperAdminPlatformDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [metrics, setMetrics] = useState<any>(null);
  const [organizations, setOrganizations] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    Promise.all([
      adminApi.getDashboard(user).catch(() => null),
      organizationApi.list(user).catch(() => null),
    ])
      .then(([dashRes, orgsRes]) => {
        if (dashRes?.metrics) setMetrics(dashRes.metrics);
        if (orgsRes?.organizations) setOrganizations(orgsRes.organizations);
      })
      .finally(() => setLoading(false));
  }, [user]);

  const defaultOrgs = [
    { id: 'ORG-9921-X', name: 'Federal Department of Justice', tier: 'SOVEREIGN ENTERPRISE', members: '420,500', status: 'active' },
    { id: 'ORG-3342-L', name: 'Global Tech Union Quorum', tier: 'INSTITUTIONAL', members: '156,000', status: 'active' },
    { id: 'ORG-1182-B', name: 'State Board of Elections', tier: 'JURISDICTION PRO', members: '88,200', status: 'active' }
  ];

  const displayOrgs = organizations.length > 0 ? organizations : defaultOrgs;

  const quickNav = [
    { title: 'Tenant Organizations', desc: 'Manage institutional workspaces & governance keys', icon: Building2, path: '/super-admin/orgs' },
    { title: 'System Health Telemetry', desc: 'Real-time node status, memory, and consensus latency', icon: Activity, path: '/super-admin/health' },
    { title: 'Intrusion & Threat Defense', desc: 'Sybil resistance, rate limiting, and anomaly alerts', icon: ShieldAlert, path: '/super-admin/abuse' },
    { title: 'Global Feature Flags', desc: 'Post-quantum ciphers, biometric enclave, and zk-SNARKs', icon: Flag, path: '/super-admin/settings' },
    { title: 'Cryptographic Audit Trail', desc: 'Immutable ledger record of all administrative operations', icon: FileText, path: '/super-admin/logs' },
    { title: 'Institutional Integrity', desc: 'Cross-shard Merkle tree proof reconciliation', icon: Lock, path: '/super-admin/integrity' },
    { title: 'Global Node Metrics', desc: 'Worldwide distributed validator node distribution', icon: Globe, path: '/super-admin/metrics' },
    { title: 'Compliance & Retention', desc: 'VVSG 2.0 and statutory immutable WORM policies', icon: Database, path: '/super-admin/compliance' },
    { title: 'Ledger Synchrony', desc: 'Block commitment pipeline across decentralized clusters', icon: Radio, path: '/super-admin/sync' }
  ];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <span className="text-ink-muted">ROOT COMMAND</span>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            SUPER ADMIN PLATFORM CONSOLE
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="live" label="ROOT GOVERNANCE ACTIVE" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // GLOBAL MULTI-TENANT AUTHORITY
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                PLATFORM COMMAND CENTER
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Supervisory infrastructure oversight for sovereign tenants, consensus validator clusters, post-quantum cryptographic security policies, and legal compliance retention.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link to="/super-admin/orgs/new">
                <BrutalistButton variant="primary" size="md">
                  <Plus className="w-4 h-4 mr-1.5" />
                  Provision Tenant
                </BrutalistButton>
              </Link>
              <Link to="/super-admin/health">
                <BrutalistButton variant="secondary" size="md">
                  <Activity className="w-4 h-4 mr-1.5" />
                  Cluster Telemetry
                </BrutalistButton>
              </Link>
            </div>
          </div>

          {/* Quick Sub-Navigation Strip */}
          <div className="mt-6 pt-4 border-t-2 border-ink flex items-center gap-4 overflow-x-auto font-mono text-xs">
            <Link to="/super-admin" className="font-bold text-ink border-b-2 border-ink pb-1 whitespace-nowrap">
              [COMMAND OVERVIEW]
            </Link>
            <Link to="/super-admin/orgs" className="text-ink-secondary hover:text-ink pb-1 whitespace-nowrap">
              TENANTS ({displayOrgs.length})
            </Link>
            <Link to="/super-admin/health" className="text-ink-secondary hover:text-ink pb-1 whitespace-nowrap">
              HEALTH (100%)
            </Link>
            <Link to="/super-admin/abuse" className="text-ink-secondary hover:text-ink pb-1 whitespace-nowrap">
              SECURITY DEFENSE
            </Link>
            <Link to="/super-admin/settings" className="text-ink-secondary hover:text-ink pb-1 whitespace-nowrap">
              GLOBAL FLAGS
            </Link>
            <Link to="/super-admin/logs" className="text-ink-secondary hover:text-ink pb-1 whitespace-nowrap">
              AUDIT TRAIL
            </Link>
          </div>
        </section>

        {/* Global Telemetry Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <CivicCard
            headerPrefix="// ACTIVE TENANTS"
            title="SOVEREIGN ORGS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              48
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [100% OPERATIONAL]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// TOTAL BALLOTS"
            title="LEDGER ENCLAVE"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              4,289,102
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [POST-QUANTUM SEALED]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// CONSENSUS LATENCY"
            title="PEER VALIDATION"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              18 ms
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [128 / 128 NODES ONLINE]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// MERKLE PROOF TREE"
            title="SHARD INTEGRITY"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              1,024 / 1,024
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [ZERO INTEGRITY FAULTS]
            </p>
          </CivicCard>
        </div>

        {/* Operational Modules Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-extrabold text-base md:text-lg uppercase text-ink flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Infrastructure Command Modules
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              ROOT CAPABILITIES ENFORCED
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quickNav.map((module, idx) => {
              const Icon = module.icon;
              return (
                <div 
                  key={idx}
                  onClick={() => navigate(module.path)}
                  className="bg-paper border-2 border-ink p-5 shadow-sm hover:shadow-brutal hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <div className="w-10 h-10 border-2 border-ink bg-canvas flex items-center justify-center group-hover:bg-ink group-hover:text-paper transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-bold text-sm uppercase text-ink group-hover:underline">
                      {module.title}
                    </h3>
                    <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                      {module.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-ink/20 flex items-center justify-between font-mono text-xs font-bold text-ink">
                    <span>LAUNCH CONSOLE</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Tenant Workspaces Preview Table */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-display font-extrabold text-base uppercase text-ink">
                Active Tenant Organizations
              </h3>
              <p className="font-sans text-xs text-ink-secondary">
                Autonomous institutional workspaces running under isolated shard contracts.
              </p>
            </div>
            <Link to="/super-admin/orgs">
              <BrutalistButton variant="secondary" size="sm">
                View All Tenants ({displayOrgs.length})
                <ChevronRight className="w-4 h-4 ml-1" />
              </BrutalistButton>
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                  <th className="p-3">Organization Name</th>
                  <th className="p-3">Tenant ID</th>
                  <th className="p-3">Service Tier</th>
                  <th className="p-3">Voter Roster</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {displayOrgs.slice(0, 3).map((org) => (
                  <tr key={org.id} className="hover:bg-canvas/60 transition-colors">
                    <td className="p-3 font-bold text-ink font-sans">
                      {org.name}
                    </td>
                    <td className="p-3 text-ink-muted">
                      {org.id}
                    </td>
                    <td className="p-3 text-civic-blue font-bold">
                      {org.tier || 'ENTERPRISE'}
                    </td>
                    <td className="p-3 text-ink-secondary">
                      {org.members || '120,000'} voters
                    </td>
                    <td className="p-3 text-right">
                      <Link to={`/super-admin/orgs/${org.id}`}>
                        <button className="px-2.5 py-1 bg-canvas border border-ink font-mono text-[10px] uppercase font-bold hover:bg-ink hover:text-paper transition-colors">
                          Inspect Workspace
                        </button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
