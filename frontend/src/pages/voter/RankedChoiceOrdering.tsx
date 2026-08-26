import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const RankedChoiceOrdering = () => {
  const navigate = useNavigate();
  const { electionId } = useParams();

  const [candidates, setCandidates] = useState([
    {
      id: 'c1',
      name: 'Dr. Helena Vance',
      party: 'Infrastructure & Digital Rights Party',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOkU0Narv568KH78RaXjwU6-UmtnNxXofUX3UymoBbGujBGlLhO2y4RuV_ap9ZThsen1CXgUyILhJclLgefSgpQSnRr50kdM6MkPTGTZyQ6miZ_mSMpBXkGV3MlzusnPigRhs4PtROkq6DuXm_Hfiic2CKQ303IgbjjCpPKLrbxV_I7JnUVHsZNVzgzYbtaV4poNPD5DZ55ONwzccdVs_8QwlSQna6qGrTVSSeyF-Ry_CdEGml-F97Fg'
    },
    {
      id: 'c2',
      name: 'Marcus Thorne',
      party: 'Liberty Front',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4Hjbn0kaDSEgTUUJsVjPRltJ3adqfQHEJuY9Wy3uYOTSMx2VNumsHzqSFLUeh2Bvuz-49iuOgEW2Dej0bY8O_BXO2UI8qQ97dEUssf2arGdiqwHqk7N-wonQC9YUOKyxj2k41XJrJ8W2Q7tBKPTCT4G6jcOJ2OpQ-P8u89JvG6rftqIYfdkuAsuQKo5GRg3le-BOzNr5Mvo8GT75_q6aQdkMsZsol3vItNZUbuKi7RCaphKOb5fxxXQ'
    },
    {
      id: 'c3',
      name: 'Dr. Julian Thorne',
      party: 'Progressive Alliance',
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyZuYOYW_STF8huq_ozyWDjbMgO_TI1JsEzbnxX4MelZIvkqhmEylc9uKEjLOXbVdR0KUwytg3-uuaDih-QldNglM562zHBgG9Winoz2QWuXMc72padR3ZTRdOkknyCyrph3kenNGjffuZPmzubAnqm__aIzm5Usa9O4PoLoe-MnRVkhf7Euv8KheqXYX-qbiR_42TCEpkp8pSOGrq4llbvPBoQ1CmP0K23dAgzkzuuOH0qAO_LrztLA'
    }
  ]);

  const moveUp = (index: number) => {
    if (index === 0) return;
    const newCandidates = [...candidates];
    const temp = newCandidates[index - 1];
    newCandidates[index - 1] = newCandidates[index];
    newCandidates[index] = temp;
    setCandidates(newCandidates);
  };

  const moveDown = (index: number) => {
    if (index === candidates.length - 1) return;
    const newCandidates = [...candidates];
    const temp = newCandidates[index + 1];
    newCandidates[index + 1] = newCandidates[index];
    newCandidates[index] = temp;
    setCandidates(newCandidates);
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-headline-md font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-primary">account_circle</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <div className="flex justify-between items-end mb-2">
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Rank Your Choices</h1>
            <span className="text-xs font-bold text-on-surface-variant">Step 2 of 3</span>
          </div>
          <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden mb-3">
            <div className="w-2/3 h-full bg-secondary rounded-full"></div>
          </div>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Order the candidates according to your preference. Your highest choice should be Rank 1.
          </p>
        </div>

        {/* Candidate Order List */}
        <div className="space-y-3">
          {candidates.map((candidate, idx) => {
            const isFirst = idx === 0;
            return (
              <div 
                key={candidate.id}
                className={`bg-surface-container-lowest border rounded-xl p-3.5 md:p-4 flex items-center justify-between shadow-sm transition-all ${
                  isFirst ? 'border-2 border-primary' : 'border-outline-variant'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${
                    isFirst ? 'bg-primary text-white' : 'bg-surface-container text-on-surface-variant'
                  }`}>
                    {idx + 1}
                  </div>
                  <div className="w-12 h-12 rounded-lg overflow-hidden border border-outline-variant shrink-0">
                    <img className="w-full h-full object-cover" src={candidate.imageUrl} alt={candidate.name} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xs md:text-sm text-on-surface">{candidate.name}</h3>
                    <p className="text-[11px] text-on-surface-variant">{candidate.party}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => moveUp(idx)}
                    disabled={idx === 0}
                    className="p-1.5 rounded-lg border border-outline-variant hover:bg-surface-container disabled:opacity-30"
                  >
                    <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
                  </button>
                  <button 
                    onClick={() => moveDown(idx)}
                    disabled={idx === candidates.length - 1}
                    className="p-1.5 rounded-lg border border-outline-variant hover:bg-surface-container disabled:opacity-30"
                  >
                    <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Button */}
        <button 
          onClick={() => navigate(`/voter/review/${electionId || '1'}`, { state: { candidate: candidates[0] } })}
          className="w-full h-12 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md"
        >
          <span>Continue with Ranked Ballot</span>
          <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </button>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
