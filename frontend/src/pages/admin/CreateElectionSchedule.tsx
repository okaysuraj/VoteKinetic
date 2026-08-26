import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const CreateElectionSchedule = () => {
  const navigate = useNavigate();
  const [startDate, setStartDate] = useState('2024-11-05');
  const [startTime, setStartTime] = useState('08:00');
  const [endDate, setEndDate] = useState('2024-11-06');
  const [endTime, setEndTime] = useState('20:00');

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/admin/create-election/step-4');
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
        {/* Step Header */}
        <div>
          <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-on-surface-variant mb-1">
            <span className="text-secondary">STEP 3 OF 6</span>
            <span>Timeline & Schedule</span>
          </div>

          <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden mb-4">
            <div className="bg-primary h-full w-1/2 rounded-full"></div>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Timeline Configuration</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Define the exact cryptographic window for ballot acceptance.
          </p>
        </div>

        {/* Schedule Form */}
        <form onSubmit={handleNext} className="space-y-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-primary">Start Date & Time</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input 
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-outline-variant rounded-lg text-xs font-mono text-primary"
                />
                <input 
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-outline-variant rounded-lg text-xs font-mono text-primary"
                />
              </div>
            </div>

            <div className="space-y-2 border-t border-outline-variant/40 pt-3">
              <label className="text-xs font-bold text-primary">End Date & Time</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input 
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-outline-variant rounded-lg text-xs font-mono text-primary"
                />
                <input 
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full px-3 py-2.5 bg-white border border-outline-variant rounded-lg text-xs font-mono text-primary"
                />
              </div>
            </div>
          </div>

          {/* Bottom Buttons */}
          <div className="flex justify-between items-center pt-2">
            <button 
              type="button" 
              onClick={() => navigate('/admin/create-election/step-2')}
              className="px-5 py-2.5 border border-outline-variant bg-white text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low transition-colors"
            >
              Back
            </button>
            <button 
              type="submit" 
              className="px-6 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary active:scale-95 transition-all flex items-center gap-1.5 shadow-sm"
            >
              <span>Next: Eligibility</span>
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </form>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
