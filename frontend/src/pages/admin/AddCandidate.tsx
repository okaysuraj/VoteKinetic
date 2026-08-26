import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const AddCandidate = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [fullName, setFullName] = useState('');
  const [party, setParty] = useState('');
  const [bio, setBio] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Candidate profile enrolled.');
    navigate(id ? `/admin/elections/${id}/candidates` : '/admin/candidates');
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'close', onClick: () => navigate(-1) },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate(-1)} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Add Candidate</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Register a new candidate profile on the ballot instance.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-primary">Full Name *</label>
              <input 
                type="text" 
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Dr. Julian Thorne"
                className="w-full px-3.5 py-2.5 bg-white border border-outline-variant rounded-lg text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-primary">Party / Affiliation *</label>
              <input 
                type="text" 
                required
                value={party}
                onChange={(e) => setParty(e.target.value)}
                placeholder="e.g. Progressive Alliance"
                className="w-full px-3.5 py-2.5 bg-white border border-outline-variant rounded-lg text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-primary">Manifesto / Platform Summary</label>
              <textarea 
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Candidate platform overview..."
                className="w-full px-3.5 py-2.5 bg-white border border-outline-variant rounded-lg text-xs resize-none"
              />
            </div>
          </div>

          <div className="flex justify-between items-center pt-2">
            <button 
              type="button" 
              onClick={() => navigate(-1)}
              className="px-5 py-2.5 border border-outline-variant text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-6 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary transition-all shadow-md"
            >
              Enroll Candidate
            </button>
          </div>
        </form>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
