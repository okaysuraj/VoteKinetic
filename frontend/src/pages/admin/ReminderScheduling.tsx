import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Bell, Clock, Plus, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const ReminderScheduling: React.FC = () => {
  const navigate = useNavigate();

  const [triggers, setTriggers] = useState([
    {
      id: 'TR-01',
      title: 'Polls Opening Genesis Broadcast',
      time: 'At Poll Genesis (08:00 UTC)',
      channels: 'SMS + EMAIL + IN-APP',
      status: 'active' as const,
      enabled: true
    },
    {
      id: 'TR-02',
      title: '24-Hour Ballot Window Closing Alert',
      time: '24 Hours Prior to Window Closure',
      channels: 'EMAIL + PUSH',
      status: 'active' as const,
      enabled: true
    },
    {
      id: 'TR-03',
      title: 'Final 2-Hour Quorum Urgency Reminder',
      time: '2 Hours Prior to Window Closure',
      channels: 'SMS + PUSH NOTIFICATION',
      status: 'active' as const,
      enabled: true
    },
    {
      id: 'TR-04',
      title: 'Quorum Deficit Escalation Notice',
      time: 'Triggered if Turnout < 50% at T-6h',
      channels: 'HIGH URGENCY SMS BROADCAST',
      status: 'draft' as const,
      enabled: false
    }
  ]);

  const toggleTrigger = (id: string) => {
    setTriggers(triggers.map(t =>
      t.id === id ? { ...t, enabled: !t.enabled, status: !t.enabled ? 'active' : 'draft' } : t
    ));
  };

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
            <span className="text-ink-muted">ENGINE:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">AUTOMATED CRON TRIGGERS</span>
          </div>
        </div>

        {/* Reminders Card */}
        <CivicCard
          headerPrefix="// PROTOCOL MILESTONE DISPATCHES"
          title="AUTOMATED REMINDER TRIGGER SCHEDULING"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Automated Civic Reminders
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Configure automated cryptographic reminder alerts dispatched to registered electors as key deadlines approach.
                </p>
              </div>
              <StatusStamp status="active" label="SCHEDULER RUNNING" />
            </div>

            {/* Triggers List */}
            <div className="space-y-3">
              {triggers.map((trig) => (
                <div
                  key={trig.id}
                  onClick={() => toggleTrigger(trig.id)}
                  className={`border-2 border-ink p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer transition-all ${
                    trig.enabled ? 'bg-paper shadow-brutal-sm' : 'bg-canvas opacity-70'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <div className={`w-5 h-5 border-2 border-ink flex items-center justify-center mt-0.5 sm:mt-0 flex-shrink-0 ${
                      trig.enabled ? 'bg-ink text-paper' : 'bg-canvas'
                    }`}>
                      {trig.enabled && <span className="text-xs font-bold">✓</span>}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-extrabold text-sm md:text-base text-ink uppercase">
                          {trig.title}
                        </h3>
                        <StatusStamp status={trig.status} label={trig.enabled ? 'ACTIVE' : 'PAUSED'} size="sm" />
                      </div>
                      <p className="font-mono text-xs text-ink-secondary mt-0.5">
                        {trig.time} • {trig.channels}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-xs font-bold text-ink hover:underline self-end sm:self-auto">
                    [{trig.enabled ? 'DISABLE' : 'ENABLE'}]
                  </span>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/dashboard')}
                icon={<ArrowLeft size={16} />}
              >
                RETURN TO DASHBOARD
              </BrutalistButton>
              <BrutalistButton
                type="button"
                variant="primary"
                onClick={() => alert('New automated trigger modal')}
                icon={<Plus size={16} />}
              >
                ADD NEW AUTOMATED TRIGGER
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
