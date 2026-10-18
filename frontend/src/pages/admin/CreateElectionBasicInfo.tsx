import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';

import { ArrowRight, Lock, X } from 'lucide-react';

export const CreateElectionBasicInfo: React.FC = () => {
  const navigate = useNavigate();
  const [orgName] = useState('Global Democratic Initiative');
  const [title, setTitle] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('votekinetic_wizard_draft') || '{}').title || '';
    } catch {
      return '';
    }
  });
  const [description, setDescription] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('votekinetic_wizard_draft') || '{}').description || '';
    } catch {
      return '';
    }
  });

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    const currentDraft = JSON.parse(sessionStorage.getItem('votekinetic_wizard_draft') || '{}');
    const updated = { ...currentDraft, title, description };
    sessionStorage.setItem('votekinetic_wizard_draft', JSON.stringify(updated));
    navigate('/admin/create-election/step-2', { state: updated });
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-ink text-paper px-2.5 py-1 font-bold">
              STEP 01 / 06
            </span>
            <span className="font-bold text-ink uppercase">
              BASIC ELECTION PARAMETERS
            </span>
          </div>
          <Link to="/admin/dashboard" className="font-mono text-xs text-ink-muted hover:text-ink flex items-center gap-1">
            <X size={14} />
            <span>Cancel</span>
          </Link>
        </div>

        {/* Form Card */}
        <CivicCard
          headerPrefix="// DOCKET INITIATION"
          title="ELECTORAL MEASURE DEFINITION"
          shadow="lg"
        >
          <form onSubmit={handleNext} className="space-y-6">
            <div className="border-b border-wire-hairline pb-4">
              <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                Election Identification
              </h2>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Establish the public title, hosting organization, and legal manifesto for this electoral event.
              </p>
            </div>

            <div className="space-y-4">
              {/* Organization */}
              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-ink font-bold block mb-1">
                  Certifying Authority / Organization
                </label>
                <div className="p-3 bg-canvas border-2 border-wire-subtle font-mono text-xs text-ink font-semibold flex items-center justify-between">
                  <span>{orgName}</span>
                  <span className="text-[10px] text-ink-muted flex items-center gap-1">
                    <Lock size={12} />
                    LOCKED TO ROOT KEY
                  </span>
                </div>
              </div>

              {/* Title */}
              <BrutalistInput
                label="Official Election Title"
                required
                placeholder="e.g., 2026 Institutional General Assembly"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                helperText="Will appear on physical ballot headers and cryptographic receipt vouchers."
              />

              {/* Description */}
              <div className="space-y-1 text-left">
                <label className="font-mono text-xs uppercase tracking-wider text-ink font-bold block">
                  Electoral Purpose & Manifesto
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Provide explicit instructions, statutory authority, and voting guidelines for electors..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-3 bg-paper text-ink font-sans text-sm md:text-base border-2 border-ink focus:outline-none focus:border-civic-blue transition-all"
                />
              </div>
            </div>

            {/* Stepper Actions */}
            <div className="pt-6 border-t-2 border-ink flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link to="/admin/dashboard" className="w-full sm:w-auto">
                <BrutalistButton variant="secondary" size="md" className="w-full sm:w-auto">
                  DISCARD DRAFT
                </BrutalistButton>
              </Link>

              <BrutalistButton
                type="submit"
                variant="civic"
                size="md"
                iconRight={<ArrowRight size={16} />}
                className="w-full sm:w-auto"
                disabled={!title.trim()}
              >
                PROCEED TO VOTING MECHANICS
              </BrutalistButton>
            </div>
          </form>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
