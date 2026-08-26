import { useNavigate } from 'react-router-dom';

export const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-surface text-on-surface flex flex-col min-h-screen">
      {/* TopAppBar */}
      <header className="w-full top-0 sticky bg-surface dark:bg-surface-dim border-b border-outline-variant dark:border-outline z-50">
        <div className="flex items-center justify-between px-4 md:px-margin-desktop py-4 max-w-container-max mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <span className="material-symbols-outlined text-primary dark:text-primary-fixed-dim text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
            <h1 className="font-headline-md text-headline-md font-bold tracking-tight text-primary dark:text-primary-fixed-dim">VOTEKINETIC</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="material-symbols-outlined text-on-surface-variant dark:text-on-surface-variant hover:bg-surface-container-high dark:hover:bg-surface-container-highest transition-colors p-2 rounded-lg active:scale-95 duration-100">help_outline</button>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="flex-grow flex flex-col items-center justify-center px-4 md:px-margin-mobile py-8 md:py-stack-lg max-w-container-max mx-auto w-full relative overflow-hidden">
        {/* Subtle Ambient Background Element */}
        <div className="absolute inset-0 -z-10 opacity-20 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-container rounded-full blur-[120px]"></div>
        </div>

        {/* Hero Section */}
        <section className="text-center w-full max-w-2xl mb-8 md:mb-stack-lg animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h2 className="text-[32px] md:text-display-lg text-primary font-bold mb-4 leading-tight uppercase tracking-tighter">
            The Standard for<br/>
            <span className="text-secondary">Digital Sovereignty</span>
          </h2>
          <p className="text-sm md:text-body-lg text-on-surface-variant max-w-lg mx-auto">
            Secure, immutable, and state-grade electronic voting protocol designed for institutions of trust.
          </p>
        </section>

        {/* Bento Layout Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-gutter w-full max-w-3xl">
          {/* Login Card */}
          <div 
            className="group bg-surface-container-lowest border border-outline-variant p-6 md:p-stack-lg flex flex-col justify-between transition-all duration-300 hover:border-primary hover:shadow-lg rounded-xl cursor-pointer"
            onClick={() => navigate('/login')}
          >
            <div>
              <div className="mb-4">
                <span className="material-symbols-outlined text-3xl md:text-4xl text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>login</span>
              </div>
              <h3 className="text-xl md:text-headline-md font-bold text-primary mb-2">Access Portal</h3>
              <p className="text-sm md:text-body-md text-on-surface-variant mb-6">
                Return to your session or cast your verified ballot. Use your biometric key or institution-issued ID.
              </p>
            </div>
            <button 
              className="w-full bg-primary text-on-primary font-label-md text-label-md py-3.5 md:py-4 rounded-lg flex items-center justify-center gap-2 group-hover:bg-secondary transition-colors active:scale-95"
              onClick={(e) => { e.stopPropagation(); navigate('/login'); }}
            >
              Login to System
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </button>
          </div>

          {/* Sign Up Card */}
          <div 
            className="group bg-surface-container-low border border-outline-variant p-6 md:p-stack-lg flex flex-col justify-between transition-all duration-300 hover:border-secondary hover:shadow-lg rounded-xl cursor-pointer"
            onClick={() => navigate('/register')}
          >
            <div>
              <div className="mb-4">
                <span className="material-symbols-outlined text-3xl md:text-4xl text-secondary">person_add</span>
              </div>
              <h3 className="text-xl md:text-headline-md font-bold text-primary mb-2">Register Identity</h3>
              <p className="text-sm md:text-body-md text-on-surface-variant mb-6">
                New voters must undergo a multi-factor verification process to ensure the integrity of the ecosystem.
              </p>
            </div>
            <button 
              className="w-full border border-primary text-primary font-label-md text-label-md py-3.5 md:py-4 rounded-lg flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-white transition-colors active:scale-95"
              onClick={(e) => { e.stopPropagation(); navigate('/register'); }}
            >
              Start Verification
              <span className="material-symbols-outlined text-[20px]">verified</span>
            </button>
          </div>
        </div>

        {/* Trust Markers */}
        <div className="mt-8 md:mt-stack-lg flex flex-wrap justify-center gap-4 md:gap-stack-lg opacity-60">
          <div className="flex items-center gap-2 text-xs md:text-label-sm font-semibold uppercase tracking-wider">
            <span className="material-symbols-outlined text-[18px]">lock</span>
            AES-256 ENCRYPTED
          </div>
          <div className="flex items-center gap-2 text-xs md:text-label-sm font-semibold uppercase tracking-wider">
            <span className="material-symbols-outlined text-[18px]">account_balance</span>
            FEDERAL COMPLIANT
          </div>
          <div className="flex items-center gap-2 text-xs md:text-label-sm font-semibold uppercase tracking-wider">
            <span className="material-symbols-outlined text-[18px]">history_edu</span>
            AUDITABLE LEDGER
          </div>
        </div>
      </main>

      {/* Visual Anchor / Image Section (Institutional Representation) */}
      <section className="max-w-container-max mx-auto w-full px-4 md:px-margin-mobile mb-8 md:mb-stack-lg">
        <div className="relative w-full h-[220px] md:h-[300px] overflow-hidden rounded-xl border border-outline-variant group">
          <div 
            className="w-full h-full bg-cover bg-center transition-transform duration-1000 group-hover:scale-105" 
            style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBYFhswBpwtjYdj7edrz9_H9pkGnrVZ5I_9RvrcxKd3oqN522q0t7HZUZInlc6KdAYz-Uep6FEcK-FU4XGKTnNnxVjPlCV7m0n0hsEXbJa7d_igk3WrSb1uo_DJHSMxLvVzCrvlZ_dREXkrfBO8PFmb-p0fsHGWJ6IJRDEaJOsxvQ1OwPwvMGpJB0lq19UKEpVW6wVciIaKLkc8ky-STqkU240joM2NiOYI5al94YOlPG2JacHDiwwNJg')" }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent flex items-end p-6 md:p-8">
            <div className="text-white">
              <p className="text-xs md:text-label-sm uppercase tracking-widest mb-1 opacity-80 font-bold">Infrastructure</p>
              <h4 className="text-lg md:text-headline-md font-bold">State-Grade Resilience</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-6 md:py-stack-lg bg-surface-container-low dark:bg-tertiary-container border-t border-outline-variant dark:border-outline mt-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-4 md:px-margin-mobile max-w-container-max mx-auto text-center">
          <div className="flex flex-col md:items-start text-center md:text-left">
            <span className="font-bold text-on-surface dark:text-on-tertiary-fixed mb-1 uppercase tracking-tight text-xs md:text-sm">VOTEKINETIC</span>
            <p className="text-xs text-on-surface-variant dark:text-on-tertiary-container">© 2024 VOTEKINETIC - Secured by State-Grade Encryption</p>
          </div>
          <nav className="flex gap-4">
            <a className="text-xs text-on-surface-variant dark:text-on-tertiary-container hover:underline hover:text-primary dark:hover:text-primary-fixed transition-colors" href="#">Privacy Policy</a>
            <a className="text-xs text-on-surface-variant dark:text-on-tertiary-container hover:underline hover:text-primary dark:hover:text-primary-fixed transition-colors" href="#">Terms of Service</a>
            <a className="text-xs text-on-surface-variant dark:text-on-tertiary-container hover:underline hover:text-primary dark:hover:text-primary-fixed transition-colors" href="#">Security Audit</a>
          </nav>
        </div>
      </footer>
    </div>
  );
};
