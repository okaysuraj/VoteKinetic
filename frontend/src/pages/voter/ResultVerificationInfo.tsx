import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export const ResultVerificationInfo = () => {
  const navigate = useNavigate();
  const [receiptCode, setReceiptCode] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const handleVerify = () => {
    if (!receiptCode.trim()) return;
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsVerified(true);
    }, 1200);
  };

  return (
    <div className="bg-[#f9f9fc] text-on-surface min-h-screen flex flex-col font-sans">
      {/* TopNavBar */}
      <header className="bg-white border-b border-outline-variant w-full sticky top-0 z-50">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-headline-md font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/voter/dashboard')}>
            VOTEKINETIC
          </div>
          <nav className="hidden md:flex gap-8 items-center text-sm font-medium">
            <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/voter/dashboard">Dashboard</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/voter/my-elections">Ballots</Link>
            <Link className="text-secondary border-b-2 border-secondary pb-1 font-semibold" to="/voter/integrity">Results</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors" to="/voter/verification">Resources</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link to="/voter/notifications" className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">notifications</Link>
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer hover:text-primary transition-colors">help_outline</span>
            <Link to="/voter/profile" className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">account_circle</Link>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[1440px] w-full mx-auto px-6 md:px-10 py-8 flex flex-col gap-8">
        <div>
          <h1 className="text-3xl font-bold text-primary mb-2">Mathematical Integrity & Verification</h1>
          <p className="text-xs md:text-sm text-on-surface-variant max-w-3xl leading-relaxed">
            Our cryptographic framework ensures that every vote is cast-as-intended, recorded-as-cast, and tallied-as-recorded without compromising voter anonymity.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Verify Your Receipt Card */}
            <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-sm">
              <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider mb-2">
                <span className="material-symbols-outlined text-[18px] text-secondary">verified_user</span>
                <span>Verify Your Receipt</span>
              </div>
              <p className="text-xs text-on-surface-variant mb-5 leading-relaxed">
                Enter your anonymous hash to confirm your ballot reached the immutable ledger.
              </p>

              <div className="space-y-3 mb-5">
                <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Receipt ID</label>
                <input 
                  type="text"
                  placeholder="VK-XXXX-XXXX-XXXX"
                  value={receiptCode}
                  onChange={(e) => setReceiptCode(e.target.value)}
                  className="w-full px-4 py-3 border border-outline-variant rounded-lg font-mono text-xs uppercase focus:outline-none focus:border-primary"
                />
                <button 
                  onClick={handleVerify}
                  disabled={isVerifying}
                  className="w-full py-3.5 bg-[#001b44] hover:bg-[#002d72] text-white font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-2 shadow-sm active:scale-95"
                >
                  <span>{isVerifying ? 'Verifying Proof...' : (isVerified ? 'Proof Verified on Chain' : 'Verify Receipt Status')}</span>
                </button>
              </div>

              <div className="border-t border-outline-variant pt-4 space-y-2 text-[11px] text-on-surface-variant">
                <p className="font-bold text-primary mb-1">Verification Facts</p>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[14px]">info</span>
                  <span>Your receipt contains no personal ID.</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[14px]">info</span>
                  <span>Hash validated by 12 independent nodes.</span>
                </div>
              </div>
            </div>

            {/* Recent Activity Card */}
            <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider">Recent Activity</h4>
                <div className="w-2 h-2 rounded-full bg-secondary"></div>
              </div>
              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-outline text-[16px] mt-0.5">lock</span>
                  <div>
                    <p className="font-mono font-bold text-primary">Hash verified: b7a9...f42c</p>
                    <p className="text-[10px] text-on-surface-variant">2 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <span className="material-symbols-outlined text-outline text-[16px] mt-0.5">lock</span>
                  <div>
                    <p className="font-mono font-bold text-primary">ZK-Proof generated: e192...8b1a</p>
                    <p className="text-[10px] text-on-surface-variant">5 minutes ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {/* The Math Behind the Vote */}
            <div className="bg-white border border-outline-variant rounded-2xl p-6 md:p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#001b44] text-white flex items-center justify-center font-bold text-lg font-mono">
                  Σ
                </div>
                <div>
                  <h3 className="text-base font-bold text-primary">The Math Behind the Vote</h3>
                  <p className="text-xs text-on-surface-variant">Ensuring 100% accuracy through verifiable computation.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs leading-relaxed">
                <div>
                  <h4 className="font-bold text-primary mb-1">Zero-Knowledge Proofs (ZKP)</h4>
                  <p className="text-on-surface-variant mb-3">
                    ZKPs allow the system to prove that a vote is valid (e.g., only one selection was made) without revealing which selection was made. This maintains total secrecy while guaranteeing rules are followed.
                  </p>
                  <div className="p-3 bg-[#f0f0f3] rounded-lg border-l-2 border-[#115cb9] italic text-primary">
                    "We prove knowledge without revealing information."
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-primary mb-1">Homomorphic Encryption</h4>
                  <p className="text-on-surface-variant mb-3">
                    This advanced encryption allows mathematical operations to be performed on encrypted data. We can add up all the encrypted votes to get a final tally, which is then decrypted only once — ensuring no individual vote is ever seen in the clear.
                  </p>
                  <div className="p-3 bg-[#f0f0f3] rounded-lg border-l-2 border-[#115cb9] italic text-primary">
                    "Summing the results while they remain encrypted."
                  </div>
                </div>
              </div>
            </div>

            {/* Tally Integrity Process */}
            <div className="bg-white border border-outline-variant rounded-2xl p-6 md:p-8 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-base font-bold text-primary">Tally Integrity Process</h3>
                <span className="material-symbols-outlined text-outline text-[28px]">account_tree</span>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-[#f0f0f3] flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#1a1c1e] text-white flex items-center justify-center font-bold text-xs shrink-0">
                    1
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-xs">Vote Encrypted</h4>
                    <p className="text-[11px] text-on-surface-variant">At the device level using voter's public key.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#f0f0f3] flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#1a1c1e] text-white flex items-center justify-center font-bold text-xs shrink-0">
                    2
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-xs">Audit Trail Logged</h4>
                    <p className="text-[11px] text-on-surface-variant">Hash posted to decentralized immutable ledger.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#f0f0f3] flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#1a1c1e] text-white flex items-center justify-center font-bold text-xs shrink-0">
                    3
                  </div>
                  <div>
                    <h4 className="font-bold text-primary text-xs">Homomorphic Summation</h4>
                    <p className="text-[11px] text-on-surface-variant">Aggregating votes while still encrypted.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#115cb9] text-white flex items-center gap-4 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-white text-[#115cb9] flex items-center justify-center font-bold text-xs shrink-0">
                    4
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs">Final Decryption</h4>
                    <p className="text-[11px] text-white/80">Result certified by independent audit nodes.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* HSM Circuit Graphic Banner */}
        <div className="relative rounded-2xl overflow-hidden shadow-sm h-48 flex items-end p-6 border border-outline-variant bg-[#001b44]">
          <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200')" }}></div>
          <div className="relative z-10 text-white font-semibold text-xs flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">memory</span>
            <span>Institutional Hardware Security Modules (HSM) ensure key integrity.</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-outline-variant mt-auto">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-6 flex flex-col md:flex-row justify-between items-center text-xs text-on-surface-variant gap-4">
          <div className="flex items-center gap-4">
            <span className="font-bold text-primary text-sm">VOTEKINETIC</span>
            <span>© 2024 VOTEKINETIC Institutional Integrity System. All rights reserved.</span>
          </div>
          <div className="flex flex-wrap gap-6">
            <a className="hover:text-primary transition-colors" href="#">Security Disclosures</a>
            <a className="hover:text-primary transition-colors" href="#">Institutional Terms</a>
            <a className="hover:text-primary transition-colors" href="#">Audit Logs</a>
            <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
