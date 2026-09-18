import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Download, FileText, FileSpreadsheet, Code2, CheckCircle2, ShieldCheck, Stamp } from 'lucide-react';

export const ResultExportScreen: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [activeFormat, setActiveFormat] = useState<'pdf' | 'csv' | 'json'>('pdf');
  const [isExporting, setIsExporting] = useState(false);

  const formats = [
    {
      id: 'pdf' as const,
      name: 'Official Signed Certificate',
      ext: '.PDF',
      icon: <FileText size={22} />,
      desc: 'Accredited certificate bearing municipal seals, multi-signature trustee attestations, and certified vote tallies.'
    },
    {
      id: 'csv' as const,
      name: 'Precinct Tabulation Ledger',
      ext: '.CSV',
      icon: <FileSpreadsheet size={22} />,
      desc: 'Raw machine-readable ward breakdown, turnouts, invalidations, and candidate breakdown for independent tallying.'
    },
    {
      id: 'json' as const,
      name: 'Cryptographic Merkle Proof Tree',
      ext: '.JSON',
      icon: <Code2 size={22} />,
      desc: 'Full mathematical ledger bundle including genesis hash, block receipts, Groth16 Snarks, and zero-knowledge proofs.'
    }
  ];

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      alert(`Election audit bundle exported in .${activeFormat.toUpperCase()} format with valid cryptographic signature.`);
    }, 1200);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to={`/admin/elections/${id || '1'}/results`}
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Election Results</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted">EXPORT SPEC:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">FIPS 140-3 AUDIT BUNDLE</span>
          </div>
        </div>

        {/* Export Card */}
        <CivicCard
          headerPrefix="// IMMUTABLE AUDIT DATA DISPATCH"
          title="EXPORT CRYPTOGRAPHIC RESULTS BUNDLE"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Audit Bundle Extraction
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Download certified election outcomes with multi-signature cryptographic signatures for sovereign archiving.
                </p>
              </div>
              <StatusStamp status="verified" label="TALLY SEALED" />
            </div>

            {/* Format Selection Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {formats.map((fmt) => (
                <div
                  key={fmt.id}
                  onClick={() => setActiveFormat(fmt.id)}
                  className={`border-2 border-ink p-4 cursor-pointer transition-all ${
                    activeFormat === fmt.id
                      ? 'bg-ink text-paper shadow-brutal-sm'
                      : 'bg-paper text-ink hover:bg-bone'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-bold">
                      {fmt.ext}
                    </span>
                    {activeFormat === fmt.id && (
                      <span className="text-xs font-bold bg-paper text-ink px-1.5 py-0.5">
                        SELECTED
                      </span>
                    )}
                  </div>
                  <div className="mb-2">
                    {fmt.icon}
                  </div>
                  <h3 className="font-display font-extrabold text-sm uppercase mb-1">
                    {fmt.name}
                  </h3>
                  <p className={`font-sans text-[11px] leading-relaxed ${
                    activeFormat === fmt.id ? 'text-paper-muted' : 'text-ink-secondary'
                  }`}>
                    {fmt.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Inclusion Inscription List */}
            <div className="border-2 border-ink p-5 bg-paper space-y-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink block border-b border-ink/20 pb-2">
                Certified Ledger Inclusions Inside This Export
              </span>
              <div className="space-y-2 font-mono text-xs">
                <div className="flex items-center gap-2 text-ink">
                  <CheckCircle2 size={15} className="text-ink flex-shrink-0" />
                  <span>Genesis block manifest signature & timestamp proofs</span>
                </div>
                <div className="flex items-center gap-2 text-ink">
                  <CheckCircle2 size={15} className="text-ink flex-shrink-0" />
                  <span>Zero-Knowledge Snark circuit verification keys (zk-SNARK Groth16)</span>
                </div>
                <div className="flex items-center gap-2 text-ink">
                  <CheckCircle2 size={15} className="text-ink flex-shrink-0" />
                  <span>Precinct-level aggregated tabulation matrix & turnouts</span>
                </div>
                <div className="flex items-center gap-2 text-ink">
                  <CheckCircle2 size={15} className="text-ink flex-shrink-0" />
                  <span>Multi-signature threshold trustee key ceremony signatures</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
                icon={<ArrowLeft size={16} />}
              >
                RETURN
              </BrutalistButton>
              <BrutalistButton
                type="button"
                variant="primary"
                disabled={isExporting}
                onClick={handleExport}
                icon={<Download size={16} />}
              >
                {isExporting ? 'GENERATING SIGNED BUNDLE...' : `DOWNLOAD CERTIFIED ${activeFormat.toUpperCase()} BUNDLE`}
              </BrutalistButton>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
