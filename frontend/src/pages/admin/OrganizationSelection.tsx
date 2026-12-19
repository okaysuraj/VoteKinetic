import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { organizationApi, type OrganizationSummary } from '../../api/organizations';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Building2, ArrowRight, Search, AlertCircle } from 'lucide-react';

export const OrganizationSelection: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [orgs, setOrgs] = useState<OrganizationSummary[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const loadOrgs = async () => {
      if (!user) return;
      setLoading(true);
      setError('');
      try {
        const res = await organizationApi.list(user);
        if (active) setOrgs(res.organizations || []);
      } catch (err: any) {
        if (active) setError(err?.message || 'Failed to load organizations.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadOrgs();
    return () => {
      active = false;
    };
  }, [user]);

  const filtered = orgs.filter((o) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return o.name.toLowerCase().includes(q) || (o.domain || '').toLowerCase().includes(q);
  });

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <span className="bg-ink text-paper px-2 py-0.5 font-mono text-xs font-bold">
            {orgs.length} WORKSPACE{orgs.length === 1 ? '' : 'S'}
          </span>
        </div>

        {error && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{error}</span>
          </div>
        )}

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
                Select an organization workspace to manage elections, members, and settings.
              </p>
            </div>

            <div className="bg-canvas border-2 border-ink p-2.5 flex items-center gap-2">
              <Search size={15} className="text-ink-secondary shrink-0" />
              <input
                type="text"
                placeholder="Search organizations by name or domain..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full font-mono text-xs bg-transparent text-ink focus:outline-none"
              />
            </div>

            {loading ? (
              <div className="py-10 text-center font-mono text-xs text-ink-muted">Loading organizations...</div>
            ) : filtered.length === 0 ? (
              <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
                No authorized organizations found.
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((o) => (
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
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-display font-extrabold text-base md:text-lg text-ink uppercase">
                            {o.name}
                          </h3>
                          <StatusStamp status="verified" label="AUTHORIZED" size="sm" />
                        </div>
                        <p className="font-mono text-xs text-ink-secondary mt-0.5">
                          {o.domain || 'No domain'} • {o.timezone} • {o.currency}
                        </p>
                        <span className="font-mono text-[11px] text-ink font-bold block mt-1">
                          {o._count?.elections ?? 0} Elections • {o._count?.users ?? 0} Members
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
            )}
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
