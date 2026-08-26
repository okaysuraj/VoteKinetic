import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { MobileTopBar } from '../components/MobileTopBar';
import { MobileBottomNav } from '../components/MobileBottomNav';

export const ElectionDetails: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [reminderSet, setReminderSet] = useState(false);

  const handleReminder = () => {
    setReminderSet(true);
    setTimeout(() => {
      setReminderSet(false);
    }, 3000);
  };

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'notifications', onClick: () => navigate('/voter/notifications') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant fixed top-0 w-full z-50 hidden md:block">
        <div className="flex justify-between items-center px-gutter py-4 w-full max-w-[1440px] mx-auto">
          <div className="font-headline-md text-headline-md font-bold text-primary cursor-pointer" onClick={() => navigate('/')}>VOTEKINETIC</div>
          <nav className="flex items-center gap-stack-lg">
            <Link to="/dashboard" className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Dashboard</Link>
            <Link to="/voter/elections" className="font-label-md text-label-md text-secondary border-b-2 border-secondary pb-1">Ballots</Link>
            <Link to="/voter/profile" className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Profile</Link>
          </nav>
          <div className="flex items-center gap-stack-md">
            <button onClick={() => navigate('/voter/notifications')} className="p-2 rounded-full hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-on-surface-variant">notifications</span>
            </button>
            <button onClick={() => navigate('/voter/profile')} className="p-2 rounded-full hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-on-surface-variant">account_circle</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full max-w-container-max mx-auto px-4 md:px-margin-desktop py-6 md:pt-24 md:pb-stack-lg relative mobile-page">
        {/* Breadcrumb Section */}
        <nav className="mb-4 flex items-center text-on-surface-variant gap-2 text-xs md:text-sm font-semibold">
          <Link className="hover:text-primary transition-colors" to="/voter/elections">Elections</Link>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <span className="font-bold text-on-surface truncate">General Assembly 2024</span>
        </nav>

        {/* Status Notice */}
        <section className="mb-6">
          <div className="bg-surface-container-low border border-outline-variant rounded-xl p-4 mb-4 flex items-center gap-3.5 shadow-sm">
            <div className="bg-secondary-container/20 p-2 rounded-lg text-secondary">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
            </div>
            <div>
              <h2 className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Status: Active Selection</h2>
              <p className="text-xs md:text-sm text-on-surface">Election Live. Secure transmission channels are active and authenticated.</p>
            </div>
          </div>
          
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-2">2024 Municipal Governance Election</h1>
          <p className="text-xs md:text-sm text-on-surface-variant max-w-2xl leading-relaxed">
            A comprehensive selection process for the Municipal Council and Regional Oversight Committee representing the metropolitan district.
          </p>
        </section>

        {/* Bento-style Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Voting Period */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col justify-between shadow-sm">
            <div className="mb-4">
              <h3 className="text-xs font-bold text-secondary uppercase tracking-wider mb-3">Voting Period</h3>
              <div className="space-y-3 text-xs md:text-sm">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">event</span>
                  <div>
                    <p className="text-xs text-on-surface-variant">Starts</p>
                    <p className="font-bold text-on-surface">Oct 24, 2024 · 08:00 AM</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant text-[20px]">event_busy</span>
                  <div>
                    <p className="text-xs text-on-surface-variant">Ends</p>
                    <p className="font-bold text-on-surface">Oct 26, 2024 · 06:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <button 
              onClick={() => navigate(id ? `/voter/ballot/${id}` : '/voter/ballot/1')}
              className="w-full py-3 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary active:scale-95 transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Access Ballot</span>
              <span className="material-symbols-outlined text-[18px]">how_to_vote</span>
            </button>
          </div>

          {/* Governing Authority */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col justify-between shadow-sm">
            <div>
              <h3 className="text-xs font-bold text-primary uppercase tracking-wider mb-3">Governing Authority</h3>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center border border-outline-variant">
                  <span className="material-symbols-outlined text-primary text-[28px]">account_balance</span>
                </div>
                <div>
                  <p className="font-bold text-sm text-on-surface">State Election Commission</p>
                  <p className="text-xs text-on-surface-variant font-mono">ID: SEC-2024-VOTE</p>
                </div>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Audited by the independent Election Integrity Bureau (EIB) to ensure zero-knowledge vote anonymity and cryptographic immutability.
              </p>
            </div>

            <button 
              onClick={handleReminder}
              className="w-full mt-4 py-2.5 border border-outline-variant text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[16px]">notifications</span>
              <span>{reminderSet ? 'Reminder Configured' : 'Set Calendar Reminder'}</span>
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
