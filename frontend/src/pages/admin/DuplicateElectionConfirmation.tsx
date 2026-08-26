import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const DuplicateElectionConfirmation = () => {
  const navigate = useNavigate();
  const [newTitle, setNewTitle] = useState('Copy of 2024 National General Assembly');

  const handleDuplicate = () => {
    alert(`Created duplicate election: "${newTitle}"`);
    navigate('/admin/dashboard');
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
      <main className="flex-grow flex items-center justify-center px-4 py-8 md:py-12 mobile-page">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 max-w-[480px] w-full shadow-sm space-y-5">
          {/* Top Icon */}
          <div className="flex justify-center">
            <div className="w-12 h-12 rounded-xl bg-secondary-container/20 text-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]">content_copy</span>
            </div>
          </div>

          {/* Title & Subtitle */}
          <div className="text-center space-y-1">
            <h1 className="text-xl md:text-2xl font-bold text-primary">Duplicate Election</h1>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Create a clone of the election template, candidates, and ballot configurations.
            </p>
          </div>

          {/* Input Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-primary">New Election Title</label>
            <input 
              type="text" 
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-outline-variant rounded-lg text-xs text-primary focus:outline-none focus:border-primary"
            />
          </div>

          {/* Actions */}
          <div className="space-y-2 pt-2">
            <button 
              onClick={handleDuplicate}
              className="w-full h-11 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Confirm & Clone</span>
              <span className="material-symbols-outlined text-[16px]">content_copy</span>
            </button>
            <button 
              onClick={() => navigate('/admin/dashboard')}
              className="w-full h-10 bg-white border border-outline-variant text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
