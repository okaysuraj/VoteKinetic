import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const OrganizationSelection = () => {
  const navigate = useNavigate();

  const orgs = [
    { id: '1', name: 'Federal Democratic Council', role: 'Super Admin', elections: 12 },
    { id: '2', name: 'State Board of Elections', role: 'Election Admin', elections: 4 },
    { id: '3', name: 'Municipal District 4', role: 'Auditor', elections: 2 }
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
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-primary">account_circle</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Select Organization Workspace</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Switch between authorized institutional environments and governance roles.
          </p>
        </div>

        {/* Workspace Cards */}
        <div className="space-y-3">
          {orgs.map((o) => (
            <div 
              key={o.id}
              onClick={() => navigate(`/admin/organizations/${o.id}/overview`)}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm hover:border-primary transition-all cursor-pointer flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-base shrink-0">
                  <span className="material-symbols-outlined text-[24px]">corporate_fare</span>
                </div>
                <div>
                  <h3 className="font-bold text-sm md:text-base text-primary">{o.name}</h3>
                  <p className="text-xs text-on-surface-variant">{o.role} • {o.elections} active elections</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant">arrow_forward</span>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
