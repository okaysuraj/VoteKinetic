import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Clock, ShieldCheck, CheckCircle2, AlertCircle, FileText } from 'lucide-react';

export const ElectionStatusHistory: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const historyEvents = [
    {
      step: '01',
      title: 'Genesis Ballot Contract Deployed',
      date: '2026-10-20 · 09:14:02 UTC',
      hash: '0x8f2a912b7741e9389201a4e15091cb9452b4129f',
      status: 'verified' as const,
      desc: 'Election parameters, quorum rules, and multi-signature trustee thresholds ratified.'
    },
    {
      step: '02',
      title: 'Candidate Slate Certified & Sealed',
      date: '2026-10-22 · 18:00:00 UTC',
      hash: '0x1c4df892401ba67210982df0912cb8491024aa81',
      status: 'verified' as const,
      desc: 'All candidate nominations locked. Ordering randomized with zero-knowledge seeds.'
    },
    {
      step: '03',
      title: 'Consensus Polling Window Activated',
      date: '2026-10-24 · 08:00:00 UTC',
      hash: '0x992b418299aa123b0927dfa5521094029411cb33',
      status: 'active' as const,
      desc: 'Peer validator nodes began ingesting and validating homomorphic encrypted ballots.'
    },
    {
      step: '04',
      title: 'Cryptographic Tally Finalization',
      date: 'Pending Poll Window Closure',
      hash: '0x0000000000000000000000000000000000000000',
      status: 'draft' as const,
      desc: 'Awaiting end of temporal window for Shamir trustee key reconstruction.'
    }
  ];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted">BALLOT DOCKET:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">#{id || 'VK-2026-GBL-001'}</span>
          </div>
        </div>

        {/* Lifecycle Card */}
        <CivicCard
          headerPrefix="// IMMUTABLE EVENT TIMELINE"
          title="ELECTORAL STATUS LIFECYCLE AUDIT"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Consensus Transition Ledger
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Step-by-step cryptographic audit record of state changes written to consensus nodes.
                </p>
              </div>
              <StatusStamp status="live" label="LEDGER AUDITED" />
            </div>

            {/* Timeline Steps */}
            <div className="space-y-4">
              {historyEvents.map((evt) => (
                <div
                  key={evt.step}
                  className="border-2 border-ink p-4 md:p-5 bg-paper space-y-3 shadow-brutal-sm"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-ink/20 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-ink text-paper font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                        {evt.step}
                      </div>
                      <div>
                        <h3 className="font-display font-extrabold text-sm md:text-base text-ink uppercase">
                          {evt.title}
                        </h3>
                        <span className="font-mono text-xs text-ink-secondary">
                          {evt.date}
                        </span>
                      </div>
                    </div>
                    <StatusStamp status={evt.status} label={evt.status.toUpperCase()} />
                  </div>

                  <p className="font-sans text-xs text-ink leading-relaxed">
                    {evt.desc}
                  </p>

                  <div className="bg-canvas border border-ink p-2 font-mono text-[11px] text-ink break-all select-all flex items-center justify-between gap-2">
                    <span>TX HASH: {evt.hash}</span>
                    <span className="text-[10px] text-ink-muted flex-shrink-0">SHA-256</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/dashboard')}
                icon={<ArrowLeft size={16} />}
              >
                RETURN TO DASHBOARD
              </BrutalistButton>
              <Link to={`/admin/elections/${id || '1'}/results`}>
                <BrutalistButton variant="primary">
                  VIEW CURRENT TALLY
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
