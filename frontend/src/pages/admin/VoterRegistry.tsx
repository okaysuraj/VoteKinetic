import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Users, Upload, UserPlus, Search, Shield, ArrowLeft } from 'lucide-react';

export const VoterRegistry: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const voters = [
    {
      id: 'VK-8472-91A',
      name: 'Sarah Jenkins',
      district: 'District 4 - North',
      registrationDate: '2025-10-14',
      status: 'verified',
      keyHash: '0x889a...21f0'
    },
    {
      id: 'VK-3921-44B',
      name: 'Michael Chen',
      district: 'District 2 - Central',
      registrationDate: '2026-01-22',
      status: 'pending',
      keyHash: '0x33b1...99e2'
    },
    {
      id: 'VK-9932-12A',
      name: 'Emily Watson',
      district: 'District 1 - West',
      registrationDate: '2026-02-10',
      status: 'verified',
      keyHash: '0x991a...77b1'
    },
    {
      id: 'VK-1092-88C',
      name: 'Marcus Thorne',
      district: 'District 4 - North',
      registrationDate: '2026-03-01',
      status: 'verified',
      keyHash: '0x71dc...55a9'
    }
  ];

  const filteredVoters = voters.filter(v => 
    v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.district.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/admin/dashboard" className="hover:text-ink hover:underline">
            ADMIN CONSOLE
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            VOTER ROSTER DIRECTORY
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp status="live" label="ROSTER AUDITED" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // NATIONAL CIVIC REGISTER SYNC
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                VOTER ACCREDITATION REGISTRY
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1 max-w-xl leading-relaxed">
                Cryptographically certified electors authorized to receive blinded ballots for current election cycles.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link to="/admin/voters/import">
                <BrutalistButton variant="secondary" size="md" iconLeft={<Upload size={16} />}>
                  IMPORT CSV
                </BrutalistButton>
              </Link>
              <Link to="/admin/voters/manual-add">
                <BrutalistButton variant="civic" size="md" iconLeft={<UserPlus size={16} />}>
                  MANUAL ENROLL
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Search & Filter Bar */}
        <div className="bg-paper border-2 border-ink p-4 flex items-center gap-3">
          <Search size={18} className="text-ink-secondary shrink-0" />
          <input
            type="text"
            placeholder="Search by voter name, registration ID (e.g. VK-8472), or district..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full font-mono text-xs md:text-sm bg-transparent text-ink placeholder:text-ink-muted focus:outline-none"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="font-mono text-xs text-ink-muted hover:text-ink font-bold"
            >
              [CLEAR]
            </button>
          )}
        </div>

        {/* Roster Ledger Table Card */}
        <CivicCard
          headerPrefix="// VOTER DIRECTORY"
          title={`ACCREDITED ELECTORS (${filteredVoters.length})`}
          shadow="lg"
        >
          <div className="space-y-3">
            {filteredVoters.map((voter) => (
              <div
                key={voter.id}
                className="p-4 border-2 border-wire-hairline hover:border-ink bg-canvas flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-display font-bold text-base text-ink uppercase">
                      {voter.name}
                    </span>
                    <StatusStamp 
                      status={voter.status === 'verified' ? 'verified' : 'pending'} 
                      label={voter.status} 
                      size="sm" 
                    />
                  </div>
                  <div className="font-mono text-xs text-ink-secondary flex flex-wrap gap-x-3 gap-y-1">
                    <span>DISTRICT: {voter.district}</span>
                    <span>•</span>
                    <span>SERIAL ID: <strong className="text-ink">{voter.id}</strong></span>
                    <span>•</span>
                    <span>ENROLLED: {voter.registrationDate}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-[11px] text-ink-muted hidden md:inline">
                    KEY: {voter.keyHash}
                  </span>
                  <button
                    onClick={() => alert(`Reviewing identity credentials for ${voter.name}`)}
                    className="px-3 py-1.5 border-2 border-ink bg-paper hover:bg-zinc-100 font-display font-bold text-xs uppercase"
                  >
                    INSPECT DOSSIER
                  </button>
                </div>
              </div>
            ))}
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
