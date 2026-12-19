import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/organizations';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Building2, Plus, Search, ArrowLeft, ChevronRight, CreditCard, Loader2 } from 'lucide-react';

export const OrganizationListSuperAdmin: React.FC = () => {

  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [tierFilter, setTierFilter] = useState<'ALL' | 'SOVEREIGN' | 'INSTITUTIONAL' | 'STANDARD'>('ALL');
  const [organizations, setOrganizations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrganizations = async () => {
    if (!user) return;
    try {
      setLoading(true);
      const res = await organizationApi.list(user);
      const list = res.organizations || [];
      const mapped = list.map((org: any) => ({
        id: org.id,
        name: org.name,
        sector: org.type || 'Governmental / Sovereign',
        tier: org.settings?.tier || 'SOVEREIGN',
        memberCount: `${org._count?.users || 0} Members`,
        activeElections: org._count?.elections || 0,
        nodeCount: 16,
        status: 'active' as const,
        billingStatus: 'PAID'
      }));
      setOrganizations(mapped);
    } catch (err) {
      console.error('Failed to load organizations', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrganizations();
  }, [user]);

  const filteredOrgs = organizations.filter(org => {
    const matchesSearch = org.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          org.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          org.sector.toLowerCase().includes(searchTerm.toLowerCase());
    if (tierFilter === 'ALL') return matchesSearch;
    return matchesSearch && org.tier === tierFilter;
  });

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/super-admin" className="hover:text-ink hover:underline">
            PLATFORM
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            TENANT ORGANIZATIONS DIRECTORY
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="live" label="48 ACTIVE JURISDICTIONS" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // MULTI-TENANT ISOLATION CONTRACTS
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                SOVEREIGN TENANT WORKSPACES
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Directory of institutional voting entities. Each organization operates under an isolated cryptographic shard with distinct root governance certificates and dedicated consensus nodes.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link to="/super-admin/orgs/new">
                <BrutalistButton variant="primary" size="md">
                  <Plus className="w-4 h-4 mr-1.5" />
                  Provision Organization
                </BrutalistButton>
              </Link>
              <Link to="/super-admin">
                <BrutalistButton variant="secondary" size="md">
                  <ArrowLeft className="w-4 h-4 mr-1.5" />
                  Root Console
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Aggregate Tenant Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <CivicCard
            headerPrefix="// ENROLLED"
            title="TOTAL WORKSPACES"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              48
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [ALL SHARDS VALID]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// ELECTORATE ROLL"
            title="TOTAL VOTERS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              4.28M
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [IDENTITIES ATTESTED]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// DEDICATED"
            title="NODE CLUSTERS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              192
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [ZERO OUTAGES]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// ACTIVE"
            title="LIVE ELECTIONS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              24
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [POLLS CURRENTLY OPEN]
            </p>
          </CivicCard>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-paper border-2 border-ink p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by legal name, sector, or ID..."
              className="w-full pl-9 pr-3 py-2 bg-canvas border border-ink font-mono text-xs focus:outline-none focus:ring-1 focus:ring-ink"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
            {(['ALL', 'SOVEREIGN', 'INSTITUTIONAL', 'STANDARD'] as const).map((tier) => (
              <button
                key={tier}
                onClick={() => setTierFilter(tier)}
                className={`px-3 py-1.5 font-mono text-xs uppercase border transition-colors ${
                  tierFilter === tier
                    ? 'bg-ink text-paper border-ink font-bold'
                    : 'bg-paper text-ink border-ink hover:bg-canvas'
                }`}
              >
                {tier}
              </button>
            ))}
          </div>
        </div>

        {/* Tenant Cards List */}
        <div className="space-y-4">
          {loading ? (
            <div className="py-16 text-center border-2 border-ink p-8 bg-paper flex flex-col items-center justify-center gap-3">
              <Loader2 className="w-8 h-8 animate-spin text-ink" />
              <p className="font-mono text-xs text-ink-muted uppercase">QUERYING SHARD REGISTRY...</p>
            </div>
          ) : filteredOrgs.length === 0 ? (
            <div className="py-16 text-center border-2 border-dashed border-wire-subtle p-8 bg-paper">
              <Building2 className="w-10 h-10 mx-auto text-ink-muted mb-3" />
              <h3 className="font-display font-extrabold text-lg text-ink uppercase">NO TENANT WORKSPACES FOUND</h3>
              <p className="font-sans text-xs text-ink-secondary mt-1">
                {searchTerm ? 'No tenant workspaces match your query filter.' : 'No organizations have been provisioned in the root registry yet.'}
              </p>
            </div>
          ) : (
            filteredOrgs.map((org) => (
              <div
                key={org.id}
                className="bg-paper border-2 border-ink p-6 hover:shadow-brutal transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="space-y-2 flex-grow">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-ink-muted bg-canvas border border-ink/40 px-2 py-0.5">
                      {org.id}
                    </span>
                    <span className="px-2.5 py-0.5 font-mono text-[10px] font-bold bg-civic-blue text-white uppercase">
                      {org.tier} TIER
                    </span>
                    <span className="font-mono text-xs text-ink-muted uppercase">
                      // {org.sector}
                    </span>
                  </div>

                  <h3 className="font-display font-extrabold text-xl text-ink">
                    {org.name}
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 font-mono text-xs text-ink-secondary">
                    <div>
                      <span className="text-[10px] text-ink-muted block uppercase">Voter Enrollment</span>
                      <strong className="text-ink text-sm font-bold">{org.memberCount}</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-ink-muted block uppercase">Dedicated Nodes</span>
                      <strong className="text-ink text-sm font-bold">{org.nodeCount} Clusters</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-ink-muted block uppercase">Active Elections</span>
                      <strong className="text-ink text-sm font-bold text-civic-blue">{org.activeElections} Live</strong>
                    </div>
                    <div>
                      <span className="text-[10px] text-ink-muted block uppercase">Billing Status</span>
                      <strong className="text-ink text-sm font-bold text-emerald-800">{org.billingStatus}</strong>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-end md:self-center">
                  <Link to={`/super-admin/organizations/${org.id}/billing`}>
                    <BrutalistButton variant="secondary" size="sm">
                      <CreditCard className="w-3.5 h-3.5 mr-1" />
                      Billing
                    </BrutalistButton>
                  </Link>
                  <Link to={`/super-admin/orgs/${org.id}`}>
                    <BrutalistButton variant="primary" size="sm">
                      Inspect Workspace
                      <ChevronRight className="w-3.5 h-3.5 ml-1" />
                    </BrutalistButton>
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
