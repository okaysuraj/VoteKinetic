import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const CreateElectionVotingType = () => {
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState('ranked_choice');

  const votingTypes = [
    {
      id: 'plurality',
      name: 'Plurality (FPTP)',
      icon: 'how_to_vote',
      description: 'First-Past-The-Post. Voters select a single candidate. The candidate with the most total votes wins.'
    },
    {
      id: 'ranked_choice',
      name: 'Ranked Choice',
      icon: 'format_list_numbered',
      description: 'Instant-runoff voting. Voters rank candidates in order of preference.'
    },
    {
      id: 'approval',
      name: 'Approval Voting',
      icon: 'checklist',
      description: 'Voters may vote for any number of candidates they find acceptable.'
    },
    {
      id: 'referendum',
      name: 'Referendum / Measure',
      icon: 'assignment',
      description: 'Binary or multi-option policy questions rather than candidate selection.'
    }
  ];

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
          <div className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant">
            <span className="material-symbols-outlined text-[18px]">lock</span>
            <span>Secure Configuration Session</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-10 flex flex-col gap-6 mobile-page">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-secondary mb-1 block">
            STEP 2 OF 6
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-2">Select Voting Type</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Choose the mathematical model that will determine how votes are counted and tabulated.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {votingTypes.map((type) => {
            const isSelected = selectedType === type.id;
            return (
              <div 
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between min-h-[140px] ${
                  isSelected 
                    ? 'border-2 border-primary bg-secondary-container/10 shadow-sm' 
                    : 'border-outline-variant bg-surface-container-lowest hover:border-secondary'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${isSelected ? 'bg-primary text-white' : 'bg-surface-container text-primary'}`}>
                    <span className="material-symbols-outlined text-[18px]">{type.icon}</span>
                  </div>
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${isSelected ? 'bg-primary text-white' : 'border border-outline-variant'}`}>
                    {isSelected && <span className="material-symbols-outlined text-[14px]">check</span>}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs md:text-sm font-bold text-primary mb-1">{type.name}</h3>
                  <p className="text-[11px] text-on-surface-variant leading-relaxed">{type.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Buttons */}
        <div className="flex justify-between items-center pt-2 border-t border-outline-variant">
          <button 
            type="button" 
            onClick={() => navigate('/admin/create-election/step-1')}
            className="px-5 py-2.5 border border-outline-variant bg-white text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low transition-colors"
          >
            Back
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/admin/create-election/step-3')}
            className="px-6 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary active:scale-95 transition-all flex items-center gap-1.5 shadow-sm"
          >
            <span>Next: Schedule</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
