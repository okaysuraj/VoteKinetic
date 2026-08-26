import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ObserverAuditView = () => {
  const navigate = useNavigate();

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
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/observer')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-secondary animate-pulse"></span>
            <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">OBSERVER TELEMETRY</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary">Cryptographic Audit Feed</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Independent witness verification of distributed ledger state and zero-knowledge batch proofs.
          </p>
        </div>

        {/* Audit Metrics */}
        <div className="grid grid-cols-2 gap-3.5">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">MERKLE LEAF COUNT</span>
            <p className="text-xl md:text-2xl font-black text-primary mt-1 font-mono">1,492,021</p>
            <span className="text-[10px] text-[#166534] font-bold">100% Reconciled</span>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">ZKP PROOF ACCURACY</span>
            <p className="text-xl md:text-2xl font-black text-primary mt-1 font-mono">100.0%</p>
            <span className="text-[10px] text-secondary font-bold">Groth16 Validated</span>
          </div>
        </div>

        {/* Audit Actions */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-xs md:text-sm text-primary">Observer Attestation</h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            As an accredited observer, you may generate and cosign an independent cryptographic witness attestation.
          </p>
          <button 
            onClick={() => alert('Cosigned witness attestation broadcasted to ledger.')}
            className="w-full h-11 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary transition-all shadow-sm flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined text-[16px]">verified</span>
            <span>Sign Independent Witness Attestation</span>
          </button>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="observer" />
    </div>
  );
};
