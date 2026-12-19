import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowRight, ArrowLeft, Calendar, Clock, Globe, ShieldAlert, AlertCircle, X } from 'lucide-react';

const DRAFT_KEY = 'vk_election_draft';

function readDraft(): Record<string, any> {
  try {
    return JSON.parse(sessionStorage.getItem(DRAFT_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

export const CreateElectionSchedule: React.FC = () => {
  const navigate = useNavigate();
  const initialDraft = readDraft();
  const [startDate, setStartDate] = useState(initialDraft.startDatePart || '');
  const [startTime, setStartTime] = useState(initialDraft.startTimePart || '08:00');
  const [endDate, setEndDate] = useState(initialDraft.endDatePart || '');
  const [endTime, setEndTime] = useState(initialDraft.endTimePart || '20:00');
  const [timezone, setTimezone] = useState(initialDraft.timezone || 'UTC');
  const [allowEarlyVoting, setAllowEarlyVoting] = useState(Boolean(initialDraft.allowEarlyVoting));
  const [error, setError] = useState('');

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!startDate || !endDate) {
      setError('Both opening and closing dates are required.');
      return;
    }

    const startIsoStr = `${startDate}T${startTime || '00:00'}:00${timezone === 'UTC' ? 'Z' : ''}`;
    const endIsoStr = `${endDate}T${endTime || '00:00'}:00${timezone === 'UTC' ? 'Z' : ''}`;
    const startMs = Date.parse(startIsoStr);
    const endMs = Date.parse(endIsoStr);

    if (Number.isNaN(startMs) || Number.isNaN(endMs)) {
      setError('Invalid date or time format.');
      return;
    }
    if (endMs <= startMs) {
      setError('Polls closing timestamp must be strictly after polls opening.');
      return;
    }

    const currentDraft = readDraft();
    sessionStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({
        ...currentDraft,
        startDatePart: startDate,
        startTimePart: startTime,
        endDatePart: endDate,
        endTimePart: endTime,
        startDate: new Date(startMs).toISOString(),
        endDate: new Date(endMs).toISOString(),
        timezone,
        allowEarlyVoting,
      })
    );
    navigate('/admin/create-election/step-4');
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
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
                Define the immutable timestamps during which encrypted ballots will be accepted.
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
                <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
                <span className="font-mono font-bold">{error}</span>
              </div>
            )}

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
                    onChange={(e) => {
                      setStartDate(e.target.value);
                      setError('');
                    }}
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
                    onChange={(e) => {
                      setEndDate(e.target.value);
                      setError('');
                    }}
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
                  Allows authenticated electors to queue encrypted ballots prior to the standard window.
                </p>
              </div>
            </div>

            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldAlert size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">Temporal Validation</span>
                <p className="font-sans text-ink-secondary">
                  Note: Closing date/time must be strictly after opening date/time.
                </p>
              </div>
            </div>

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
