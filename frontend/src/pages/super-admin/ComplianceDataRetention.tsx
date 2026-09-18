import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { 
  Database, 
  ShieldCheck, 
  ArrowLeft, 
  Save, 
  Lock, 
  FileCheck, 
  AlertTriangle,
  Clock,
  Archive
} from 'lucide-react';

export const ComplianceDataRetention: React.FC = () => {
  const navigate = useNavigate();
  const [standard, setStandard] = useState('VVSG 2.0 (Federal Voluntary Voting System Guidelines)');
  const [retentionYears, setRetentionYears] = useState(7);
  const [legalHold, setLegalHold] = useState(false);
  const [autoShred, setAutoShred] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/super-admin" className="hover:text-ink hover:underline">
            PLATFORM
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            COMPLIANCE & RETENTION POLICIES
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="verified" label="WORM COMPLIANCE ACTIVE" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // STATUTORY LEGAL REPOSITORY
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                COMPLIANCE & DATA RETENTION
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-xl leading-relaxed">
                Configure statutory WORM (Write-Once-Read-Many) retention windows, federal voting system standards, and cryptographic data lifecycle disposal policies.
              </p>
            </div>

            <Link to="/super-admin">
              <BrutalistButton variant="secondary" size="md">
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                Root Console
              </BrutalistButton>
            </Link>
          </div>
        </section>

        {/* Retention Form */}
        <form onSubmit={handleSave} className="space-y-6">
          <div className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-6">
            <div className="border-b-2 border-ink pb-3 flex items-center justify-between">
              <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
                <Archive className="w-4 h-4" />
                Statutory Governance Framework
              </h2>
              <span className="font-mono text-xs text-ink-muted">
                SECTION 01 / 02
              </span>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase block">
                  Applicable Compliance Standard *
                </label>
                <select 
                  value={standard}
                  onChange={(e) => setStandard(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-canvas border-2 border-ink font-sans text-xs focus:outline-none focus:ring-1 focus:ring-ink"
                >
                  <option>VVSG 2.0 (Federal Voluntary Voting System Guidelines)</option>
                  <option>GDPR Article 9 (Special Category Data Anonymization)</option>
                  <option>SOC 2 Type II Statutory WORM Archive</option>
                  <option>State Jurisdictional Custom Legal Hold</option>
                </select>
              </div>

              <div className="space-y-2 border-t-2 border-ink pt-4">
                <div className="flex items-center justify-between">
                  <label className="font-mono text-xs font-bold text-ink uppercase block">
                    Immutable WORM Retention Period ({retentionYears} Years)
                  </label>
                  <span className="font-mono text-xs font-bold text-civic-blue">
                    {retentionYears * 365} DAYS ENFORCED
                  </span>
                </div>
                <input 
                  type="range"
                  min="1"
                  max="25"
                  value={retentionYears}
                  onChange={(e) => setRetentionYears(Number(e.target.value))}
                  className="w-full accent-ink cursor-pointer"
                />
                <div className="flex justify-between font-mono text-[10px] text-ink-muted">
                  <span>1 Year (Minimal)</span>
                  <span>7 Years (Federal Default)</span>
                  <span>25 Years (Perpetual Civic Archive)</span>
                </div>
              </div>
            </div>

            {/* Cryptographic Shredding & Legal Hold */}
            <div className="border-t-2 border-ink pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-sm uppercase text-ink flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Legal Hold & Cryptographic Shredding
                </h3>
                <span className="font-mono text-xs text-ink-muted">
                  SECTION 02 / 02
                </span>
              </div>

              <div className="space-y-3">
                <div className="bg-canvas border-2 border-ink p-4 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-display font-bold text-xs uppercase text-ink">
                      Active Statutory Legal Hold
                    </h4>
                    <p className="font-sans text-xs text-ink-secondary">
                      Freezes all automated purge routines and prevents any archive deletion during active litigation.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLegalHold(!legalHold)}
                    className={`w-12 h-6 border-2 border-ink relative transition-colors ${
                      legalHold ? 'bg-ink' : 'bg-paper'
                    }`}
                  >
                    <div 
                      className={`w-4 h-4 border border-ink transition-transform ${
                        legalHold ? 'bg-paper translate-x-6' : 'bg-ink translate-x-0.5'
                      }`} 
                    />
                  </button>
                </div>

                <div className="bg-canvas border-2 border-ink p-4 flex items-center justify-between gap-4">
                  <div>
                    <h4 className="font-display font-bold text-xs uppercase text-ink">
                      Cryptographic Shredding on Expiry
                    </h4>
                    <p className="font-sans text-xs text-ink-secondary">
                      Destroys ephemeral salt keys when the retention window closes to ensure zero post-statutory exposure.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAutoShred(!autoShred)}
                    className={`w-12 h-6 border-2 border-ink relative transition-colors ${
                      autoShred ? 'bg-ink' : 'bg-paper'
                    }`}
                  >
                    <div 
                      className={`w-4 h-4 border border-ink transition-transform ${
                        autoShred ? 'bg-paper translate-x-6' : 'bg-ink translate-x-0.5'
                      }`} 
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Commit */}
            <div className="border-t-2 border-ink pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="font-mono text-xs text-ink-secondary">
                // Retention policies are signed and sealed to genesis block.
              </span>

              <BrutalistButton 
                type="submit" 
                variant="primary" 
                size="md"
                className="w-full sm:w-auto"
              >
                <Save className="w-4 h-4 mr-1.5" />
                {saved ? 'POLICIES RATIFIED' : 'Ratify Retention Policies'}
              </BrutalistButton>
            </div>
          </div>
        </form>
      </main>

      <CivicFooter />
    </div>
  );
};
