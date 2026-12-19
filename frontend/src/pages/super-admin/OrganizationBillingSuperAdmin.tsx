import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { systemApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Building2, AlertCircle, RefreshCw } from 'lucide-react';

export const OrganizationBillingSuperAdmin: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [billing, setBilling] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadBilling = async () => {
    if (!user) return;
    setLoading(true);
    setError('');
    try {
      const res = await systemApi.getBilling(user);
      setBilling(res);
    } catch (err: any) {
      setError(err?.message || 'Failed to load usage metrics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBilling();
  }, [user]);

  const cycle = billing?.currentCycle;
  const organizations = billing?.organizations || [];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/super-admin/orgs" className="hover:text-ink hover:underline">
            TENANT ORGANIZATIONS
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            PLATFORM USAGE & BILLING
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="verified" label={billing?.plan || 'LIVE USAGE'} size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // REAL DATABASE METRICS
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                USAGE & BILLING LEDGER
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-xl leading-relaxed">
                Live resource utilization calculated directly from PostgreSQL user, election, and encrypted vote records.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton variant="primary" size="md" onClick={loadBilling} disabled={loading}>
                <RefreshCw className={`w-4 h-4 mr-1.5 ${loading ? 'animate-spin' : ''}`} />
                Refresh
              </BrutalistButton>
              <Link to={id ? `/super-admin/orgs/${id}` : '/super-admin/orgs'}>
                <BrutalistButton variant="secondary" size="md">
                  <ArrowLeft className="w-4 h-4 mr-1.5" />
                  Back
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {error && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <CivicCard headerPrefix="// USERS" title="ACTIVE VOTERS" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {loading ? '...' : (cycle?.activeVoters ?? 0).toLocaleString()}
            </div>
          </CivicCard>

          <CivicCard headerPrefix="// BALLOTS" title="TOTAL VOTES" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {loading ? '...' : (cycle?.totalVotes ?? 0).toLocaleString()}
            </div>
          </CivicCard>

          <CivicCard headerPrefix="// ELECTIONS" title="ACTIVE / TOTAL" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {loading ? '...' : `${cycle?.activeElections ?? 0} / ${cycle?.totalElections ?? 0}`}
            </div>
          </CivicCard>

          <CivicCard headerPrefix="// AMOUNT DUE" title="CURRENT CYCLE" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {loading ? '...' : `${cycle?.currency || 'USD'} ${(cycle?.amountDue ?? 0).toFixed(2)}`}
            </div>
            <p className="font-mono text-[10px] text-ink-muted mt-1">
              EST. API OPS: {(cycle?.apiRequests ?? 0).toLocaleString()}
            </p>
          </CivicCard>
        </div>

        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
              <Building2 className="w-4 h-4" />
              Per-Organization Resource Counts
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              {cycle?.totalOrganizations ?? organizations.length} ORGANIZATIONS
            </span>
          </div>

          {loading ? (
            <div className="py-10 text-center font-mono text-xs text-ink-muted">Loading organization usage...</div>
          ) : organizations.length === 0 ? (
            <div className="py-10 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
              No organizations found.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                    <th className="p-3">Organization</th>
                    <th className="p-3">Currency</th>
                    <th className="p-3 text-right">Members</th>
                    <th className="p-3 text-right">Elections</th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10">
                  {organizations.map((org: any) => (
                    <tr
                      key={org.id}
                      className={`hover:bg-canvas/60 transition-colors ${id === org.id ? 'bg-canvas font-bold' : ''}`}
                    >
                      <td className="p-3 font-bold text-ink">{org.name}</td>
                      <td className="p-3 text-ink-secondary">{org.currency}</td>
                      <td className="p-3 text-right text-ink">{(org.members ?? 0).toLocaleString()}</td>
                      <td className="p-3 text-right text-ink">{(org.elections ?? 0).toLocaleString()}</td>
                      <td className="p-3 text-right">
                        <Link to={`/super-admin/orgs/${org.id}`} className="underline font-bold text-ink">
                          INSPECT
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
