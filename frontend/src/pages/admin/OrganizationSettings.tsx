import React, { useEffect, useState } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { organizationApi, type OrganizationSummary } from '../../api/organizations';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Building2, Globe, Clock, Save, AlertCircle, CheckCircle2 } from 'lucide-react';

export const OrganizationSettings: React.FC = () => {
  const navigate = useNavigate();
  const { orgId } = useParams<{ orgId: string }>();
  const { user } = useAuth();

  const [orgs, setOrgs] = useState<OrganizationSummary[]>([]);
  const [selectedOrgId, setSelectedOrgId] = useState(orgId || '');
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
    const loadOrgs = async () => {
      if (!user) return;
      try {
        const res = await organizationApi.list(user);
        if (!active) return;
        const list = res.organizations || [];
        setOrgs(list);
        if (orgId) setSelectedOrgId(orgId);
        else if (list.length > 0) setSelectedOrgId(list[0].id);
        else setLoading(false);
      } catch (err: any) {
        if (active) {
          setError(err?.message || 'Failed to load organizations.');
          setLoading(false);
        }
      }
    };
    loadOrgs();
    return () => {
      active = false;
    };
  }, [user, orgId]);

  useEffect(() => {
    let active = true;
    const loadDetail = async () => {
      if (!user || !selectedOrgId) return;
      setLoading(true);
      setError('');
      setNotice('');
      try {
        const res = await organizationApi.getById(user, selectedOrgId);
        if (!active) return;
        const org = res.organization;
        setName(org?.name || '');
        setDomain(org?.domain || '');
        setTimezone(org?.timezone || 'UTC');
        setCurrency(org?.currency || 'USD');
      } catch (err: any) {
        if (active) setError(err?.message || 'Failed to load organization details.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadDetail();
    return () => {
      active = false;
    };
  }, [user, selectedOrgId]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !selectedOrgId) return;
    setSaving(true);
    setError('');
    setNotice('');
    try {
      await organizationApi.update(user, selectedOrgId, {
        name: name.trim(),
        domain: domain.trim() || undefined,
        timezone,
        currency,
      });
      setNotice('Organization settings saved.');
    } catch (err: any) {
      setError(err?.message || 'Failed to save organization settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to={selectedOrgId ? `/admin/organizations/${selectedOrgId}/overview` : '/admin/dashboard'}
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Workspace</span>
          </Link>
          {selectedOrgId && (
            <span className="bg-ink text-paper px-2 py-0.5 font-mono text-xs font-bold">
              #{selectedOrgId.slice(0, 8)}
            </span>
          )}
        </div>

        <CivicCard
          headerPrefix="// INSTITUTIONAL GOVERNANCE"
          title="ORGANIZATION SETTINGS"
          shadow="lg"
        >
          <form onSubmit={handleSave} className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Institutional Identity & Configuration
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Update organization name, domain, timezone, and currency settings directly in the database.
                </p>
              </div>
              <StatusStamp status="verified" label="LIVE RECORD" />
            </div>

            {!orgId && orgs.length > 1 && (
              <div>
                <label className="font-mono text-xs font-bold text-ink uppercase block mb-1">
                  Select Organization
                </label>
                <select
                  value={selectedOrgId}
                  onChange={(e) => setSelectedOrgId(e.target.value)}
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none"
                >
                  {orgs.map((o) => (
                    <option key={o.id} value={o.id}>{o.name}</option>
                  ))}
                </select>
              </div>
            )}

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

            {loading ? (
              <div className="py-10 text-center font-mono text-xs text-ink-muted">Loading organization settings...</div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                      <Building2 size={13} /> Organization Name *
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
                    <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                      <Globe size={13} /> Primary Domain
                    </label>
                    <input
                      type="text"
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      placeholder="civic.org"
                      className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs text-ink focus:outline-none focus:bg-paper"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                      <Clock size={13} /> Default Timezone
                    </label>
                    <select
                      value={timezone}
                      onChange={(e) => setTimezone(e.target.value)}
                      className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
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
                    <label className="font-mono text-xs font-bold text-ink uppercase">
                      Currency
                    </label>
                    <select
                      value={currency}
                      onChange={(e) => setCurrency(e.target.value)}
                      className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                    >
                      <option value="USD">USD</option>
                      <option value="EUR">EUR</option>
                      <option value="GBP">GBP</option>
                      <option value="INR">INR</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
                icon={<ArrowLeft size={16} />}
              >
                BACK
              </BrutalistButton>
              <BrutalistButton
                type="submit"
                variant="primary"
                disabled={saving || loading || !selectedOrgId}
                icon={<Save size={16} />}
              >
                {saving ? 'SAVING...' : 'SAVE SETTINGS'}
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
