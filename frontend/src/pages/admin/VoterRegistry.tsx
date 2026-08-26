import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const VoterRegistry = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const voters = [
    {
      id: 'VK-8472-91A',
      name: 'Sarah Jenkins',
      district: 'District 4 - North',
      registrationDate: '2023-10-14',
      status: 'Verified'
    },
    {
      id: 'VK-3921-44B',
      name: 'Michael Chen',
      district: 'District 2 - Central',
      registrationDate: '2024-01-22',
      status: 'Pending'
    },
    {
      id: 'VK-9932-12A',
      name: 'Emily Watson',
      district: 'District 1 - West',
      registrationDate: '2024-02-10',
      status: 'Verified'
    }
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
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/admin/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Voter Registry</h1>
            <p className="text-xs text-on-surface-variant">Validated Citizen Directory & Credentials</p>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button 
              onClick={() => navigate('/admin/voters/import')}
              className="w-1/2 sm:w-auto px-3.5 py-2 border border-outline-variant text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low flex items-center justify-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">upload_file</span>
              <span>Import CSV</span>
            </button>
            <button 
              onClick={() => navigate('/admin/voters/manual-add')}
              className="w-1/2 sm:w-auto px-4 py-2 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">person_add</span>
              <span>Add Voter</span>
            </button>
          </div>
        </div>

        {/* Voter Cards */}
        <div className="space-y-3">
          {voters.map((voter) => (
            <div 
              key={voter.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between shadow-sm hover:border-primary transition-all"
            >
              <div>
                <h3 className="font-bold text-xs md:text-sm text-primary">{voter.name}</h3>
                <p className="text-[11px] text-on-surface-variant">{voter.district} • Reg: {voter.registrationDate}</p>
                <code className="font-mono text-[10px] text-secondary">{voter.id}</code>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  voter.status === 'Verified' ? 'bg-[#dcfce7] text-[#166534]' : 'bg-surface-container text-on-surface-variant'
                }`}>
                  {voter.status}
                </span>
                <button 
                  onClick={() => navigate(`/admin/voters/${voter.id}/block`)}
                  className="p-1 text-on-surface-variant hover:text-error rounded"
                  title="Block Access"
                >
                  <span className="material-symbols-outlined text-[18px]">block</span>
                </button>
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
