import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const OrganizationMembers = () => {
  const navigate = useNavigate();

  const members = [
    {
      name: 'Arjun Jayakrishnan',
      email: 'arjun.j@votekinetic.gov',
      role: 'Admin',
      status: 'Active'
    },
    {
      name: 'Sarah Lindholm',
      email: 's.lindholm@it-ops.io',
      role: 'Moderator',
      status: 'Active'
    },
    {
      name: 'Elena Lopez',
      email: 'elena.l@reg-compliance.gov',
      role: 'Moderator',
      status: 'Active'
    }
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'person_add', onClick: () => alert('Invite member modal') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate(-1)} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Team Members</h1>
            <p className="text-xs text-on-surface-variant">Manage organization personnel and role permissions</p>
          </div>
          <button 
            onClick={() => alert('Invite member modal')}
            className="w-full sm:w-auto px-4 py-2 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary flex items-center justify-center gap-1.5 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">person_add</span>
            <span>Invite Member</span>
          </button>
        </div>

        {/* Member Cards */}
        <div className="space-y-3">
          {members.map((m, idx) => (
            <div key={idx} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-container/20 text-secondary font-bold text-xs flex items-center justify-center">
                  {m.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3 className="font-bold text-xs md:text-sm text-primary">{m.name}</h3>
                  <p className="text-[11px] text-on-surface-variant">{m.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-surface-container text-on-surface-variant">
                  {m.role}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#dcfce7] text-[#166534]">
                  {m.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
