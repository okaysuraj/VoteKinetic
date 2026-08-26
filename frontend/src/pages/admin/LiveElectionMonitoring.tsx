import React, { useState } from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const LiveElectionMonitoring = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'query_stats', onClick: () => navigate(`/admin/elections/${id || '1'}/results`) },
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
        <div className="flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#16a34a] animate-pulse"></span>
              <span className="text-[10px] font-bold text-[#16a34a] uppercase tracking-wider">LIVE TELEMETRY</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Live Monitoring</h1>
          </div>
          <button 
            onClick={() => navigate(`/admin/elections/${id || '1'}/turnout`)}
            className="px-3.5 py-2 border border-outline-variant rounded-lg text-xs font-bold text-primary hover:bg-surface-container flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">bar_chart</span>
            <span>Turnout</span>
          </button>
        </div>

        {/* Live Metrics Bento */}
        <div className="grid grid-cols-2 gap-3.5">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">TOTAL CAST</span>
            <p className="text-xl md:text-2xl font-black text-primary mt-1">428,910</p>
            <span className="text-[10px] text-[#16a34a] font-bold">+1,240 / min</span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">ACTIVE NODES</span>
            <p className="text-xl md:text-2xl font-black text-primary mt-1">128 / 128</p>
            <span className="text-[10px] text-secondary font-bold">100% Quorum</span>
          </div>
        </div>

        {/* Real-time Event Log */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-xs md:text-sm text-primary">Consensus Stream</h3>
          <div className="space-y-2 text-xs font-mono">
            <div className="flex justify-between text-[11px] border-b border-outline-variant/30 pb-2">
              <span className="text-on-surface-variant">14:42:01</span>
              <span className="text-[#16a34a] font-bold">Block #48291 Sealed</span>
              <span className="text-secondary">0x8a2f...390e</span>
            </div>
            <div className="flex justify-between text-[11px] border-b border-outline-variant/30 pb-2">
              <span className="text-on-surface-variant">14:41:55</span>
              <span className="text-[#16a34a] font-bold">Batch 8,290 Verified</span>
              <span className="text-secondary">0x1c4d...88b1</span>
            </div>
            <div className="flex justify-between text-[11px]">
              <span className="text-on-surface-variant">14:41:40</span>
              <span className="text-[#16a34a] font-bold">ZKP Proof Validated</span>
              <span className="text-secondary">0x992b...fa32</span>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
