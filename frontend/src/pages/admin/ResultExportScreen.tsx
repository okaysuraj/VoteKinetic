import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ResultExportScreen = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [activeFormat, setActiveFormat] = useState<'pdf' | 'csv' | 'json'>('pdf');
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(`Election results exported as .${activeFormat.toUpperCase()} with cryptographic ledger signature.`);
    }, 1000);
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'close', onClick: () => navigate(-1) },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate(-1)} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Export Results</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Download cryptographically signed election audit bundles and tallies.
          </p>
        </div>

        {/* Format Selector */}
        <div className="grid grid-cols-3 gap-3">
          {(['pdf', 'csv', 'json'] as const).map((fmt) => (
            <button
              key={fmt}
              onClick={() => setActiveFormat(fmt)}
              className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all ${
                activeFormat === fmt ? 'border-2 border-primary bg-secondary-container/10 font-bold' : 'border-outline-variant bg-surface-container-lowest text-on-surface-variant'
              }`}
            >
              <span className="material-symbols-outlined text-[24px]">
                {fmt === 'pdf' ? 'picture_as_pdf' : fmt === 'csv' ? 'table_view' : 'code'}
              </span>
              <span className="text-xs uppercase font-mono">{fmt}</span>
            </button>
          ))}
        </div>

        {/* Export Action Card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-4">
          <h3 className="font-bold text-xs md:text-sm text-primary">Cryptographic Bundle Inclusions</h3>
          <ul className="text-xs text-on-surface-variant space-y-2">
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#166534] text-[16px]">check_circle</span>
              <span>Merkle Tree Root Hash Verification</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#166534] text-[16px]">check_circle</span>
              <span>Full Precinct Tabulation Matrix</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#166534] text-[16px]">check_circle</span>
              <span>ZKP Consensus Attestation Keys</span>
            </li>
          </ul>

          <button 
            onClick={handleExport}
            disabled={isExporting}
            className="w-full h-12 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-[18px]">download</span>
            <span>{isExporting ? 'Generating Signature...' : `Download Signed .${activeFormat.toUpperCase()} Bundle`}</span>
          </button>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
