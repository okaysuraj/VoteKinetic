import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ComplianceDataRetention = () => {
  const navigate = useNavigate();
  const [selectedStandard, setSelectedStandard] = useState('VVSG 2.0');
  const [retentionYears, setRetentionYears] = useState(7);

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
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/super-admin')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/super-admin')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Compliance & Retention</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Configure legal data retention windows and statutory audit requirements.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-primary">Compliance Standard</label>
            <select 
              value={selectedStandard}
              onChange={(e) => setSelectedStandard(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-outline-variant rounded-lg text-xs font-medium"
            >
              <option>VVSG 2.0 (Federal Voluntary Voting System Guidelines)</option>
              <option>GDPR Article 9 (Special Category Data Compliance)</option>
              <option>SOC 2 Type II Statutory Archive</option>
            </select>
          </div>

          <div className="space-y-1.5 border-t border-outline-variant/40 pt-3">
            <label className="text-xs font-bold text-primary">Immutable WORM Retention Period</label>
            <div className="flex items-center gap-3">
              <input 
                type="range"
                min="1"
                max="25"
                value={retentionYears}
                onChange={(e) => setRetentionYears(Number(e.target.value))}
                className="flex-grow accent-primary"
              />
              <span className="font-mono text-sm font-bold text-primary w-16 text-right">{retentionYears} Years</span>
            </div>
          </div>
        </div>

        <button 
          onClick={() => alert('Compliance policies committed.')}
          className="w-full h-12 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary active:scale-[0.98] transition-all shadow-md"
        >
          Save Compliance Policy
        </button>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="super-admin" />
    </div>
  );
};
