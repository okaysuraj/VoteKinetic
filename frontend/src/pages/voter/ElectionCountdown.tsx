import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useElection } from '../../hooks/useElections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, ArrowRight, AlertTriangle } from 'lucide-react';

function computeRemaining(targetIso?: string) {
  if (!targetIso) {
    return { days: '--', hours: '--', minutes: '--', seconds: '--', reached: false };
  }
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff)) {
    return { days: '--', hours: '--', minutes: '--', seconds: '--', reached: false };
  }
  if (diff <= 0) {
    return { days: '00', hours: '00', minutes: '00', seconds: '00', reached: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    reached: false,
  };
}

export const ElectionCountdown: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { election, loading, error } = useElection(id || '');
  const [timeLeft, setTimeLeft] = useState(() => computeRemaining(election?.startDate));

  useEffect(() => {
    setTimeLeft(computeRemaining(election?.startDate));
    if (!election?.startDate) return;
    const interval = setInterval(() => {
      setTimeLeft(computeRemaining(election.startDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [election?.startDate]);

  const formatDate = (value?: string) => {
    if (!value) return 'TBD';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleString('en-GB', { timeZone: 'UTC', hour12: false }) + ' UTC';
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader currentElectionTitle={election?.title} />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-16 flex flex-col items-center justify-center gap-6">
        <div className="text-center space-y-2 max-w-xl">
          <div className="flex items-center justify-center gap-2">
            <StatusStamp
              status={timeLeft.reached ? 'active' : 'pending'}
              label={timeLeft.reached ? 'WINDOW OPENED' : election?.status || 'SCHEDULED'}
              size="sm"
            />
            <span className="font-mono text-[11px] text-ink-muted uppercase">COUNTDOWN</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            {loading ? 'LOADING...' : election?.title || 'ELECTION SCHEDULE'}
          </h1>
          <p className="font-sans text-sm text-ink-secondary leading-relaxed">
            {error
              ? error
              : timeLeft.reached
              ? 'The scheduled start timestamp has arrived.'
              : 'Live countdown until the scheduled election opening time.'}
          </p>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border-2 border-civic-red font-mono text-xs text-civic-red font-bold max-w-2xl w-full flex items-center gap-2">
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-4 gap-3 md:gap-4 w-full max-w-2xl">
          {[
            { label: 'DAYS', value: timeLeft.days, accent: false },
            { label: 'HOURS', value: timeLeft.hours, accent: false },
            { label: 'MINS', value: timeLeft.minutes, accent: false },
            { label: 'SECS', value: timeLeft.seconds, accent: true },
          ].map(item => (
            <div key={item.label} className="p-4 md:p-6 bg-paper border-2 border-ink shadow-brutal flex flex-col items-center justify-center text-center">
              <span className={`font-mono font-extrabold text-3xl md:text-5xl leading-none ${item.accent ? 'text-civic-blue' : 'text-ink'}`}>
                {item.value}
              </span>
              <span className="font-mono text-[10px] md:text-xs font-bold text-ink-muted uppercase mt-2">
                {item.label}
              </span>
            </div>
          ))}
        </div>

        <CivicCard headerPrefix="// SCHEDULE" title="BALLOT WINDOW" shadow="lg" className="w-full max-w-2xl">
          <div className="space-y-4">
            <div className="p-4 bg-canvas border-2 border-ink font-mono text-xs space-y-2">
              <div className="flex justify-between gap-2 border-b border-wire-subtle pb-2">
                <span className="text-ink-muted">OPENING TIMESTAMP:</span>
                <span className="font-bold text-ink text-right">{formatDate(election?.startDate)}</span>
              </div>
              <div className="flex justify-between gap-2 border-b border-wire-subtle pb-2">
                <span className="text-ink-muted">CLOSING TIMESTAMP:</span>
                <span className="font-bold text-ink text-right">{formatDate(election?.endDate)}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-ink-muted">ELECTION STATUS:</span>
                <span className="font-bold text-ink">{election?.status || '—'}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              {election?.status === 'ACTIVE' && (
                <BrutalistButton
                  variant="civic"
                  size="md"
                  fullWidth
                  onClick={() => navigate(`/voter/elections/${election.id}`)}
                  iconRight={<ArrowRight size={16} />}
                >
                  OPEN ELECTION
                </BrutalistButton>
              )}
              <BrutalistButton
                variant="outline"
                size="md"
                fullWidth
                onClick={() => navigate('/voter/elections')}
                iconLeft={<ArrowLeft size={16} />}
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
