import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const LiveTurnout = () => {
  const navigate = useNavigate();

  const districts = [
    { name: 'North Sector A', rate: '84.2%' },
    { name: 'Eastern Marches', rate: '79.1%' },
    { name: 'Metro-South', rate: '76.8%' },
    { name: 'Lake District', rate: '71.5%' },
    { name: 'Highland Center', rate: '68.3%' }
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'analytics', onClick: () => navigate('/admin/turnout/analytics') },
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
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#dc2626] animate-pulse"></span>
            <span className="text-[10px] font-bold text-[#dc2626] uppercase tracking-wider">LIVE PARTICIPATION</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary">Turnout Telemetry</h1>
          <p className="text-xs text-on-surface-variant">Real-time tracking of verified voter turnout</p>
        </div>

        {/* Big Turnout Card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">TOTAL VOTES CAST</span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl md:text-4xl font-black text-primary">1,248,399</span>
            <span className="text-xs font-bold text-[#16a34a]">+4.2% vs 2020</span>
          </div>

          <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
            <div className="bg-primary h-full w-[73%] rounded-full"></div>
          </div>
          <p className="text-xs text-on-surface-variant font-medium">Overall Turnout Rate: <strong>73.4%</strong></p>
        </div>

        {/* District Breakdown */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-xs md:text-sm text-primary">Participation by Sector</h3>
          <div className="space-y-2.5">
            {districts.map((d, i) => (
              <div key={i} className="flex justify-between items-center text-xs border-b border-outline-variant/30 pb-2">
                <span className="text-on-surface font-medium">{d.name}</span>
                <span className="font-bold text-primary font-mono">{d.rate}</span>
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
