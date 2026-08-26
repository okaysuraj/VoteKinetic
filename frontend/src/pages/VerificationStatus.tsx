import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../components/MobileTopBar';
import { MobileBottomNav } from '../components/MobileBottomNav';

export const VerificationStatus: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-surface text-on-surface font-body-md min-h-screen flex flex-col antialiased">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'notifications', onClick: () => navigate('/voter/notifications') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface dark:bg-inverse-surface w-full top-0 sticky border-b border-outline-variant z-50 hidden md:block">
        <div className="max-w-[1440px] mx-auto px-margin-desktop flex justify-between items-center h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className="material-symbols-outlined text-primary text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
            <span className="font-headline-md text-headline-md font-bold text-primary">VOTEKINETIC</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">settings</button>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex justify-center py-6 md:py-stack-lg px-4 md:px-margin-desktop mobile-page">
        <div className="w-full max-w-container-max flex flex-col gap-6 md:gap-stack-lg">
          {/* Summary Status Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-stack-lg flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-gutter shadow-sm">
            <div className="relative">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-secondary-container/20 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-3xl md:text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              </div>
              <div className="absolute -bottom-1 -right-1 bg-secondary text-white rounded-full p-1 border-2 border-white">
                <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
              </div>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2 justify-center md:justify-start">
                <h1 className="text-2xl md:text-headline-lg font-bold text-primary">Fully Verified</h1>
                <span className="px-2.5 py-0.5 bg-secondary-container text-on-secondary-container rounded-full text-[11px] font-bold inline-block w-fit mx-auto md:mx-0">LEVEL 3 TRUST</span>
              </div>
              <p className="text-xs md:text-sm text-on-surface-variant max-w-lg leading-relaxed">
                Your identity and residence have been cross-referenced with the national registry. Your digital ballot access is now active and secure.
              </p>
            </div>

            <div className="flex flex-col items-center md:items-end justify-center pt-3 md:pt-0 border-t md:border-t-0 md:border-l border-outline-variant md:pl-gutter w-full md:w-auto">
              <span className="text-on-surface-variant text-xs uppercase tracking-wider mb-1 font-semibold">Voter ID</span>
              <code className="font-bold text-primary tracking-widest text-base md:text-lg">VTM-4492-X</code>
            </div>
          </div>

          {/* Security Checklist */}
          <section className="space-y-3 md:space-y-4">
            <h2 className="text-sm md:text-headline-md font-bold text-primary uppercase md:normal-case tracking-wider md:tracking-normal">Security Checklist</h2>
            <div className="grid grid-cols-1 gap-3">
              {/* Item 1: Identity Document */}
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-5 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-fixed-dim flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[20px]">badge</span>
                  </div>
                  <div>
                    <h3 className="text-xs md:text-sm font-bold text-on-surface">Identity Document Uploaded</h3>
                    <div className="flex items-center gap-2 text-on-surface-variant text-xs">
                      <span className="material-symbols-outlined text-xs">calendar_today</span>
                      <span>Oct 24, 2023 • 14:32</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[#166534] font-bold">
                  <span className="hidden md:inline text-xs font-bold uppercase">VERIFIED</span>
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>
              </div>

              {/* Item 2: Liveness Check */}
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-5 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-fixed-dim flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[20px]">face</span>
                  </div>
                  <div>
                    <h3 className="text-xs md:text-sm font-bold text-on-surface">Liveness Check Passed</h3>
                    <div className="flex items-center gap-2 text-on-surface-variant text-xs">
                      <span className="material-symbols-outlined text-xs">timer</span>
                      <span>Oct 24, 2023 • 14:35</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[#166534] font-bold">
                  <span className="hidden md:inline text-xs font-bold uppercase">VERIFIED</span>
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>
              </div>

              {/* Item 3: Address Verification */}
              <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-5 flex items-center justify-between shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-fixed-dim flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-[20px]">home_pin</span>
                  </div>
                  <div>
                    <h3 className="text-xs md:text-sm font-bold text-on-surface">Address Verified</h3>
                    <div className="flex items-center gap-2 text-on-surface-variant text-xs">
                      <span className="material-symbols-outlined text-xs">share_location</span>
                      <span>Oct 25, 2023 • 09:12</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[#166534] font-bold">
                  <span className="hidden md:inline text-xs font-bold uppercase">VERIFIED</span>
                  <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                </div>
              </div>
            </div>
          </section>

          {/* Decorative Visual Affirmation / CTA Section */}
          <section className="w-full h-44 md:h-48 relative rounded-xl overflow-hidden border border-outline-variant">
            <img 
              className="w-full h-full object-cover opacity-50 grayscale" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOWvX9Wi9sp1ey-p-bEfBwapEzM9zZGDola2vkP-4JmZKJpA97VhYvknZ9Hv4a9mwrQ0SYSLYZIKqbAlxIqY3XB_ruwxZiHBx4kNhjB7V3aC9Pg6jXNLdCoqUlR9Q_NoefojIut80oKEn6NTHeFSNWOg_QfOouX1VWw3EYIZBbv8Zv42YM_KItb91EUX69LSSRAvBvXrvCDZhG9wFbDo8sz9_8MHXTwaPh1BWZuzwe847nDJbkbUeTZw"
              alt="Holographic seal"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4 md:left-6 md:right-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
              <div className="text-white">
                <h3 className="font-bold text-sm md:text-base mb-0.5">Your Vote is Secure</h3>
                <p className="text-white/80 text-xs leading-relaxed max-w-md">Every step of your verification process is encrypted using industry-standard protocols.</p>
              </div>
              <button 
                onClick={() => navigate('/dashboard')}
                className="w-full md:w-auto px-6 py-2.5 bg-white text-primary font-bold text-xs md:text-sm rounded-lg hover:bg-surface transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <span>Go to Dashboard</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
