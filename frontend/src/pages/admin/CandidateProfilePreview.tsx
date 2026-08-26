import { useNavigate, useParams } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const CandidateProfilePreview = () => {
  const navigate = useNavigate();
  const { id, candidateId } = useParams();

  const profile = {
    name: 'Sarah Jenkins',
    title: 'City Council Representative',
    district: 'District 4, Metropolitan',
    party: 'Democratic Party',
    ballotId: '#CAND - 8492A',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600'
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
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Candidate Profile Preview</h1>
          <p className="text-xs text-on-surface-variant">Official Ballot Card Preview for Voters</p>
        </div>

        {/* Candidate Preview Card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
          <div className="flex flex-col sm:flex-row">
            <div className="w-full sm:w-1/3 aspect-square bg-surface-container">
              <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-5 flex-grow space-y-2">
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-wider">
                {profile.party}
              </span>
              <h2 className="text-xl font-bold text-primary">{profile.name}</h2>
              <p className="text-xs text-on-surface-variant">{profile.title} • {profile.district}</p>
              <p className="font-mono text-[11px] text-secondary font-bold pt-2">{profile.ballotId}</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between items-center pt-2">
          <button 
            type="button" 
            onClick={() => navigate(-1)}
            className="px-5 py-2.5 border border-outline-variant text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low"
          >
            Back to Registry
          </button>
          <button 
            type="button" 
            onClick={() => { alert('Candidate verified for ballot publishing.'); navigate(-1); }}
            className="px-6 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary shadow-md"
          >
            Confirm & Approve
          </button>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
