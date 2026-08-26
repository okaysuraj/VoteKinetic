import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { electionApi } from '../api/client';
import { MobileTopBar } from '../components/MobileTopBar';
import { MobileBottomNav } from '../components/MobileBottomNav';

export const Ballot: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
  const [election, setElection] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && id) {
      electionApi.getById(user, id)
        .then(res => setElection(res.election))
        .catch(err => console.error('Failed to fetch election', err))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [id, user]);

  const defaultCandidates = [
    {
      id: 'c1',
      name: 'Dr. Julian Thorne',
      party: 'Progressive Alliance',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyZuYOYW_STF8huq_ozyWDjbMgO_TI1JsEzbnxX4MelZIvkqhmEylc9uKEjLOXbVdR0KUwytg3-uuaDih-QldNglM562zHBgG9Winoz2QWuXMc72padR3ZTRdOkknyCyrph3kenNGjffuZPmzubAnqm__aIzm5Usa9O4PoLoe-MnRVkhf7Euv8KheqXYX-qbiR_42TCEpkp8pSOGrq4llbvPBoQ1CmP0K23dAgzkzuuOH0qAO_LrztLA'
    },
    {
      id: 'c2',
      name: 'Helena Vane',
      party: 'Unity Coalition',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-3wGqzsDWI5GybO6gEDAT3fKnCk6nCaoNcuRC-KqP6Y_E66uDBujuUpQ1tKPEoeEy1m0cF3MNVPlziEVqzstZTXi2Gxb6wdsKggxuSZFZLlXQljqM-Hc0vb7maO2Cf6IlD1EqzPFDPyT3F-8nxMV9aagQ_m-0qOj1K5s3rKI4-nHYS2zXy0pK6ZxTUmZ-xh5cQcdK1I6957Ik5MkzXQ1OLsftMN6aF8sVZsC8wWjY9woJxh1_hbq8-A'
    },
    {
      id: 'c3',
      name: 'Marcus Sterling',
      party: 'Liberty Front',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4Hjbn0kaDSEgTUUJsVjPRltJ3adqfQHEJuY9Wy3uYOTSMx2VNumsHzqSFLUeh2Bvuz-49iuOgEW2Dej0bY8O_BXO2UI8qQ97dEUssf2arGdiqwHqk7N-wonQC9YUOKyxj2k41XJrJ8W2Q7tBKPTCT4G6jcOJ2OpQ-P8u89JvG6rftqIYfdkuAsuQKo5GRg3le-BOzNr5Mvo8GT75_q6aQdkMsZsol3vItNZUbuKi7RCaphKOb5fxxXQ'
    },
    {
      id: 'c4',
      name: 'Aisha Okafor',
      party: 'Technocratic Union',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAQH5TiLmK35DacV3d_lrJfW--RNqpefz91HTHbJ1d7CFXMNbjoi5Tvqy-ac_TvGSim14sm4CDXwQFGo15j0xvyH04D4E1ShirmLuAP_9AajhDIimID6an0tWs925nSWx_0apzhLOgXg4kAhsAFjWeZyAlaAl6WCZQkmXyG6AT9YTOrq6bbK6gIQ76pNJeJkr_evU9Dd5-12ESqPpzCsBptvnZUxU42hPT9YdmVUQ_51_pycdNddib8pw'
    }
  ];

  const candidates = (election?.candidates && election.candidates.length > 0) ? election.candidates : defaultCandidates;

  const handleContinue = () => {
    if (selectedCandidate) {
      navigate(`/voter/review/${id || 'election-1'}`, { state: { candidate: selectedCandidate, election: election || { title: 'Presidential Candidates' } } });
    }
  };

  const handleCancel = () => {
    navigate('/voter/elections');
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'help_outline', onClick: () => alert('Ballot assistance instructions.') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="w-full top-0 bg-surface border-b border-outline-variant z-50 sticky hidden md:block">
        <div className="flex justify-between items-center w-full px-6 md:px-10 py-4 max-w-[1440px] mx-auto">
          <div className="text-headline-md font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/dashboard')}>
            VOTEKINETIC
          </div>
          <nav className="flex gap-8 items-center text-sm font-medium">
            <Link to="/dashboard" className="text-on-surface-variant hover:text-primary transition-colors">Dashboard</Link>
            <Link to="/voter/elections" className="text-secondary border-b-2 border-secondary pb-1 font-semibold">Ballots</Link>
            <Link to="/voter/profile" className="text-on-surface-variant hover:text-primary transition-colors">Profile</Link>
          </nav>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">account_circle</button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        {/* Progress Indicator */}
        <div>
          <div className="flex justify-between items-end mb-2">
            <span className="font-bold text-xs md:text-sm text-secondary">Step 1 of 3</span>
            <span className="text-xs text-on-surface-variant">Candidate Selection</span>
          </div>
          <div className="h-1.5 w-full bg-surface-container-high rounded-full overflow-hidden">
            <div className="h-full bg-secondary w-1/3 transition-all duration-500 rounded-full"></div>
          </div>
        </div>

        {/* Instructional Header */}
        <section>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1.5">
            {election?.title || 'Presidential Candidates'}
          </h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Select one candidate to continue. Review the information carefully before making your final selection.
          </p>
        </section>

        {/* Candidate List (Ballot) */}
        <div className="space-y-3 md:space-y-4">
          {candidates.map((candidate: any) => {
            const isSelected = selectedCandidate?.id === candidate.id;
            return (
              <div 
                key={candidate.id}
                onClick={() => setSelectedCandidate(candidate)}
                className={`group relative flex items-center p-3.5 md:p-4 bg-surface-container-lowest border rounded-xl cursor-pointer transition-all shadow-sm ${
                  isSelected ? 'border-2 border-primary bg-secondary-container/10' : 'border-outline-variant hover:border-secondary'
                }`}
              >
                <div className="flex-shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-lg overflow-hidden border border-outline-variant mr-3 md:mr-4">
                  <img 
                    className="w-full h-full object-cover" 
                    src={candidate.imageUrl} 
                    alt={candidate.name}
                  />
                </div>
                <div className="flex-grow">
                  <h3 className="text-sm md:text-base font-bold text-on-surface">{candidate.name}</h3>
                  <p className="text-xs font-semibold text-secondary">{candidate.party}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(`/voter/candidate/${candidate.id || 'c1'}`);
                    }}
                    className="p-1.5 text-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface-container"
                    title="Candidate Information"
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[20px]">info</span>
                  </button>
                  <div className={`w-10 h-10 md:w-11 md:h-11 rounded-full border-2 flex items-center justify-center transition-all ${
                    isSelected ? 'bg-primary border-primary text-white' : 'border-outline-variant'
                  }`}>
                    {isSelected && <span className="material-symbols-outlined text-white text-[20px]" style={{ fontVariationSettings: "'wght' 700" }}>check</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Footer */}
        <div className="mt-4 flex flex-col md:flex-row items-center justify-between gap-3 border-t border-outline-variant pt-4">
          <button 
            onClick={handleCancel}
            className="w-full md:w-auto px-6 py-3 rounded-lg border border-outline-variant text-on-surface font-bold text-xs md:text-sm hover:bg-surface-container-low transition-colors"
          >
            Cancel Ballot
          </button>
          <button 
            onClick={handleContinue}
            disabled={!selectedCandidate}
            className={`w-full md:w-auto px-10 py-3 rounded-lg font-bold text-xs md:text-sm transition-all flex items-center justify-center gap-2 shadow-md ${
              selectedCandidate 
                ? 'bg-primary text-white hover:bg-secondary active:scale-95' 
                : 'bg-surface-container-high text-on-surface-variant opacity-50 cursor-not-allowed'
            }`}
          >
            <span>Continue to Review</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
