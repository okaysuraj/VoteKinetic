import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/organizations';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Building2, ArrowLeft, AlertCircle, Globe, Clock } from 'lucide-react';

export const CreateOrganizationSuperAdmin: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [name, setName] = useState('');
  const [domain, setDomain] = useState('');
  const [timezone, setTimezone] = useState('UTC');
  const [currency, setCurrency] = useState('USD');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (name.trim().length < 2) {
      setError('Organization name must be at least 2 characters.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const res = (await organizationApi.create(user, {
        name: name.trim(),
        domain: domain.trim() || undefined,
        timezone,
        currency,
      })) as { organization?: { id: string } };
      const createdId = res?.organization?.id;
      if (createdId) {
        navigate(`/super-admin/orgs/${createdId}`);
      } else {
        navigate('/super-admin/orgs');
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to create organization.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/super-admin/orgs" className="hover:text-ink hover:underline">
            TENANT ORGANIZATIONS
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            PROVISION NEW WORKSPACE
          </span>
        </div>

        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="active" label="PROVISIONING" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // TENANT CREATION
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                CREATE ORGANIZATION
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-xl leading-relaxed">
                Register a new multi-tenant organization directly in the platform database.
              </p>
            </div>

            <Link to="/super-admin/orgs">
              <BrutalistButton variant="secondary" size="md">
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                Return to Directory
              </BrutalistButton>
            </Link>
          </div>
        </section>

        <form onSubmit={handleSubmit}>
          <div className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-6">
            <div className="border-b-2 border-ink pb-3 flex items-center justify-between">
              <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                Organization Parameters
              </h2>
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
                <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
                <span className="font-mono font-bold">{error}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="font-mono text-xs font-bold text-ink uppercase block">
                  Organization Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Civic Electoral Council"
                  className="w-full px-3.5 py-2.5 bg-canvas border-2 border-ink font-sans text-sm focus:outline-none focus:ring-1 focus:ring-ink"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                  <Globe size={13} /> Domain (Optional)
                </label>
                <input
                  type="text"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  placeholder="e.g. council.org"
                  className="w-full px-3.5 py-2.5 bg-canvas border-2 border-ink font-mono text-xs focus:outline-none focus:ring-1 focus:ring-ink"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                  <Clock size={13} /> Default Timezone
                </label>
                <select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-canvas border-2 border-ink font-mono text-xs font-bold focus:outline-none"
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

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase block">
                  Currency
                </label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-canvas border-2 border-ink font-mono text-xs font-bold focus:outline-none"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="INR">INR</option>
                </select>
              </div>
            </div>

            <div className="border-t-2 border-ink pt-6 flex justify-end">
              <BrutalistButton
                type="submit"
                variant="primary"
                size="lg"
                disabled={submitting}
              >
                {submitting ? 'CREATING...' : 'CREATE ORGANIZATION'}
              </BrutalistButton>
            </div>
          </div>
        </form>
      </main>

      <CivicFooter />
    </div>
  );
};
