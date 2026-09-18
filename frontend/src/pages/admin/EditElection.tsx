import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Plus, Edit2, ListOrdered, UserCheck, ShieldAlert, Save } from 'lucide-react';

export const EditElection: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const candidates = [
    {
      id: 'c1',
      name: 'Dr. Elena Sterling',
      party: 'Independent Civic Coalition',
      position: 'City Council - District 4',
      status: 'verified' as const,
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200'
    },
    {
      id: 'c2',
      name: 'Marcus Thorne',
      party: 'Progressive Alliance',
      position: 'City Council - District 4',
      status: 'verified' as const,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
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
            <span className="text-ink-muted">DOCKET REF:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">#{id || 'EL-2026-004'}</span>
          </div>
        </div>

        {/* Edit Card */}
        <CivicCard
          headerPrefix="// DOCKET MAINTENANCE & SLATE"
          title="ELECTORAL CONFIGURATION REVISION"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Candidate Slate & Parameters
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Revise verified candidates, ordering algorithms, and docket metadata prior to poll opening.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <BrutalistButton
                  type="button"
                  variant="outline"
                  onClick={() => navigate(`/admin/elections/${id || '1'}/ordering`)}
                  icon={<ListOrdered size={14} />}
                >
                  ORDERING
                </BrutalistButton>
                <BrutalistButton
                  type="button"
                  variant="primary"
                  onClick={() => navigate(`/admin/elections/${id || '1'}/add-candidate`)}
                  icon={<Plus size={14} />}
                >
                  ADD CANDIDATE
                </BrutalistButton>
              </div>
            </div>

            {/* Candidate Punch-cards */}
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink block">
                Official Certified Candidates ({candidates.length})
              </span>

              {candidates.map((candidate, idx) => (
                <div
                  key={candidate.id}
                  className="border-2 border-ink p-4 bg-paper flex items-center justify-between shadow-brutal-sm hover:translate-x-0.5 transition-transform"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-8 h-8 bg-ink text-paper font-mono text-xs font-bold flex items-center justify-center flex-shrink-0">
                      #{idx + 1}
                    </div>
                    <img
                      src={candidate.avatar}
                      alt={candidate.name}
                      className="w-12 h-12 border-2 border-ink object-cover"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-extrabold text-sm md:text-base text-ink uppercase">
                          {candidate.name}
                        </h3>
                        <StatusStamp status={candidate.status} label="CERTIFIED" />
                      </div>
                      <p className="font-mono text-xs text-ink-secondary mt-0.5">
                        {candidate.party} • {candidate.position}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <BrutalistButton
                      type="button"
                      variant="outline"
                      onClick={() => navigate(`/admin/elections/${id || '1'}/edit-candidate/${candidate.id}`)}
                      icon={<Edit2 size={13} />}
                    >
                      EDIT
                    </BrutalistButton>
                  </div>
                </div>
              ))}
            </div>

            {/* Warning Callout */}
            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldAlert size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">Pre-Genesis Revision Gate</span>
                <p className="font-sans text-ink-secondary">
                  Modifications made here will update the local draft contract. Once the genesis block countdown expires, all candidate metadata is mathematically locked.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/dashboard')}
                icon={<ArrowLeft size={16} />}
              >
                DISCARD / RETURN
              </BrutalistButton>
              <BrutalistButton
                type="button"
                variant="primary"
                onClick={() => {
                  navigate('/admin/dashboard');
                }}
                icon={<Save size={16} />}
              >
                SAVE DOCKET REVISION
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
