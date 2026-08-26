import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useActiveElections } from '../hooks/useElections';
import { MobileTopBar } from '../components/MobileTopBar';
import { MobileBottomNav } from '../components/MobileBottomNav';

export const ElectionsList: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'active' | 'upcoming' | 'past'>('active');
  const { elections, loading } = useActiveElections();

  const defaultElections = [
    { id: '1', title: '2024 Presidential Primary', status: 'ACTIVE', endDate: 'Nov 05, 2024 • 8:00 PM EST', type: 'Federal Election' },
    { id: '2', title: 'City Council Special Election', status: 'ACTIVE', endDate: 'Tomorrow • 6:00 PM EST', type: 'Municipal' },
    { id: '3', title: 'School Board General Election', status: 'PENDING', endDate: 'Opens: Jan 12, 2025 • 9:00 AM EST', type: 'Local District' },
    { id: '4', title: '2023 Municipal Referendum', status: 'COMPLETED', endDate: 'Vote Confirmed: Nov 14, 2023', type: 'Referendum' },
  ];

  const displayElections = elections.length > 0 ? elections : defaultElections;

  const filteredElections = displayElections.filter((e: any) => {
    if (filter === 'active') return e.status === 'ACTIVE' || e.status === 'LIVE';
    if (filter === 'upcoming') return e.status === 'PENDING' || e.status === 'SCHEDULED';
    if (filter === 'past') return e.status === 'COMPLETED' || e.status === 'CLOSED';
    return true;
  });

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'notifications', onClick: () => navigate('/voter/notifications') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop Top Navigation Bar */}
      <header className="bg-surface border-b border-outline-variant sticky top-0 w-full z-50 hidden md:block">
        <div className="flex justify-between items-center px-gutter py-4 w-full max-w-[1440px] mx-auto">
          <div className="font-headline-md text-headline-md font-bold text-primary cursor-pointer" onClick={() => navigate('/')}>VOTEKINETIC</div>
          <div className="flex items-center gap-stack-lg">
            <Link to="/dashboard" className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Dashboard</Link>
            <Link to="/voter/elections" className="font-label-md text-label-md text-secondary border-b-2 border-secondary pb-1">Ballots</Link>
            <Link to="/voter/profile" className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Profile</Link>
          </div>
          <div className="flex items-center gap-stack-md">
            <button onClick={() => navigate('/voter/notifications')} className="material-symbols-outlined text-on-surface-variant p-2 hover:bg-surface-container rounded-full">notifications</button>
            <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-on-surface-variant p-2 hover:bg-surface-container rounded-full">account_circle</button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-container-max mx-auto px-4 md:px-margin-desktop py-6 md:py-stack-lg mobile-page">
        {/* Welcome Header */}
        <section className="mb-6 md:mb-stack-lg">
          <h1 className="text-2xl md:text-headline-lg font-bold text-primary mb-1">My Elections</h1>
          <p className="text-xs md:text-sm text-on-surface-variant">Participate in democratic processes with institutional security.</p>
        </section>

        {/* Category Tabs */}
        <nav className="flex gap-4 mb-6 border-b border-outline-variant">
          <button 
            className={`pb-3 font-bold text-xs md:text-sm px-2 transition-all ${filter === 'active' ? 'border-b-2 border-primary text-primary' : 'text-on-surface-variant hover:text-primary'}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button 
            className={`pb-3 font-bold text-xs md:text-sm px-2 transition-all ${filter === 'upcoming' ? 'border-b-2 border-primary text-primary' : 'text-on-surface-variant hover:text-primary'}`}
            onClick={() => setFilter('upcoming')}
          >
            Upcoming
          </button>
          <button 
            className={`pb-3 font-bold text-xs md:text-sm px-2 transition-all ${filter === 'past' ? 'border-b-2 border-primary text-primary' : 'text-on-surface-variant hover:text-primary'}`}
            onClick={() => setFilter('past')}
          >
            Past
          </button>
        </nav>

        {/* Election Cards Container */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-2 text-secondary">
            <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>circle</span>
            <span className="text-xs font-bold uppercase tracking-wider">
              {filter === 'active' ? 'Current Opportunities' : (filter === 'upcoming' ? 'Upcoming Ballots' : 'Closed Records')}
            </span>
          </div>

          {loading ? (
            <div className="p-8 text-center text-on-surface-variant text-sm">Loading ballots...</div>
          ) : filteredElections.length > 0 ? (
            filteredElections.map((election: any) => (
              <div 
                key={election.id}
                className="bg-surface-container-lowest border border-outline-variant p-4 md:p-5 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-primary transition-all shadow-sm group cursor-pointer"
                onClick={() => navigate(election.status === 'ACTIVE' ? `/voter/ballot/${election.id}` : `/voter/elections/${election.id}`)}
              >
                <div className="flex-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-secondary-container text-on-secondary-container rounded text-[10px] font-bold uppercase tracking-wider mb-2">
                    <span className="material-symbols-outlined text-[14px]">how_to_vote</span>
                    <span>{election.status === 'ACTIVE' ? 'Voting Open' : (election.status === 'PENDING' ? 'Scheduled' : 'Closed')}</span>
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-primary mb-1">{election.title}</h3>
                  <p className="text-xs text-on-surface-variant flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                    <span>{typeof election.endDate === 'string' ? election.endDate : new Date(election.endDate).toLocaleDateString()}</span>
                  </p>
                </div>
                
                {election.status === 'ACTIVE' ? (
                  <button 
                    className="w-full md:w-auto bg-primary text-white px-6 py-3 font-bold text-xs md:text-sm rounded-lg flex items-center justify-center gap-2 hover:bg-secondary active:scale-95 transition-all shadow-sm"
                    onClick={(e) => { e.stopPropagation(); navigate(`/voter/ballot/${election.id}`); }}
                  >
                    <span>CAST VOTE</span>
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </button>
                ) : (
                  <button 
                    className="w-full md:w-auto border border-outline-variant bg-white text-on-surface px-5 py-2.5 font-bold text-xs rounded-lg hover:bg-surface transition-all flex items-center justify-center gap-2"
                    onClick={(e) => { e.stopPropagation(); navigate(`/voter/elections/${election.id}`); }}
                  >
                    <span>{election.status === 'COMPLETED' ? 'VIEW RECEIPT' : 'VIEW DETAILS'}</span>
                    <span className="material-symbols-outlined text-[16px]">open_in_new</span>
                  </button>
                )}
              </div>
            ))
          ) : (
            <div className="bg-surface-container-lowest border border-outline-variant p-8 rounded-xl text-center text-xs text-on-surface-variant">
              No elections found for this category.
            </div>
          )}
        </div>

        {/* Institutional Verification Card */}
        <div className="mt-6 p-4 md:p-5 bg-primary text-white rounded-xl flex gap-4 items-start shadow-sm">
          <span className="material-symbols-outlined text-secondary-fixed text-[24px] shrink-0 mt-0.5">info</span>
          <div>
            <p className="font-bold text-xs md:text-sm mb-1">Institutional Verification</p>
            <p className="text-xs text-white/80 leading-relaxed">
              All listed elections are verified by the State Election Commission. Your cryptographic proof of vote will be generated upon completion.
            </p>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
