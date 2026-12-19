import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/organizations';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { CreditCard, ArrowLeft, Layers, Save, AlertCircle, CheckCircle2 } from 'lucide-react';

export const OrganizationDetailsSuperAdmin: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();

  const [org, setOrg] = useState<any>(null);
  const [totalVotes, setTotalVotes] = useState(0);
  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [timezone, setTimezone] = useState('UTC');
  const [currency, setCurrency] = useState('USD');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!user || !id) {
        setLoading(false);
        return;
      }
      setLoading(true);
      setError('');
      try {
        const res = await organizationApi.getById(user, id);
        if (!active) return;
        setOrg(res.organization);
        setTotalVotes(res.totalVotes ?? 0);
        setName(res.organization?.name || '');
        setDomain(res.organization?.domain || '');
        setTimezone(res.organization?.timezone || 'UTC');
        setCurrency(res.organization?.currency || 'USD');
      } catch (err: any) {
        if (active) setError(err?.message || 'Failed to load organization details.');
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [user, id]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !id) return;
    setSaving(true);
    setError('');
    setNotice('');
    try {
      await organizationApi.update(user, id, {
        name: name.trim(),
        domain: domain.trim() || undefined,
        timezone,
        currency,
      });
      setOrg((prev: any) => (prev ? { ...prev, name: name.trim(), domain: domain.trim(), timezone, currency } : prev));
      setNotice('Organization updated.');
    } catch (err: any) {
      setError(err?.message || 'Failed to update organization.');
    } finally {
      setSaving(false);
    }
  };

  const elections = org?.elections || [];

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
            WORKSPACE // {id ? id.slice(0, 8) : 'N/A'}
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <StatusStamp status="active" label="LIVE TENANT" size="sm" />
                {org?.domain && (
                  <span className="font-mono text-xs text-ink-muted bg-canvas border border-ink/40 px-2 py-0.5">
                    {org.domain}
                  </span>
                )}
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                {loading ? 'Loading...' : org?.name || 'Organization Details'}
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary">
                Inspect organization metrics, update metadata, and review hosted elections.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link to={id ? `/super-admin/organizations/${id}/billing` : '/super-admin/billing'}>
                <BrutalistButton variant="secondary" size="md">
                  <CreditCard className="w-4 h-4 mr-1.5" />
                  Usage & Billing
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

        {error && (
          <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
            <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
            <span className="font-mono font-bold">{error}</span>
          </div>
        )}

        {notice && (
          <div className="bg-emerald-50 border-2 border-emerald-700 p-3 flex items-center gap-2 text-xs font-mono font-bold text-emerald-900">
            <CheckCircle2 size={16} />
            <span>{notice}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <CivicCard headerPrefix="// MEMBERS" title="REGISTERED USERS" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {loading ? '...' : (org?._count?.users ?? 0).toLocaleString()}
            </div>
          </CivicCard>

          <CivicCard headerPrefix="// CONTESTS" title="TOTAL ELECTIONS" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {loading ? '...' : (org?._count?.elections ?? 0).toLocaleString()}
            </div>
          </CivicCard>

          <CivicCard headerPrefix="// LEDGER" title="TOTAL BALLOTS CAST" shadow="default">
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              {loading ? '...' : totalVotes.toLocaleString()}
            </div>
          </CivicCard>
        </div>

        <form onSubmit={handleSave} className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-4">
          <h2 className="font-display font-bold text-base uppercase text-ink border-b-2 border-ink pb-2">
            Update Organization Settings
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="font-mono text-xs font-bold uppercase text-ink block">Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-mono text-xs font-bold uppercase text-ink block">Domain</label>
              <input
                type="text"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                placeholder="organization.org"
                className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs text-ink focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-mono text-xs font-bold uppercase text-ink block">Timezone</label>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none"
              >
                <option value="UTC">UTC</option>
                <option value="America/New_York">America/New_York</option>
                <option value="America/Chicago">America/Chicago</option>
                <option value="America/Los_Angeles">America/Los_Angeles</option>
                <option value="Europe/London">Europe/London</option>
                <option value="Asia/Kolkata">Asia/Kolkata</option>
                <option value="Asia/Tokyo">Asia/Tokyo</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-mono text-xs font-bold uppercase text-ink block">Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none"
              >
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
                <option value="INR">INR</option>
              </select>
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <BrutalistButton type="submit" variant="primary" disabled={saving || loading} iconLeft={<Save size={15} />}>
              {saving ? 'SAVING...' : 'SAVE CHANGES'}
            </BrutalistButton>
          </div>
        </form>

        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-extrabold text-base uppercase text-ink flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Recent Elections Hosted by Organization
            </h3>
            <span className="font-mono text-xs text-ink-muted">{elections.length} SHOWN</span>
          </div>

          {elections.length === 0 ? (
            <div className="py-8 text-center border-2 border-dashed border-ink bg-canvas font-mono text-xs text-ink-muted">
              No elections created for this organization yet.
            </div>
          ) : (
            <div className="space-y-3">
              {elections.map((elec: any) => (
                <div
                  key={elec.id}
                  className="bg-canvas border-2 border-ink p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-xs font-bold text-ink-muted">{elec.id.slice(0, 8)}</span>
                      <StatusStamp
                        status={elec.status === 'ACTIVE' ? 'live' : elec.status === 'CLOSED' || elec.status === 'ARCHIVED' ? 'closed' : 'draft'}
                        label={elec.status}
                        size="sm"
                      />
                    </div>
                    <h4 className="font-display font-bold text-sm text-ink">{elec.title}</h4>
                  </div>

                  <div className="flex items-center gap-4 font-mono text-xs">
                    <div>
                      <span className="text-[10px] text-ink-muted block uppercase">Votes</span>
                      <strong className="text-ink font-bold">{elec._count?.votes ?? 0}</strong>
                    </div>
                    <Link to={`/admin/elections/${elec.id}/results`}>
                      <button className="px-3 py-1.5 bg-paper border border-ink font-mono text-xs uppercase font-bold hover:bg-ink hover:text-paper transition-colors">
                        Results
                      </button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
