import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const PlatformSystemHealth = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'query_stats', onClick: () => navigate('/super-admin/metrics') },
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
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#16a34a] animate-pulse"></span>
            <span className="text-[10px] font-bold text-[#16a34a] uppercase tracking-wider">ALL CLUSTERS OPERATIONAL</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary">System Health Telemetry</h1>
          <p className="text-xs md:text-sm text-on-surface-variant">Real-time infrastructure node status & consensus latency</p>
        </div>

        {/* Health Metrics Bento */}
        <div className="grid grid-cols-2 gap-3.5">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">AVERAGE LATENCY</span>
            <p className="text-xl md:text-2xl font-black text-primary mt-1 font-mono">18 ms</p>
            <span className="text-[10px] text-[#16a34a] font-bold">Optimal</span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">UPTIME (30D)</span>
            <p className="text-xl md:text-2xl font-black text-primary mt-1 font-mono">99.999%</p>
            <span className="text-[10px] text-secondary font-bold">Zero Outages</span>
          </div>
        </div>

        {/* Consensus Node List */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-xs md:text-sm text-primary">Validator Nodes</h3>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between items-center border-b border-outline-variant/30 pb-2">
              <div>
                <span className="font-bold text-primary block">Validator Cluster Alpha</span>
                <span className="text-[10px] text-on-surface-variant">US-East (Virginia)</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#dcfce7] text-[#166534]">100% HEALTH</span>
            </div>
            <div className="flex justify-between items-center border-b border-outline-variant/30 pb-2">
              <div>
                <span className="font-bold text-primary block">Validator Cluster Beta</span>
                <span className="text-[10px] text-on-surface-variant">EU-Central (Frankfurt)</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#dcfce7] text-[#166534]">100% HEALTH</span>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <span className="font-bold text-primary block">Validator Cluster Gamma</span>
                <span className="text-[10px] text-on-surface-variant">AP-South (Tokyo)</span>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#dcfce7] text-[#166534]">100% HEALTH</span>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="super-admin" />
    </div>
  );
};
