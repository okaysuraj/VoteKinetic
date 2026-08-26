import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const EditElection = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState<'Candidates' | 'Settings'>('Candidates');

  const candidates = [
    {
      id: 'c1',
      name: 'Dr. Elena Sterling',
      party: 'Independent',
      position: 'City Council - District 4',
      status: 'Verified',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200'
    },
    {
      id: 'c2',
      name: 'Marcus Thorne',
      party: 'Progressive Alliance',
      position: 'City Council - District 4',
      status: 'Verified',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
    }
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop Header */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/admin/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Edit Election Config</h1>
            <p className="text-xs text-on-surface-variant">ID: #{id || 'REF-24-001'} • Status: Scheduled</p>
          </div>
          <button 
            onClick={() => navigate(`/admin/elections/${id || '1'}/add-candidate`)}
            className="px-4 py-2 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary flex items-center gap-1.5 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>Add Candidate</span>
          </button>
        </div>

        {/* Candidate Management List */}
        <div className="space-y-3">
          {candidates.map((candidate) => (
            <div 
              key={candidate.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between shadow-sm"
            >
              <div className="flex items-center gap-3">
                <img src={candidate.avatar} alt={candidate.name} className="w-10 h-10 rounded-lg object-cover border border-outline-variant" />
                <div>
                  <h3 className="font-bold text-xs md:text-sm text-primary">{candidate.name}</h3>
                  <p className="text-[11px] text-on-surface-variant">{candidate.party} • {candidate.position}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => navigate(`/admin/elections/${id || '1'}/edit-candidate/${candidate.id}`)}
                  className="p-1.5 rounded-lg border border-outline-variant hover:bg-surface-container text-on-surface-variant"
                >
                  <span className="material-symbols-outlined text-[18px]">edit</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-3 border-t border-outline-variant">
          <button 
            onClick={() => navigate('/admin/dashboard')}
            className="px-5 py-2.5 border border-outline-variant text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low"
          >
            Return
          </button>
          <button 
            onClick={() => { alert('Changes saved to draft state.'); navigate('/admin/dashboard'); }}
            className="px-6 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary shadow-sm"
          >
            Save Changes
          </button>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
