import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/client';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Clock, Bell, ArrowLeft, ShieldCheck, Calendar, Lock } from 'lucide-react';

export const ElectionCountdown: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [election, setElection] = useState<any>(null);
  const [timeLeft, setTimeLeft] = useState({ days: '04', hours: '12', minutes: '48', seconds: '19' });
  const [reminderSet, setReminderSet] = useState(false);

  useEffect(() => {
    if (user && id) {
      electionApi.getById(user, id)
        .then(res => setElection(res.election))
        .catch(err => console.error(err));
    }

    const interval = setInterval(() => {
      const now = new Date();
      const secs = (59 - now.getSeconds()).toString().padStart(2, '0');
      setTimeLeft(prev => ({ ...prev, seconds: secs }));
    }, 1000);

    return () => clearInterval(interval);
  }, [user, id]);

  const handleSetReminder = () => {
    setReminderSet(true);
    setTimeout(() => setReminderSet(false), 3000);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-16 flex flex-col items-center justify-center gap-6">
        {/* Header Title Banner */}
        <div className="text-center space-y-2 max-w-xl">
          <div className="flex items-center justify-center gap-2">
            <StatusStamp status="pending" label="BALLOT WINDOW SCHEDULED" size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">PRECINCT NODE #04</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            {election?.title || '2026 Sovereign Council Ballot'}
          </h1>
          <p className="font-sans text-sm text-ink-secondary leading-relaxed">
            Consensus validator nodes are currently in pre-election quorum synchronization. Digital voting booths unlock at the scheduled timestamp.
          </p>
        </div>

        {/* Brutalist Clock Grid */}
        <div className="grid grid-cols-4 gap-3 md:gap-4 w-full max-w-2xl">
          <div className="p-4 md:p-6 bg-paper border-2 border-ink shadow-brutal flex flex-col items-center justify-center text-center">
            <span className="font-mono font-extrabold text-3xl md:text-5xl text-ink leading-none">
              {timeLeft.days}
            </span>
            <span className="font-mono text-[10px] md:text-xs font-bold text-ink-muted uppercase mt-2">
              DAYS
            </span>
          </div>
          <div className="p-4 md:p-6 bg-paper border-2 border-ink shadow-brutal flex flex-col items-center justify-center text-center">
            <span className="font-mono font-extrabold text-3xl md:text-5xl text-ink leading-none">
              {timeLeft.hours}
            </span>
            <span className="font-mono text-[10px] md:text-xs font-bold text-ink-muted uppercase mt-2">
              HOURS
            </span>
          </div>
          <div className="p-4 md:p-6 bg-paper border-2 border-ink shadow-brutal flex flex-col items-center justify-center text-center">
            <span className="font-mono font-extrabold text-3xl md:text-5xl text-ink leading-none">
              {timeLeft.minutes}
            </span>
            <span className="font-mono text-[10px] md:text-xs font-bold text-ink-muted uppercase mt-2">
              MINS
            </span>
          </div>
          <div className="p-4 md:p-6 bg-paper border-2 border-ink shadow-brutal flex flex-col items-center justify-center text-center">
            <span className="font-mono font-extrabold text-3xl md:text-5xl text-civic-blue leading-none">
              {timeLeft.seconds}
            </span>
            <span className="font-mono text-[10px] md:text-xs font-bold text-ink-muted uppercase mt-2">
              SECS
            </span>
          </div>
        </div>

        {reminderSet && (
          <div className="p-3 bg-emerald-100 border-2 border-emerald-800 text-emerald-900 font-mono text-xs max-w-2xl w-full text-center">
            ENCRYPTED DISPATCH NOTIFICATION ARMED FOR DISPATCH AT T-15 MINUTES.
          </div>
        )}

        {/* Schedule Attestation Card */}
        <CivicCard
          headerPrefix="// DOCKET TIMELINE"
          title="BALLOT WINDOW SPECIFICATIONS"
          shadow="lg"
          className="w-full max-w-2xl"
        >
          <div className="space-y-4">
            <div className="p-4 bg-canvas border-2 border-ink font-mono text-xs space-y-2">
              <div className="flex justify-between border-b border-wire-subtle pb-2">
                <span className="text-ink-muted">OPENING TIMESTAMP:</span>
                <span className="font-bold text-ink">OCTOBER 14, 2026 // 08:00:00 UTC</span>
              </div>
              <div className="flex justify-between border-b border-wire-subtle pb-2">
                <span className="text-ink-muted">CLOSING TIMESTAMP:</span>
                <span className="font-bold text-ink">OCTOBER 16, 2026 // 20:00:00 UTC</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">PRECINCT CLEARANCE:</span>
                <span className="font-bold text-emerald-700">ACCREDITED VOTER [TIER 3]</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <BrutalistButton
                variant="primary"
                size="md"
                fullWidth
                onClick={handleSetReminder}
                icon={<Bell size={16} />}
              >
                ARM BALLOT REMINDER
              </BrutalistButton>
              <BrutalistButton
                variant="outline"
                size="md"
                fullWidth
                onClick={() => navigate('/voter/elections')}
                icon={<ArrowLeft size={16} />}
              >
                RETURN TO ALL BALLOTS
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
