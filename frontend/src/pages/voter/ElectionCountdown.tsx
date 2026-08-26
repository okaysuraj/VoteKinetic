import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/client';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ElectionCountdown = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [election, setElection] = useState<any>(null);
  const [timeLeft, setTimeLeft] = useState({ days: '04', hours: '12', minutes: '48' });

  useEffect(() => {
    if (user && id) {
      electionApi.getById(user, id)
        .then(res => setElection(res.election))
        .catch(err => console.error(err));
    }
  }, [user, id]);

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'notifications', onClick: () => navigate('/voter/notifications') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="w-full top-0 sticky bg-surface border-b border-outline-variant z-50 hidden md:block">
        <div className="flex justify-between items-center px-margin-desktop py-4 max-w-container-max mx-auto">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <span className="material-symbols-outlined text-primary text-2xl">account_balance</span>
            <h1 className="font-bold text-headline-md tracking-tight text-primary">VOTEKINETIC</h1>
          </div>
          <nav className="flex items-center gap-6">
            <Link className="text-on-surface-variant font-medium text-sm hover:text-primary transition-colors" to="/dashboard">Dashboard</Link>
            <Link className="text-primary font-bold text-sm border-b-2 border-primary pb-0.5" to="/voter/elections">Elections</Link>
            <Link className="text-on-surface-variant font-medium text-sm hover:text-primary transition-colors" to="/voter/profile">Profile</Link>
          </nav>
          <button onClick={() => navigate('/voter/security')} className="material-symbols-outlined text-primary">security</button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-8 md:py-stack-lg max-w-container-max mx-auto w-full mobile-page">
        {/* Header Section */}
        <div className="text-center mb-6 md:mb-stack-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-outline-variant text-on-surface-variant mb-4 bg-white shadow-sm">
            <span className="material-symbols-outlined text-[18px]">lock_clock</span>
            <span className="text-[11px] font-bold uppercase tracking-widest">Election Scheduled</span>
          </div>
          <h1 className="text-2xl md:text-headline-lg font-bold text-primary mb-2">
            {election?.title || '2024 National General Assembly'}
          </h1>
          <p className="text-xs md:text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
            The digital polling stations are being prepared for a secure, encrypted voting window.
          </p>
        </div>

        {/* Countdown Timer */}
        <div className="grid grid-cols-3 gap-3 md:gap-gutter w-full max-w-[640px] mb-6 md:mb-stack-lg">
          <div className="bg-white border border-outline-variant shadow-sm flex flex-col items-center justify-center py-6 md:py-10 rounded-xl">
            <span className="text-4xl md:text-display-lg font-extrabold text-primary leading-none">{timeLeft.days}</span>
            <span className="text-[11px] font-bold text-on-surface-variant mt-2 uppercase tracking-wider">Days</span>
          </div>
          <div className="bg-white border border-outline-variant shadow-sm flex flex-col items-center justify-center py-6 md:py-10 rounded-xl">
            <span className="text-4xl md:text-display-lg font-extrabold text-primary leading-none">{timeLeft.hours}</span>
            <span className="text-[11px] font-bold text-on-surface-variant mt-2 uppercase tracking-wider">Hours</span>
          </div>
          <div className="bg-white border border-outline-variant shadow-sm flex flex-col items-center justify-center py-6 md:py-10 rounded-xl">
            <span className="text-4xl md:text-display-lg font-extrabold text-primary leading-none">{timeLeft.minutes}</span>
            <span className="text-[11px] font-bold text-on-surface-variant mt-2 uppercase tracking-wider">Minutes</span>
          </div>
        </div>

        {/* Info Bento Card */}
        <div className="w-full max-w-[640px] bg-surface-container-lowest border border-outline-variant rounded-xl p-5 md:p-6 shadow-sm space-y-4 text-xs md:text-sm">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-secondary text-[24px]">verified</span>
            <div>
              <h3 className="font-bold text-primary text-sm">Voter Eligibility Verified</h3>
              <p className="text-on-surface-variant text-xs">Your credentials have clearance level 4 for this scheduled ballot.</p>
            </div>
          </div>
          <div className="border-t border-outline-variant/50 pt-3 flex flex-col sm:flex-row justify-between gap-2">
            <span className="text-on-surface-variant">Scheduled Start: <strong>Nov 05, 2024 • 08:00 AM EST</strong></span>
            <button 
              onClick={() => alert('Calendar notification reminder enabled.')}
              className="text-secondary font-bold hover:underline flex items-center gap-1 text-xs"
            >
              <span className="material-symbols-outlined text-[16px]">notifications_active</span>
              Set Reminder
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
