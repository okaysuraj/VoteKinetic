import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const VoteLifecycleTraceAnonymous = () => {
  const navigate = useNavigate();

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
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-headline-md font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/dashboard')}>
            VOTEKINETIC
          </div>
          <nav className="flex gap-8 items-center text-sm font-medium">
            <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/voter/elections">Elections</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/voter/integrity">Results</Link>
            <Link className="text-secondary border-b-2 border-secondary pb-1 font-semibold" to="/voter/trace">Audit Trace</Link>
          </nav>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-on-surface-variant">account_circle</button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-10 flex flex-col gap-6 mobile-page">
        {/* Header Badge & Title */}
        <div className="flex flex-col items-center text-center gap-2 md:gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#dcfce7] text-[#166534] text-xs font-bold uppercase tracking-wider">
            <span className="material-symbols-outlined text-[16px]">verified</span>
            <span>Transaction Verified</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary">Vote Lifecycle Trace</h1>
          <p className="text-xs md:text-sm text-on-surface-variant max-w-xl leading-relaxed">
            Review the end-to-end cryptographic journey of your ballot. Each step is independently verifiable via the distributed ledger.
          </p>
        </div>

        {/* Step 01: Token Issued */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 md:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-primary text-white flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">key</span>
              </div>
              <h3 className="text-xs font-bold text-primary uppercase tracking-wider">STEP 01: TOKEN ISSUED</h3>
            </div>
            <span className="font-mono text-[11px] text-on-surface-variant">12:04:22 UTC</span>
          </div>

          <div className="space-y-2 font-mono text-xs">
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1 font-sans">PUBLIC KEY HASH</p>
              <div className="p-2.5 rounded-lg bg-surface-container text-primary break-all text-[11px]">
                0x7f4e92a83311c1d8c9a832e9f8812c3319088122bb11394852e9f82d...
              </div>
            </div>
          </div>
        </div>

        {/* Step 02: Ballot Signed */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 md:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-primary text-white flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">edit_document</span>
              </div>
              <h3 className="text-xs font-bold text-primary uppercase tracking-wider">STEP 02: BALLOT SIGNED</h3>
            </div>
            <span className="font-mono text-[11px] text-on-surface-variant">12:04:22 UTC</span>
          </div>

          <div className="space-y-2 font-mono text-xs">
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1 font-sans">ENCRYPTED PAYLOAD HASH (SHA-3)</p>
              <div className="p-2.5 rounded-lg bg-surface-container text-primary break-all text-[11px]">
                4f9823e20938475f20938475f20938475f20938475f20938475f20938475f2093...
              </div>
            </div>
          </div>
        </div>

        {/* Step 03: Ledger Entry */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 md:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-3 md:mb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-lg bg-primary text-white flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">grid_view</span>
              </div>
              <h3 className="text-xs font-bold text-primary uppercase tracking-wider">STEP 03: LEDGER INCLUSION</h3>
            </div>
            <span className="font-mono text-[11px] text-on-surface-variant">12:04:23 UTC</span>
          </div>

          <div className="space-y-2 font-mono text-xs">
            <div>
              <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-1 font-sans">BLOCK NUMBER</p>
              <div className="p-2.5 rounded-lg bg-surface-container text-on-surface text-[11px] font-bold">
                Block #14,892,104 • Confirmed by 18 Node Validators
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
