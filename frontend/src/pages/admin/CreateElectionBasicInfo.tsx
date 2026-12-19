import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { organizationApi, type OrganizationSummary } from '../../api/organizations';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { ArrowRight, Lock, X, AlertCircle } from 'lucide-react';

const DRAFT_KEY = 'vk_election_draft';

function readDraft(): Record<string, any> {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

export const CreateElectionBasicInfo: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [organizations, setOrganizations] = useState<OrganizationSummary[]>([]);
  const [loadingOrgs, setLoadingOrgs] = useState(true);
  const [error, setError] = useState('');

  const initialDraft = readDraft();
  const [organizationId, setOrganizationId] = useState<string>(initialDraft.organizationId || '');
  const [organizationName, setOrganizationName] = useState<string>(initialDraft.organizationName || '');
  const [title, setTitle] = useState<string>(initialDraft.title || '');
  const [description, setDescription] = useState<string>(initialDraft.description || '');

  useEffect(() => {
    let active = true;
    const loadOrgs = async () => {
      if (!user) {
        setLoadingOrgs(false);
        return;
      }
      try {
        const res = await organizationApi.list(user);
        if (!active) return;
        const orgs = res.organizations || [];
        setOrganizations(orgs);
        if (orgs.length > 0) {
          const existing = orgs.find((o) => o.id === organizationId) || orgs[0];
          setOrganizationId(existing.id);
          setOrganizationName(existing.name);
        }
      } catch (err: any) {
        if (active) setError(err?.message || 'Failed to load organizations.');
      } finally {
        if (active) setLoadingOrgs(false);
      }
    };
    loadOrgs();
    return () => {
      active = false;
    };
  }, [user]);

  const handleDiscard = () => {
    sessionStorage.removeItem(DRAFT_KEY);
    navigate('/admin/dashboard');
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 3) {
      setError('Election title must be at least 3 characters.');
      return;
    }
    const selectedOrg = organizations.find((o) => o.id === organizationId);
    const currentDraft = readDraft();
    const updated = {
      ...currentDraft,
      organizationId: selectedOrg?.id || organizationId,
      organizationName: selectedOrg?.name || organizationName,
      title: title.trim(),
      description: description.trim(),
    };
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(updated));
    navigate('/admin/create-election/step-2');
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-ink text-paper px-2.5 py-1 font-bold">
              STEP 01 / 06
            </span>
            <span className="font-bold text-ink uppercase">
              BASIC ELECTION PARAMETERS
            </span>
          </div>
          <Link to="/admin/dashboard" className="font-mono text-xs text-ink-muted hover:text-ink flex items-center gap-1">
            <X size={14} />
            <span>Cancel</span>
          </Link>
        </div>

        <CivicCard
          headerPrefix="// DOCKET INITIATION"
          title="ELECTORAL MEASURE DEFINITION"
          shadow="lg"
        >
          <form onSubmit={handleNext} className="space-y-6">
            <div className="border-b border-wire-hairline pb-4">
              <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                Election Identification
              </h2>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Establish the public title, hosting organization, and legal manifesto for this electoral event.
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
                <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
                <span className="font-mono font-bold">{error}</span>
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-ink font-bold block mb-1">
                  Certifying Authority / Organization
                </label>
                {loadingOrgs ? (
                  <div className="p-3 bg-canvas border-2 border-wire-subtle font-mono text-xs text-ink-muted">
                    Loading organizations...
                  </div>
                ) : organizations.length > 1 ? (
                  <select
                    value={organizationId}
                    onChange={(e) => {
                      const nextOrg = organizations.find((o) => o.id === e.target.value);
                      setOrganizationId(e.target.value);
                      setOrganizationName(nextOrg?.name || '');
                    }}
                    className="w-full p-3 bg-canvas border-2 border-ink font-mono text-xs text-ink font-bold focus:outline-none focus:bg-paper"
                  >
                    {organizations.map((org) => (
                      <option key={org.id} value={org.id}>
                        {org.name}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="p-3 bg-canvas border-2 border-wire-subtle font-mono text-xs text-ink font-semibold flex items-center justify-between">
                    <span>{organizationName || 'No organization assigned'}</span>
                    <span className="text-[10px] text-ink-muted flex items-center gap-1">
                      <Lock size={12} />
                      BOUND AUTHORITY
                    </span>
                  </div>
                )}
              </div>

              <BrutalistInput
                label="Official Election Title"
                required
                placeholder="e.g., 2026 Institutional General Assembly"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setError('');
                }}
                helperText="Will appear on ballot headers and cryptographic receipt vouchers."
              />

              <div className="space-y-1 text-left">
                <label className="font-mono text-xs uppercase tracking-wider text-ink font-bold block">
                  Electoral Purpose & Manifesto
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Provide explicit instructions, statutory authority, and voting guidelines for electors..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-3 bg-paper text-ink font-sans text-sm md:text-base border-2 border-ink focus:outline-none focus:border-civic-blue transition-all"
                />
              </div>
            </div>

            <div className="pt-6 border-t-2 border-ink flex flex-col sm:flex-row items-center justify-between gap-4">
              <BrutalistButton
                type="button"
                variant="secondary"
                size="md"
                onClick={handleDiscard}
                className="w-full sm:w-auto"
              >
                DISCARD DRAFT
              </BrutalistButton>

              <BrutalistButton
                type="submit"
                variant="civic"
                size="md"
                iconRight={<ArrowRight size={16} />}
                className="w-full sm:w-auto"
                disabled={title.trim().length < 3 || loadingOrgs}
              >
                PROCEED TO VOTING MECHANICS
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
