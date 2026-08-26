import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const TurnoutAnalytics: React.FC = () => {
  const navigate = useNavigate();

  const regions = [
    { district: 'North District', turnout: '72.4%', trend: '↑ +2.4%' },
    { district: 'South Province', turnout: '64.1%', trend: '↓ -0.8%' },
    { district: 'East Capital', turnout: '69.8%', trend: '↑ +1.1%' },
    { district: 'West Territory', turnout: '58.2%', trend: '— stable' }
  ];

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
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/admin/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Turnout Analytics</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Historical comparisons and precinct-level distribution metrics.
          </p>
        </div>

        {/* Regional Breakdown */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-xs md:text-sm text-primary">Precinct Turnout Details</h3>
          <div className="space-y-2.5">
            {regions.map((r, i) => (
              <div key={i} className="flex justify-between items-center text-xs border-b border-outline-variant/30 pb-2">
                <div>
                  <h4 className="font-bold text-primary">{r.district}</h4>
                  <span className="text-[10px] text-on-surface-variant">{r.trend}</span>
                </div>
                <span className="font-mono font-bold text-sm text-secondary">{r.turnout}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
