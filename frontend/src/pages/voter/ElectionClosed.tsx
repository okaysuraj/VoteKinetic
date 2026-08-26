import { useParams, useNavigate } from 'react-router-dom';
import { useElection } from '../../hooks/useElections';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ElectionClosed = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { election } = useElection(id || '');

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
          <div className="text-headline-md font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-on-surface-variant">account_circle</button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-10 flex flex-col gap-6 mobile-page">
        {/* Hero Section */}
        <div className="text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container-high rounded-full mb-3 border border-outline-variant text-xs text-on-surface-variant font-medium">
            <span className="material-symbols-outlined text-[16px] text-error">lock_clock</span>
            <span className="uppercase tracking-wider font-bold text-[10px]">Session Finalized</span>
          </div>
          <h1 className="text-2xl md:text-4xl font-bold text-primary mb-2">Polls Are Now Closed</h1>
          <p className="text-xs md:text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
            The voting period for the {election?.title || '2024 Institutional Policy Election'} has concluded. All submitted ballots are currently undergoing cryptographic validation.
          </p>
        </div>

        {/* Participation Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Turnout Rate Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Turnout Rate</span>
              <span className="material-symbols-outlined text-secondary text-[20px]">analytics</span>
            </div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-3xl font-extrabold text-primary">87.4%</span>
              <span className="text-secondary font-bold text-xs">+4.2% from prev.</span>
            </div>
            <div className="w-full bg-surface-container h-2 rounded-full overflow-hidden">
              <div className="bg-secondary h-full rounded-full" style={{ width: '87.4%' }}></div>
            </div>
          </div>

          {/* Total Votes Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Total Votes Cast</span>
              <span className="material-symbols-outlined text-secondary text-[20px]">how_to_vote</span>
            </div>
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-3xl font-extrabold text-primary">124,802</span>
              <span className="text-on-surface-variant text-xs font-medium">Verified</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-on-surface-variant font-medium">
              <span className="material-symbols-outlined text-[16px] text-primary">verified_user</span>
              <span>100% Integrity Score</span>
            </div>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="space-y-3 pt-2">
          <button 
            onClick={() => navigate('/voter/integrity')}
            className="w-full h-12 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md"
          >
            <span>View Real-Time Audit Trail</span>
            <span className="material-symbols-outlined text-[18px]">verified</span>
          </button>
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full h-11 bg-white border border-outline-variant text-on-surface font-bold text-xs md:text-sm rounded-lg hover:bg-surface-container-low transition-all"
          >
            Return to Dashboard
          </button>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
