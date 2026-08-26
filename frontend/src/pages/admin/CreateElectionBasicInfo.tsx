import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const CreateElectionBasicInfo = () => {
  const navigate = useNavigate();
  const [orgName] = useState('Global Democratic Initiative');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/admin/create-election/step-2');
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
          <button 
            onClick={() => navigate('/admin/dashboard')}
            className="flex items-center gap-2 text-xs font-semibold text-on-surface-variant hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
            <span>Cancel Creation</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-10 flex flex-col gap-6 mobile-page">
        {/* Step Header */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-2xl md:text-3xl font-bold text-primary">New Election</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold uppercase tracking-wider">
              STEP 1 OF 6
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden mb-2">
            <div className="bg-primary h-full w-1/6 rounded-full"></div>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 md:p-8 shadow-sm space-y-5">
          <div>
            <h2 className="text-lg md:text-xl font-bold text-primary mb-1">Basic Information</h2>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Define the core identity of this election event. These details will be visible to all verified voters.
            </p>
          </div>

          <form onSubmit={handleNext} className="space-y-4">
            {/* Organization Name */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-xs font-bold text-primary">
                <span>Organization Name</span>
                <span className="material-symbols-outlined text-[14px] text-outline">lock</span>
              </label>
              <input 
                type="text" 
                value={orgName} 
                disabled 
                className="w-full px-3.5 py-2.5 bg-surface-container border border-outline-variant rounded-lg text-xs font-medium text-on-surface cursor-not-allowed"
              />
            </div>

            {/* Election Title */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-primary">
                Election Title <span className="text-error">*</span>
              </label>
              <input 
                type="text" 
                placeholder="e.g., 2024 Board of Directors Election" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 bg-white border border-outline-variant rounded-lg text-xs text-primary focus:outline-none focus:border-primary"
              />
            </div>

            {/* Election Description */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-primary">
                Description & Manifesto Summary
              </label>
              <textarea 
                rows={4}
                placeholder="Provide context and summary regarding this vote..." 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-outline-variant rounded-lg text-xs text-primary focus:outline-none focus:border-primary resize-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-3 pt-3 border-t border-outline-variant">
              <button 
                type="submit" 
                className="w-full sm:w-auto px-8 py-3 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary active:scale-95 transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <span>Continue to Voting Type</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
