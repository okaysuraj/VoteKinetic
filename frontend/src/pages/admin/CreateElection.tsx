import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { organizationApi, electionApi } from '../../api/client';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const CreateElection: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [organizations, setOrganizations] = useState<any[]>([]);
  const [loadingOrgs, setLoadingOrgs] = useState(true);

  const [formData, setFormData] = useState({
    organizationId: '',
    title: '',
    description: '',
    startDate: '',
    endDate: '',
  });

  const [candidates, setCandidates] = useState([{ name: '', bio: '' }]);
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
        console.error("Failed to fetch orgs", err);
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
        setError('Please provide at least 2 candidates');
        setIsSubmitting(false);
        return;
      }

      await electionApi.create(user, {
        organizationId: formData.organizationId,
        title: formData.title,
        description: formData.description,
        startDate: new Date(formData.startDate).toISOString(),
        endDate: new Date(formData.endDate).toISOString(),
        candidates: validCandidates,
      });

      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(err.message || 'Failed to create election');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'close', onClick: () => navigate('/admin/dashboard') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/admin/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-10 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Create New Election</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Fill out the parameters below to launch a cryptographically secured ballot.
          </p>
        </div>

        {error && <p className="text-error text-xs font-semibold">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-primary">Election Title *</label>
              <input 
                type="text" 
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. 2024 Presidential Election"
                className="w-full px-3 py-2.5 bg-white border border-outline-variant rounded-lg text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-primary">Description</label>
              <textarea 
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Overview of the election event..."
                className="w-full px-3 py-2.5 bg-white border border-outline-variant rounded-lg text-xs resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-primary">Start Date & Time</label>
                <input 
                  type="datetime-local" 
                  required
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-outline-variant rounded-lg text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-primary">End Date & Time</label>
                <input 
                  type="datetime-local" 
                  required
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-outline-variant rounded-lg text-xs"
                />
              </div>
            </div>
          </div>

          {/* Candidates */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-xs md:text-sm text-primary">Registered Candidates</h3>
              <button 
                type="button" 
                onClick={handleAddCandidate}
                className="text-secondary font-bold text-xs hover:underline flex items-center gap-1"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
                Add Candidate
              </button>
            </div>

            {candidates.map((candidate, idx) => (
              <div key={idx} className="flex gap-2 items-center">
                <input 
                  type="text" 
                  required
                  placeholder={`Candidate #${idx + 1} Name`}
                  value={candidate.name}
                  onChange={(e) => handleCandidateChange(idx, 'name', e.target.value)}
                  className="flex-grow px-3 py-2 bg-white border border-outline-variant rounded-lg text-xs"
                />
                {candidates.length > 2 && (
                  <button 
                    type="button" 
                    onClick={() => handleRemoveCandidate(idx)}
                    className="p-1 text-on-surface-variant hover:text-error"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                )}
              </div>
            ))}
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full h-12 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary transition-all shadow-md disabled:opacity-50"
          >
            {isSubmitting ? 'Deploying to Ledger...' : 'Deploy Election Instance'}
          </button>
        </form>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
