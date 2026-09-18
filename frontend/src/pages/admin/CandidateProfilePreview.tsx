import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, CheckCircle2, Award, UserCheck, ShieldCheck, FileText } from 'lucide-react';

export const CandidateProfilePreview: React.FC = () => {
  const navigate = useNavigate();
  const { id, candidateId } = useParams();

  const profile = {
    name: 'Dr. Elena Sterling',
    title: 'City Council Representative',
    district: 'Metropolitan Precinct 04',
    party: 'Independent Civic Coalition',
    ballotId: 'CAN-8492A-SEC',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
    bio: 'Promoting community-driven infrastructure, open government datasets, and cryptographic auditing for municipal appropriations.',
    priorities: [
      'Digital Municipal Infrastructure & Open Source Public Services',
      'Community Solar Energy & Resilient Grid Micro-generation',
      'Citizen-Led Participatory Budgeting & Sovereign Audit Portals'
    ]
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to={id ? `/admin/elections/${id}/edit` : '/admin/dashboard'}
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Candidate Registry</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted">BALLOT ID:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">#{profile.ballotId}</span>
          </div>
        </div>

        {/* Candidate Preview Card */}
        <CivicCard
          headerPrefix="// VOTER BALLOT PREVIEW"
          title="CERTIFIED CANDIDATE CARD"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Ballot Card Rendering
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Preview exactly how this candidate profile is displayed inside the citizen balloting machine.
                </p>
              </div>
              <StatusStamp status="verified" label="OFFICIALLY ACCREDITED" />
            </div>

            {/* Official Ballot Dossier Card */}
            <div className="border-2 border-ink bg-paper p-5 space-y-5 shadow-brutal-sm">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="w-28 h-28 border-2 border-ink object-cover flex-shrink-0"
                />
                <div className="space-y-1.5 text-center sm:text-left flex-grow">
                  <div className="inline-block bg-ink text-paper font-mono text-[10px] font-bold px-2 py-0.5 uppercase">
                    {profile.party}
                  </div>
                  <h3 className="font-display font-black text-2xl text-ink uppercase">
                    {profile.name}
                  </h3>
                  <p className="font-mono text-xs text-ink-secondary font-bold">
                    {profile.title} • {profile.district}
                  </p>
                  <p className="font-sans text-xs text-ink-secondary leading-relaxed pt-1">
                    {profile.bio}
                  </p>
                </div>
              </div>

              {/* Policy Priorities */}
              <div className="border-t border-ink/20 pt-4 space-y-2">
                <span className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5">
                  <Award size={14} /> Certified Policy Pillars
                </span>
                <div className="space-y-1.5">
                  {profile.priorities.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs font-sans">
                      <span className="font-mono font-bold text-ink">#{idx + 1}</span>
                      <span className="text-ink">{item}</span>
                    </div>
                  ))}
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
                BACK TO EDIT
              </BrutalistButton>
              <BrutalistButton
                type="button"
                variant="primary"
                onClick={() => navigate(-1)}
                icon={<CheckCircle2 size={16} />}
              >
                CONFIRM & RATIFY CANDIDATE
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
