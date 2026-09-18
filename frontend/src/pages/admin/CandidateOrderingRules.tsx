import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Shuffle, ArrowDownAZ, SlidersHorizontal, CheckCircle2, ShieldCheck, Save } from 'lucide-react';

export const CandidateOrderingRules: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [selectedRule, setSelectedRule] = useState<'randomized' | 'alphabetical' | 'manual'>('randomized');

  const rules = [
    {
      id: 'randomized',
      name: 'Rotational Latin-Square Shuffle (Recommended)',
      icon: <Shuffle size={20} />,
      tag: 'ANTI-PRIMACY BIAS',
      status: 'verified' as const,
      desc: 'Rotates candidate ordering per voting terminal using deterministic pseudo-random seeds. Completely eliminates position advantage.'
    },
    {
      id: 'alphabetical',
      name: 'Strict Alphabetical Ordering (By Surname)',
      icon: <ArrowDownAZ size={20} />,
      tag: 'STANDARD REGULATORY',
      status: 'active' as const,
      desc: 'Candidates are listed in strict lexicographical order matching accredited municipal identity records.'
    },
    {
      id: 'manual',
      name: 'Fixed Administrative Ledger Docket Order',
      icon: <SlidersHorizontal size={20} />,
      tag: 'MANUAL CONSENSUS',
      status: 'draft' as const,
      desc: 'Candidates are presented in the explicit registration sequence ratified by the municipal election board.'
    }
  ];

  const handleApply = () => {
    navigate(id ? `/admin/elections/${id}/edit` : '/admin/dashboard');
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
            <span>Return to Election Slate</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted">DOCKET:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">#{id || 'EL-2026-004'}</span>
          </div>
        </div>

        {/* Ordering Card */}
        <CivicCard
          headerPrefix="// BALLOT PRESENTATION LOGIC"
          title="CANDIDATE SLATE ORDERING POLICY"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Presentation Algorithm
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Establish the algorithmic sequence in which candidates appear on citizen digital ballots.
                </p>
              </div>
              <StatusStamp status="active" label="ALGORITHM READY" />
            </div>

            {/* Rules Selector */}
            <div className="space-y-3">
              {rules.map((rule) => (
                <div
                  key={rule.id}
                  onClick={() => setSelectedRule(rule.id as any)}
                  className={`border-2 border-ink p-4 cursor-pointer transition-all ${
                    selectedRule === rule.id
                      ? 'bg-paper shadow-brutal-sm'
                      : 'bg-canvas hover:bg-bone'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-4 h-4 rounded-full border-2 border-ink flex items-center justify-center ${
                        selectedRule === rule.id ? 'bg-ink' : 'bg-transparent'
                      }`}>
                        {selectedRule === rule.id && <div className="w-1.5 h-1.5 bg-paper rounded-full" />}
                      </div>
                      <span className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1.5">
                        {rule.icon}
                        {rule.name}
                      </span>
                    </div>
                    <StatusStamp status={rule.status} label={rule.tag} />
                  </div>
                  <p className="font-sans text-xs text-ink-secondary pl-7">
                    {rule.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Security Advisory */}
            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldCheck size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">Electoral Fairness Ratification</span>
                <p className="font-sans text-ink-secondary">
                  Randomized rotational ordering eliminates up to 4.2% ballot primacy bias. The shuffle seed is derived from each voter's blinded zero-knowledge session proof.
                </p>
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
                CANCEL
              </BrutalistButton>
              <BrutalistButton
                type="button"
                variant="primary"
                onClick={handleApply}
                icon={<Save size={16} />}
              >
                ENFORCE ORDERING POLICY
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
