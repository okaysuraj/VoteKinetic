import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ReminderScheduling: React.FC = () => {
  const navigate = useNavigate();
  const [selectedChannel, setSelectedChannel] = useState<'email' | 'sms' | 'push'>('email');

  const triggers = [
    { title: '24-Hour Polling Window Warning', time: '24h before close', status: 'ACTIVE' },
    { title: 'Ballot Final 2-Hour Alert', time: '2h before close', status: 'ACTIVE' },
    { title: 'Initial Poll Opening Broadcast', time: 'At poll opening', status: 'PAUSED' }
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'add', onClick: () => alert('New automated trigger created.') },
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
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Reminder Scheduling</h1>
            <p className="text-xs text-on-surface-variant">Automated communication triggers for milestones</p>
          </div>
          <button 
            onClick={() => alert('New reminder trigger created.')}
            className="w-full sm:w-auto px-4 py-2 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary flex items-center justify-center gap-1.5 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>Create Trigger</span>
          </button>
        </div>

        {/* Trigger List Cards */}
        <div className="space-y-3">
          {triggers.map((trig, idx) => (
            <div 
              key={idx}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between shadow-sm hover:border-primary transition-all"
            >
              <div>
                <h3 className="font-bold text-xs md:text-sm text-primary">{trig.title}</h3>
                <p className="text-[11px] text-on-surface-variant">{trig.time}</p>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                trig.status === 'ACTIVE' ? 'bg-[#dcfce7] text-[#166534]' : 'bg-surface-container text-on-surface-variant'
              }`}>
                {trig.status}
              </span>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
