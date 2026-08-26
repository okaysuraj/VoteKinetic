import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const AppUpdateRequired = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/')}>
            VOTEKINETIC
          </div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-on-surface-variant">
            <span className="material-symbols-outlined text-[16px]">lock</span>
            <span>SYSTEM LOCKED</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow flex items-center justify-center px-4 py-8 md:py-12 mobile-page">
        <div className="max-w-md w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 shadow-sm text-center space-y-5">
          <div className="w-14 h-14 bg-secondary-container/20 text-secondary rounded-2xl flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-[32px]">phonelink_setup</span>
          </div>

          <div className="space-y-1">
            <h1 className="text-xl md:text-2xl font-bold text-primary">App Update Required</h1>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Version <strong>2.5.0</strong> is required to maintain zero-knowledge cryptographic compliance.
            </p>
          </div>

          <button 
            onClick={() => alert('Redirecting to secure application update store...')}
            className="w-full h-11 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            <span>Update VOTEKINETIC Core</span>
          </button>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
