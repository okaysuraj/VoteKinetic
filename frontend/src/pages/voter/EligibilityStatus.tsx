import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const EligibilityStatus = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [isLoading, setIsLoading] = useState(false);

  const handleProceed = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      navigate(id ? `/voter/ballot/${id}` : '/voter/elections');
    }, 1500);
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'notifications', onClick: () => navigate('/voter/notifications') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopAppBar */}
      <header className="w-full top-0 sticky z-50 bg-white border-b border-outline-variant hidden md:block">
        <div className="flex justify-between items-center px-4 md:px-10 py-4 max-w-[1200px] mx-auto">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <span className="material-symbols-outlined text-primary text-[28px]">account_balance</span>
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-primary">VOTEKINETIC</h1>
          </div>
          <div className="flex items-center gap-6">
            <nav className="flex gap-8 items-center">
              <Link to="/dashboard" className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">Dashboard</Link>
              <Link to="/voter/elections" className="text-sm font-bold text-primary border-b-2 border-primary py-1">Elections</Link>
              <Link to="/voter/profile" className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">Profile</Link>
            </nav>
            <button onClick={() => navigate('/voter/security')} className="material-symbols-outlined text-primary text-[24px]">security</button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow w-full max-w-[800px] mx-auto px-4 py-6 md:py-12 mobile-page">
        {/* Progress Indicator */}
        <div className="mb-6 md:mb-10">
          <div className="flex justify-between items-center mb-2 md:mb-3">
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Step 1 of 3: Verification</span>
            <span className="text-xs font-bold text-on-surface-variant">33% Complete</span>
          </div>
          <div className="w-full h-1.5 bg-surface-container-high rounded-full overflow-hidden">
            <div className="w-1/3 h-full bg-secondary transition-all duration-700 ease-out rounded-full"></div>
          </div>
        </div>

        {/* Status Hero Section */}
        <section className="bg-surface-container-lowest border border-outline-variant p-6 md:p-12 text-center mb-6 md:mb-10 rounded-xl shadow-sm">
          <div className="mb-4 md:mb-6 flex justify-center">
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-[#f0fdf4] flex items-center justify-center border-4 border-[#22c55e] shadow-sm">
              <span className="material-symbols-outlined text-[40px] md:text-[48px] text-[#16a34a]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            </div>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2 md:mb-3 tracking-tight">ELIGIBLE TO VOTE</h2>
          <p className="text-xs md:text-sm font-medium text-on-surface-variant max-w-md mx-auto leading-relaxed">
            Your identity and residency records have been successfully cross-referenced with the 2024 General Election database.
          </p>
        </section>

        {/* Criteria Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-10">
          {/* Bento Item 1: Identity */}
          <div className="bg-surface-container-lowest border border-outline-variant p-5 md:p-6 rounded-xl flex flex-col gap-3 md:gap-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 bg-secondary-container/20 rounded-lg flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[20px]">fingerprint</span>
              </div>
              <span className="text-[#166534] text-xs font-bold flex items-center gap-1 uppercase tracking-wider">
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Verified
              </span>
            </div>
            <div>
              <h3 className="text-sm md:text-base font-bold text-primary mb-1">Verified Identity</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">Biometric and government ID match confirmed via secure node-encryption.</p>
            </div>
          </div>

          {/* Bento Item 2: Residency */}
          <div className="bg-surface-container-lowest border border-outline-variant p-5 md:p-6 rounded-xl flex flex-col gap-3 md:gap-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 bg-secondary-container/20 rounded-lg flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-[20px]">location_on</span>
              </div>
              <span className="text-[#166534] text-xs font-bold flex items-center gap-1 uppercase tracking-wider">
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                Verified
              </span>
            </div>
            <div>
              <h3 className="text-sm md:text-base font-bold text-primary mb-1">Residency Verified</h3>
              <p className="text-xs text-on-surface-variant leading-relaxed">Current address matches District 04 residential requirements.</p>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={handleProceed}
          disabled={isLoading}
          className="w-full h-12 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-60"
        >
          {isLoading ? (
            <span>Generating Cryptographic Token...</span>
          ) : (
            <>
              <span>Proceed to Digital Ballot</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </>
          )}
        </button>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
