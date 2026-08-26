import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const AlreadyVoted = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'receipt_long', onClick: () => navigate('/voter/receipt') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow flex items-center justify-center px-4 py-8 md:py-12 mobile-page">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 max-w-md w-full shadow-sm text-center space-y-5">
          <div className="w-14 h-14 bg-secondary-container/20 text-secondary rounded-2xl flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-[32px]">how_to_vote</span>
          </div>

          <div className="space-y-1">
            <h1 className="text-xl md:text-2xl font-bold text-primary">Ballot Already Cast</h1>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Your cryptographic ballot submission for this election has already been committed to the ledger. Multiple voting is strictly prohibited.
            </p>
          </div>

          <div className="space-y-2 pt-2">
            <button 
              onClick={() => navigate('/voter/receipt')}
              className="w-full h-11 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">receipt_long</span>
              <span>View Cryptographic Receipt</span>
            </button>
            <button 
              onClick={() => navigate('/dashboard')}
              className="w-full h-10 bg-white border border-outline-variant text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low"
            >
              Return to Dashboard
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
