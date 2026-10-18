import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/organizations';
import { electionApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Plus, Trash2, ArrowLeft, Stamp, ShieldAlert, Users, Calendar, AlertCircle } from 'lucide-react';

export const CreateElection: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [organizations, setOrganizations] = useState<any[]>([]);
  const [loadingOrgs, setLoadingOrgs] = useState(true);

  const [formData, setFormData] = useState({
    organizationId: '',
    title: '',
    description: '',
    type: 'SINGLE_CHOICE',
    startDate: '',
    endDate: '',
  });

  const [candidates, setCandidates] = useState([
    { name: '', bio: '' },
    { name: '', bio: '' }
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrgs = async () => {
      try {
        if (!user) return;
        const res = await organizationApi.list(user);

        setOrganizations(res.organizations || []);
        if (res.organizations?.length > 0) {
          setFormData(f => ({ ...f, organizationId: res.organizations[0].id }));
        }
      } catch (err) {
        console.error('Failed to fetch orgs', err);
      } finally {
        setLoadingOrgs(false);
      }
    };

    fetchOrgs();
  }, [user]);

  const handleAddCandidate = () => {
    setCandidates([...candidates, { name: '', bio: '' }]);
  };

  const handleRemoveCandidate = (index: number) => {
    if (candidates.length <= 2) return;
    setCandidates(candidates.filter((_, i) => i !== index));
  };

  const handleCandidateChange = (index: number, field: string, value: string) => {
    const newCandidates = [...candidates];
    newCandidates[index] = { ...newCandidates[index], [field]: value };
    setCandidates(newCandidates);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      setIsSubmitting(true);
      setError('');

      const validCandidates = candidates.filter(c => c.name.trim() !== '');
      if (validCandidates.length < 2) {
        setError('At least 2 verified candidates are required to initialize a democratic contest.');
        setIsSubmitting(false);
        return;
      }

      await electionApi.create(user, {
        organizationId: formData.organizationId,
        title: formData.title,
        description: formData.description,
        type: formData.type || 'SINGLE_CHOICE',
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
        candidates: validCandidates,
      });

      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || 'Failed to initialize election contract on ledger.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] bg-canvas border border-ink px-2 py-0.5 text-ink uppercase font-bold">
              MULTI-CANDIDATE SUITE
            </span>
            <Link
              to="/admin/create-election/step-1"
              className="font-mono text-xs font-bold text-ink hover:underline"
            >
              [Switch to 6-Step Wizard]
            </Link>
          </div>
        </div>

        {/* Form Card */}
        <CivicCard
          headerPrefix="// IMMUTABLE DOCKET CREATION"
          title="INITIALIZE ELECTORAL MEASURE"
          shadow="lg"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Ballot Instance Parameters
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Establish the public docket, candidate slate, and temporal window for ledger genesis.
                </p>
              </div>
              <StatusStamp status="active" label="LEDGER ACTIVE" />
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-600 p-4 flex items-start gap-3 text-red-900 text-xs">
                <AlertCircle size={18} className="text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-mono font-bold uppercase block">Validation Barrier</span>
                  <p className="font-sans mt-0.5">{error}</p>
                </div>
              </div>
            )}

            {/* Organization Selector */}
            {organizations.length > 0 && (
              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase">
                  Hosting Civic Organization
                </label>
                <select
                  value={formData.organizationId}
                  onChange={(e) => setFormData({ ...formData, organizationId: e.target.value })}
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                >
                  {organizations.map((org) => (
                    <option key={org.id} value={org.id}>
                      {org.name} ({org.slug || 'Civic Authority'})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Title & Description */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase">
                  Official Election Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. 2026 Sovereign Municipal Assembly"
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase">
                  Legal Manifesto & Purpose
                </label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Statutory scope and purpose of this democratic balloting event..."
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-sans text-xs text-ink focus:outline-none focus:bg-paper resize-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase">
                  Voting System / Balloting Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                >
                  <option value="SINGLE_CHOICE">SINGLE CHOICE (Plurality)</option>
                  <option value="MULTI_CHOICE">MULTI CHOICE (Approval / Multiple Picks)</option>
                  <option value="RANKED">RANKED CHOICE (Instant Runoff Voting)</option>
                </select>
              </div>
            </div>

            {/* Temporal Schedule */}
            <div className="border-2 border-ink p-5 bg-paper space-y-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink flex items-center gap-1.5 border-b border-ink/20 pb-2">
                <Calendar size={14} />
                Temporal Acceptance Window (UTC)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-mono text-[11px] font-bold text-ink-muted uppercase">Polls Opening *</label>
                  <input
                    type="datetime-local"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[11px] font-bold text-ink-muted uppercase">Polls Closing *</label>
                  <input
                    type="datetime-local"
                    required
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                  />
                </div>
              </div>
            </div>

            {/* Candidate Slate */}
            <div className="border-2 border-ink p-5 bg-paper space-y-4">
              <div className="flex items-center justify-between border-b border-ink/20 pb-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink flex items-center gap-1.5">
                  <Users size={14} />
                  Nominated Candidate Slate ({candidates.length})
                </span>
                <button
                  type="button"
                  onClick={handleAddCandidate}
                  className="font-mono text-xs font-bold text-ink hover:underline flex items-center gap-1"
                >
                  <Plus size={14} />
                  <span>ADD CANDIDATE</span>
                </button>
              </div>

              <div className="space-y-3">
                {candidates.map((candidate, idx) => (
                  <div key={idx} className="border-2 border-ink p-3 bg-canvas flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                    <div className="w-8 h-8 bg-ink text-paper font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                      #{idx + 1}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-grow w-full">
                      <input
                        type="text"
                        required
                        placeholder="Full Candidate Name"
                        value={candidate.name}
                        onChange={(e) => handleCandidateChange(idx, 'name', e.target.value)}
                        className="bg-paper border-2 border-ink p-2 font-mono text-xs font-bold text-ink focus:outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Party Affiliation / Bio"
                        value={candidate.bio}
                        onChange={(e) => handleCandidateChange(idx, 'bio', e.target.value)}
                        className="bg-paper border-2 border-ink p-2 font-sans text-xs text-ink focus:outline-none"
                      />
                    </div>
                    {candidates.length > 2 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveCandidate(idx)}
                        className="p-2 border-2 border-transparent hover:border-ink hover:text-red-600 transition-colors"
                        title="Remove candidate"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Immutability Notice */}
            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldAlert size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">Genesis Ratification Guarantee</span>
                <p className="font-sans text-ink-secondary">
                  Upon deployment, this docket will be signed by your authority session and broadcast to all validator nodes. Candidate positions cannot be removed once the genesis block window activates.
                </p>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <BrutalistButton
                type="submit"
                variant="primary"
                fullWidth
                disabled={isSubmitting}
                icon={<Stamp size={18} />}
              >
                {isSubmitting ? 'SIGNING & DEPLOYING TO LEDGER...' : 'DEPLOY & SIGN ELECTION INSTANCE'}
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
