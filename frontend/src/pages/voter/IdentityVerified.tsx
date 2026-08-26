import { useNavigate, useParams } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const IdentityVerified = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen flex flex-col">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'notifications', onClick: () => navigate('/voter/notifications') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop Top Navigation Bar */}
      <header className="bg-surface w-full top-0 border-b border-outline-variant justify-between items-center px-4 md:px-margin-desktop py-4 max-w-full mx-auto z-50 hidden md:flex">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/voter/dashboard')}>
          <span className="text-headline-md font-headline-md font-bold tracking-tight text-primary">VOTEKINETIC</span>
        </div>
        <div className="flex items-center gap-stack-lg">
          <div className="flex items-center gap-2 text-on-surface-variant">
            <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <span className="font-label-md text-label-md uppercase tracking-wider text-xs font-semibold">Secure Session Active</span>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <button onClick={() => navigate('/voter/notifications')} className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:bg-surface-container-low p-2 rounded-lg transition-colors">notifications</button>
            <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:bg-surface-container-low p-2 rounded-lg transition-colors">account_circle</button>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex items-center justify-center py-6 md:py-stack-lg px-4 mobile-page">
        <div className="w-full max-w-[640px] flex flex-col gap-6">
          {/* Progress Tracker */}
          <nav className="flex justify-center items-center w-full">
            <div className="flex items-center gap-2 md:gap-4">
              <div className="flex items-center gap-1.5 text-on-surface-variant opacity-50">
                <span className="w-5 h-5 md:w-6 md:h-6 rounded-full border border-outline flex items-center justify-center text-[10px] md:text-xs">1</span>
                <span className="text-xs hidden sm:inline">Authentication</span>
              </div>
              <div className="w-6 md:w-12 h-[1px] bg-outline-variant"></div>
              <div className="flex items-center gap-1.5 text-primary font-bold">
                <span className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-primary text-white flex items-center justify-center text-[10px] md:text-xs">2</span>
                <span className="text-xs">Verification</span>
              </div>
              <div className="w-6 md:w-12 h-[1px] bg-outline-variant"></div>
              <div className="flex items-center gap-1.5 text-on-surface-variant opacity-50">
                <span className="w-5 h-5 md:w-6 md:h-6 rounded-full border border-outline flex items-center justify-center text-[10px] md:text-xs">3</span>
                <span className="text-xs hidden sm:inline">Voting</span>
              </div>
            </div>
          </nav>

          {/* Verification Success Card */}
          <section className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 shadow-sm">
            <div className="flex flex-col items-center text-center space-y-4">
              {/* Success Icon */}
              <div className="w-16 h-16 md:w-20 md:h-20 bg-secondary rounded-2xl flex items-center justify-center shadow-md mb-1 text-white">
                <span className="material-symbols-outlined text-[36px] md:text-[44px]">check</span>
              </div>

              {/* Headline */}
              <div className="space-y-1">
                <h1 className="text-2xl md:text-3xl font-bold text-primary">Identity Verified</h1>
                <p className="text-xs md:text-sm text-on-surface-variant max-w-md mx-auto leading-relaxed">
                  Your credentials match official sovereign registries. You are authorized to access the electronic ballot.
                </p>
              </div>

              {/* Identity Telemetry Card */}
              <div className="w-full bg-surface-container-low border border-outline-variant rounded-xl p-4 md:p-5 text-left space-y-3">
                <div className="flex justify-between items-center border-b border-outline-variant/50 pb-2">
                  <span className="text-xs text-on-surface-variant">Clearance Level</span>
                  <span className="px-2.5 py-0.5 bg-[#dcfce7] text-[#166534] rounded-full text-[11px] font-bold">STATE LEVEL 4</span>
                </div>
                <div className="flex justify-between items-center border-b border-outline-variant/50 pb-2">
                  <span className="text-xs text-on-surface-variant">Verification Hash</span>
                  <code className="font-mono text-xs font-bold text-primary">0x7F2a...98B1</code>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-on-surface-variant">Timestamp</span>
                  <span className="text-xs font-semibold text-on-surface">{new Date().toLocaleString()}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="w-full pt-2 space-y-3">
                <button 
                  onClick={() => navigate(id ? `/voter/ballot/${id}` : '/voter/elections')}
                  className="w-full h-12 bg-primary text-white font-bold text-sm md:text-base rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md"
                >
                  <span>Proceed to Digital Ballot</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
                <button 
                  onClick={() => navigate('/dashboard')}
                  className="w-full h-11 bg-white border border-outline-variant text-on-surface font-bold text-xs md:text-sm rounded-lg hover:bg-surface-container-low transition-all"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
