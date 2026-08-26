import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const BroadcastHistory = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const broadcasts = [
    {
      id: 'BC-90210-A',
      title: '2024 Presidential Primary - Ballot Notification',
      status: 'DELIVERED',
      recipients: '452,000 Voters',
      dateSent: 'Oct 24, 2024 • 09:00 AM'
    },
    {
      id: 'BC-88432-F',
      title: 'State-Wide Security Protocol Update',
      status: 'DELIVERED',
      recipients: '890,231 Voters',
      dateSent: 'Oct 20, 2024 • 04:15 PM'
    },
    {
      id: 'BC-77610-X',
      title: 'Special Referendum Announcement',
      status: 'DELIVERED',
      recipients: '44,002 Voters',
      dateSent: 'Oct 18, 2024 • 11:30 AM'
    }
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'add', onClick: () => navigate('/admin/broadcasts/new') },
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
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Broadcast History</h1>
            <p className="text-xs text-on-surface-variant">Archived system communications & voter notices</p>
          </div>
          <button 
            onClick={() => navigate('/admin/broadcasts/new')}
            className="w-full sm:w-auto px-4 py-2 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary flex items-center justify-center gap-1.5 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>New Broadcast</span>
          </button>
        </div>

        {/* Broadcast Items */}
        <div className="space-y-3">
          {broadcasts.map((bc) => (
            <div 
              key={bc.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm hover:border-primary transition-all"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-xs md:text-sm text-primary">{bc.title}</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#dcfce7] text-[#166534]">
                    {bc.status}
                  </span>
                </div>
                <p className="text-[11px] text-on-surface-variant">{bc.recipients} • {bc.dateSent}</p>
                <code className="font-mono text-[10px] text-secondary">{bc.id}</code>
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
