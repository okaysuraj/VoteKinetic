import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { 
  CheckCircle2, 
  ShieldCheck, 
  Download, 
  ArrowLeft, 
  Hash, 
  FileCheck2, 
  Layers, 
  Cpu, 
  Share2,
  Lock
} from 'lucide-react';

export const ObserverResultsView: React.FC = () => {
  const navigate = useNavigate();
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const election = {
    id: 'VK-2024-GBL-001',
    title: 'National Presidential Election 2024',
    jurisdiction: 'Federal Electoral Commission',
    certifiedAt: '2024-11-20 22:04:19 UTC',
    merkleRoot: '0x8f2a9914c1e028b8d4f09281a8b417c80214ef',
    totalBallots: '1,402,891',
    validBallots: '1,402,891',
    invalidBallots: '0'
  };

  const candidates = [
    { 
      name: 'Dr. Helena Vance', 
      party: 'Infrastructure & Digital Rights Coalition', 
      pct: '54.2%', 
      votes: '760,200', 
      winner: true,
      proofHash: '0x7a81...b2f1'
    },
    { 
      name: 'Marcus Thorne', 
      party: 'Liberty Front Alliance', 
      pct: '45.8%', 
      votes: '642,691', 
      winner: false,
      proofHash: '0x3c99...e4d0'
    }
  ];

  const handleExportAuditManifest = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/observer/elections" className="hover:text-ink hover:underline">
            OBSERVER ROSTER
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            CERTIFIED RESULTS AUDIT
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="verified" label="MATHEMATICALLY CERTIFIED TALLY" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // FINAL QUORUM TABULATION
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                CERTIFIED AUDIT RESULTS
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Independent witness reconciliation of decrypted zero-knowledge ballots. All tally proofs have been validated against the consensus ledger state.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton 
                variant="primary" 
                size="md"
                onClick={handleExportAuditManifest}
              >
                <Download className="w-4 h-4 mr-1.5" />
                {downloadSuccess ? 'EXPORTING DOSSIER...' : 'Export Audit Dossier'}
              </BrutalistButton>
              <Link to="/observer/tally-audit">
                <BrutalistButton variant="secondary" size="md">
                  <Hash className="w-4 h-4 mr-1.5" />
                  Inspect Block Hashes
                </BrutalistButton>
              </Link>
            </div>
          </div>

          {/* Cryptographic Ledger Receipt Strip */}
          <div className="mt-6 pt-4 border-t-2 border-ink grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
            <div>
              <span className="text-[10px] text-ink-muted uppercase block">Election Identifier</span>
              <span className="font-bold text-ink">{election.id}</span>
            </div>
            <div>
              <span className="text-[10px] text-ink-muted uppercase block">Certified Timestamp</span>
              <span className="font-bold text-ink">{election.certifiedAt}</span>
            </div>
            <div>
              <span className="text-[10px] text-ink-muted uppercase block">Merkle Tree Root Digest</span>
              <span className="font-bold text-civic-blue truncate block" title={election.merkleRoot}>
                {election.merkleRoot}
              </span>
            </div>
          </div>
        </section>

        {/* Certified Candidate Slates */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-extrabold text-base md:text-lg uppercase text-ink flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Tabulated Candidate Slates
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              TOTAL ACCREDITED VOTES: {election.totalBallots}
            </span>
          </div>

          {candidates.map((c, idx) => (
            <div 
              key={idx}
              className={`bg-paper border-2 p-6 transition-all ${
                c.winner ? 'border-ink shadow-brutal ring-2 ring-emerald-600/30' : 'border-ink shadow-sm'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-ink-muted bg-canvas border border-ink/40 px-2 py-0.5">
                      CANDIDATE #{idx + 1}
                    </span>
                    {c.winner && (
                      <span className="px-2.5 py-0.5 font-mono text-[10px] font-extrabold bg-emerald-700 text-white uppercase tracking-wider">
                        CERTIFIED WINNER
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-extrabold text-xl text-ink">
                    {c.name}
                  </h3>
                  <p className="font-sans text-xs text-ink-secondary">
                    {c.party}
                  </p>
                </div>

                <div className="text-left sm:text-right font-mono">
                  <span className="text-2xl md:text-3xl font-display font-black text-ink block">
                    {c.pct}
                  </span>
                  <span className="text-xs text-ink-secondary font-bold">
                    {c.votes} VERIFIED VOTES
                  </span>
                  <span className="text-[10px] text-ink-muted block mt-0.5">
                    Proof: {c.proofHash}
                  </span>
                </div>
              </div>

              {/* High-Contrast Vote Share Meter */}
              <div className="mt-4 w-full bg-canvas border border-ink h-3 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${c.winner ? 'bg-ink' : 'bg-ink/50'}`}
                  style={{ width: c.pct }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Cryptographic Proof Verification Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <CivicCard
            headerPrefix="// MATHEMATICAL INTEGRITY"
            title="ZK-SNARK BATCH PROOFS"
            shadow="default"
          >
            <div className="text-2xl font-display font-extrabold text-ink my-1">
              100.0%
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [ALL PROOFS VERIFIED]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// DOUBLE-VOTE PREVENTION"
            title="NULLIFIER COLLISION AUDIT"
            shadow="default"
          >
            <div className="text-2xl font-display font-extrabold text-ink my-1">
              0 REJECTED
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [ZERO DUPLICATIONS]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// SHAMIR THRESHOLD"
            title="TRUSTEE RECONSTRUCTION"
            shadow="default"
          >
            <div className="text-2xl font-display font-extrabold text-ink my-1">
              3 of 5 KEYS
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [QUORUM SATISFIED]
            </p>
          </CivicCard>
        </div>

        {/* Back Link */}
        <div className="flex justify-between items-center pt-2">
          <Link to="/observer/elections" className="inline-flex items-center gap-1.5 font-mono text-xs text-ink hover:underline font-bold">
            <ArrowLeft className="w-4 h-4" />
            RETURN TO OBSERVER DIRECTORY
          </Link>
          <span className="font-mono text-[10px] text-ink-muted uppercase">
            // RECORD REGISTERED UNDER RFC-4180 AUDIT
          </span>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
