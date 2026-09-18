import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { UserPlus, ArrowLeft, ShieldCheck, UserCheck, ExternalLink } from 'lucide-react';

export const CandidateList: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const candidates = [
    {
      id: 'CAN-8492',
      name: 'Dr. Julian Thorne',
      party: 'Constitutional Coalition',
      status: 'verified',
      slate: 'SLATE-01',
      platform: 'Decentralized civic governance and verifiable treasury auditing.'
    },
    {
      id: 'CAN-9011',
      name: 'Helena Vane',
      party: 'Public Digital Alliance',
      status: 'verified',
      slate: 'SLATE-02',
      platform: 'Civic infrastructure modernization and zero-knowledge privacy.'
    },
    {
      id: 'CAN-9234',
      name: 'Marcus Sterling',
      party: 'Institutional Integrity Front',
      status: 'verified',
      slate: 'SLATE-03',
      platform: 'Multi-party threshold keys and strict cryptographic observer oversight.'
    }
  ];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/admin/dashboard" className="hover:text-ink hover:underline">
            ADMIN CONSOLE
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            BALLOT CANDIDATE SLATE #{id || 'ELE-01'}
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp status="live" label="SLATE CERTIFIED" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // BALLOT DOCKET: {id || 'REF-2026-01'}
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                CERTIFIED CANDIDATE REGISTRY
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Official verified candidate slates appearing on ballots for this electoral contest.
              </p>
            </div>

            <Link to={`/admin/elections/${id || '1'}/add-candidate`}>
              <BrutalistButton variant="primary" size="md" iconLeft={<UserPlus size={16} />}>
                ADD CANDIDATE
              </BrutalistButton>
            </Link>
          </div>
        </section>

        {/* Candidate List Card */}
        <CivicCard
          headerPrefix="// BALLOT SLATES"
          title={`REGISTERED CANDIDATES (${candidates.length})`}
          shadow="lg"
        >
          <div className="space-y-4">
            {candidates.map((c) => (
              <div
                key={c.id}
                className="p-5 border-2 border-wire-hairline hover:border-ink bg-canvas flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-lg text-ink uppercase">
                      {c.name}
                    </span>
                    <StatusStamp status="verified" label="CERTIFIED" size="sm" />
                  </div>
                  <div className="font-mono text-xs font-bold text-civic-blue uppercase">
                    {c.party}
                  </div>
                  <p className="font-sans text-xs text-ink-secondary leading-relaxed max-w-xl">
                    {c.platform}
                  </p>
                  <div className="font-mono text-[10px] text-ink-muted pt-1">
                    REGISTRATION SERIAL: {c.id} // {c.slate}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => navigate(`/admin/elections/${id || '1'}/candidate/${c.id}`)}
                    className="px-3 py-1.5 border-2 border-ink bg-paper hover:bg-zinc-100 font-display font-bold text-xs uppercase"
                  >
                    MANAGE SLATE
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t-2 border-ink flex justify-between items-center text-xs font-mono">
            <Link to="/admin/dashboard" className="text-ink hover:underline flex items-center gap-1 font-bold">
              <ArrowLeft size={14} />
              <span>RETURN TO CONSOLE</span>
            </Link>
            <span className="text-ink-muted">ALL SLATES LOCKED FOR QUORUM</span>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
