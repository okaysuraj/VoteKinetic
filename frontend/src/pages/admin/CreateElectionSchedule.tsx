import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowRight, ArrowLeft, Calendar, Clock, Globe, ShieldAlert, X } from 'lucide-react';

export const CreateElectionSchedule: React.FC = () => {
  const navigate = useNavigate();
  const [startDate, setStartDate] = useState('2026-11-05');
  const [startTime, setStartTime] = useState('08:00');
  const [endDate, setEndDate] = useState('2026-11-06');
  const [endTime, setEndTime] = useState('20:00');
  const [timezone, setTimezone] = useState('UTC');
  const [allowEarlyVoting, setAllowEarlyVoting] = useState(false);

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/admin/create-election/step-4');
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Step Header */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-ink text-paper px-2.5 py-1 font-bold">
              STEP 03 / 06
            </span>
            <span className="font-bold text-ink uppercase">
              TEMPORAL VOTING WINDOW
            </span>
          </div>
          <Link to="/admin/dashboard" className="font-mono text-xs text-ink-muted hover:text-ink flex items-center gap-1">
            <X size={14} />
            <span>Cancel</span>
          </Link>
        </div>

        {/* Schedule Card */}
        <CivicCard
          headerPrefix="// PROTOCOL WINDOW TIMELINE"
          title="BALLOT ACCEPTANCE TIMELINE"
          shadow="lg"
        >
          <form onSubmit={handleNext} className="space-y-6">
            <div className="border-b border-wire-hairline pb-4">
              <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                Cryptographic Schedule
              </h2>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Define the immutable UTC timestamps during which cryptographic blinded ballots will be accepted by consensus nodes.
              </p>
            </div>

            {/* Timezone Selector */}
            <div className="bg-canvas border-2 border-ink p-4 space-y-2">
              <div className="flex items-center justify-between">
                <label className="font-mono text-xs font-bold text-ink flex items-center gap-1.5 uppercase">
                  <Globe size={14} />
                  Reference Authority Timezone
                </label>
                <StatusStamp status="verified" label="SYNCHRONIZED" />
              </div>
              <select
                value={timezone}
                onChange={(e) => setTimezone(e.target.value)}
                className="w-full bg-paper border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-bone transition-colors"
              >
                <option value="UTC">UTC (Coordinated Universal Time) — Recommended</option>
                <option value="America/New_York">EST / EDT (US Eastern Time)</option>
                <option value="America/Chicago">CST / CDT (US Central Time)</option>
                <option value="America/Los_Angeles">PST / PDT (US Pacific Time)</option>
                <option value="Europe/London">GMT / BST (British Standard Time)</option>
                <option value="Asia/Tokyo">JST (Japan Standard Time)</option>
              </select>
            </div>

            {/* Start Window */}
            <div className="border-2 border-ink p-5 bg-paper space-y-3">
              <div className="flex items-center gap-2 border-b border-ink/20 pb-2">
                <Calendar size={16} className="text-ink" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  Polls Opening (Genesis Block Window)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-mono text-[11px] font-bold text-ink-muted uppercase">Genesis Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[11px] font-bold text-ink-muted uppercase flex items-center gap-1">
                    <Clock size={12} /> Opening Time ({timezone})
                  </label>
                  <input
                    type="time"
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                    required
                  />
                </div>
              </div>
            </div>

            {/* End Window */}
            <div className="border-2 border-ink p-5 bg-paper space-y-3">
              <div className="flex items-center gap-2 border-b border-ink/20 pb-2">
                <Calendar size={16} className="text-ink" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
                  Polls Closing (Tally Ledger Seal)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-mono text-[11px] font-bold text-ink-muted uppercase">Final Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-mono text-[11px] font-bold text-ink-muted uppercase flex items-center gap-1">
                    <Clock size={12} /> Seal Time ({timezone})
                  </label>
                  <input
                    type="time"
                    value={endTime}
                    onChange={(e) => setEndTime(e.target.value)}
                    className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Early Voting Attestation */}
            <div
              onClick={() => setAllowEarlyVoting(!allowEarlyVoting)}
              className={`border-2 border-ink p-4 flex items-start gap-3 cursor-pointer transition-colors ${
                allowEarlyVoting ? 'bg-paper' : 'bg-canvas'
              }`}
            >
              <div className={`w-5 h-5 border-2 border-ink flex items-center justify-center mt-0.5 ${
                allowEarlyVoting ? 'bg-ink text-paper' : 'bg-paper'
              }`}>
                {allowEarlyVoting && <span className="text-xs font-bold">✓</span>}
              </div>
              <div>
                <p className="font-mono text-xs font-bold uppercase text-ink">
                  Enable Pre-Consensus Early Balloting Buffer
                </p>
                <p className="font-sans text-xs text-ink-secondary mt-0.5">
                  Allows authenticated electors to queue zero-knowledge encrypted ballots 48 hours prior to genesis block window.
                </p>
              </div>
            </div>

            {/* Protocol Warning */}
            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldAlert size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">Temporal Immutability Principle</span>
                <p className="font-sans text-ink-secondary">
                  Once consensus nodes ratify the election manifest at genesis block, schedule alterations require multi-signature quorum consensus by all governing trustees.
                </p>
              </div>
            </div>

            {/* Stepper Navigation */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/create-election/step-2')}
                icon={<ArrowLeft size={16} />}
              >
                BACK: VOTING TYPE
              </BrutalistButton>
              <BrutalistButton
                type="submit"
                variant="primary"
                icon={<ArrowRight size={16} />}
              >
                PROCEED: ELIGIBILITY MATRIX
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
