import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Check, MapPin, Calendar, CheckCircle2, FileText, ArrowRight } from 'lucide-react';

export const CandidateDetails: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        {/* Step Indicator Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b-2 border-ink pb-4">
          <div className="flex items-center gap-2">
            <span className="bg-ink text-paper font-mono text-xs font-bold px-2 py-0.5">
              DOSSIER FILE
            </span>
            <span className="font-mono text-xs text-ink-muted uppercase">
              CANDIDATE NOMINATION ID: #{id || 'CAN-01'}
            </span>
          </div>
          <StatusStamp status="verified" label="NOMINATION CERTIFIED" size="sm" />
        </div>

        {/* Candidate Dossier Card */}
        <CivicCard
          headerPrefix="// BALLOT PROFILE"
          title="OFFICIAL ELECTORAL DOSSIER"
          shadow="lg"
          className="w-full"
        >
          <div className="space-y-6">
            {/* Top Profile Header */}
            <div className="flex flex-col md:flex-row gap-6 border-b-2 border-ink pb-6">
              {/* Portrait */}
              <div className="w-full md:w-48 aspect-[3/4] border-2 border-ink bg-canvas overflow-hidden shrink-0">
                <img
                  className="w-full h-full object-cover"
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop"
                  alt="Dr. Helena Vance"
                />
              </div>

              {/* Identity Details */}
              <div className="flex-1 space-y-3 flex flex-col justify-center">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 bg-ink text-paper uppercase">
                    INDEPENDENT ALLIANCE
                  </span>
                  <span className="font-mono text-xs text-ink-muted uppercase">
                    BALLOT POSITION #1
                  </span>
                </div>
                <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase text-ink">
                  Dr. Helena Vance
                </h1>
                <p className="font-sans text-sm text-ink-secondary leading-relaxed">
                  Strategic Governance, Sovereign Digital Infrastructure & Distributed Energy Systems.
                </p>

                <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs text-ink">
                  <div className="flex items-center gap-1.5 border border-wire-subtle bg-canvas px-3 py-1">
                    <Calendar size={14} className="text-ink-muted" />
                    <span>AGE: 44</span>
                  </div>
                  <div className="flex items-center gap-1.5 border border-wire-subtle bg-canvas px-3 py-1">
                    <MapPin size={14} className="text-ink-muted" />
                    <span>PRECINCT: DISTRICT 04</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Policy Pillars */}
            <div className="space-y-4">
              <h2 className="font-display font-bold text-lg uppercase text-ink">
                Sovereign Platform & Policy Pillars
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-canvas border-2 border-ink space-y-2">
                  <span className="font-mono text-[10px] font-bold text-ink-muted uppercase block">
                    PILLAR 01
                  </span>
                  <h3 className="font-display font-bold text-sm uppercase text-ink">
                    Civic Cryptography
                  </h3>
                  <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                    Mandate mathematical zero-knowledge verification for all public municipal procurements and budgets.
                  </p>
                </div>

                <div className="p-4 bg-canvas border-2 border-ink space-y-2">
                  <span className="font-mono text-[10px] font-bold text-ink-muted uppercase block">
                    PILLAR 02
                  </span>
                  <h3 className="font-display font-bold text-sm uppercase text-ink">
                    Municipal Grid
                  </h3>
                  <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                    Deploy decentralized micro-grids for 100% municipal energy autonomy across all public schools and hospitals.
                  </p>
                </div>

                <div className="p-4 bg-canvas border-2 border-ink space-y-2">
                  <span className="font-mono text-[10px] font-bold text-ink-muted uppercase block">
                    PILLAR 03
                  </span>
                  <h3 className="font-display font-bold text-sm uppercase text-ink">
                    Open Infrastructure
                  </h3>
                  <p className="font-sans text-xs text-ink-secondary leading-relaxed">
                    Abolish proprietary software in public administration in favor of open-source sovereign protocols.
                  </p>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t-2 border-ink flex flex-col sm:flex-row items-center gap-3">
              <BrutalistButton
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => navigate(-1)}
                icon={<CheckCircle2 size={18} />}
              >
                SELECT & RETURN TO OFFICIAL BALLOT
              </BrutalistButton>
              <BrutalistButton
                variant="outline"
                size="lg"
                fullWidth
                onClick={() => navigate('/voter/elections')}
                icon={<ArrowLeft size={18} />}
              >
                BACK TO ELECTIONS LIST
              </BrutalistButton>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
