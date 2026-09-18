import React from 'react';
import { useNavigate, Link, useParams } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, BarChart3, Users, Activity, Clock, ShieldCheck } from 'lucide-react';

export const ChartsGraphsView: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const hourlyData = [
    { hour: '08:00', count: 32 },
    { hour: '10:00', count: 54 },
    { hour: '12:00', count: 88 },
    { hour: '14:00', count: 72 },
    { hour: '16:00', count: 110 },
    { hour: '18:00', count: 145 },
    { hour: '20:00', count: 120 }
  ];

  const maxVal = Math.max(...hourlyData.map(d => d.count));

  const demographics = [
    { label: 'Elector Age Cohort 18 - 29', percentage: '68.4%', count: '284,102' },
    { label: 'Elector Age Cohort 30 - 49', percentage: '76.2%', count: '412,890' },
    { label: 'Elector Age Cohort 50+', percentage: '82.9%', count: '551,407' }
  ];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to={`/admin/elections/${id || '1'}/results`}
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Election Results Overview</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted">GRAPH ENGINE:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">BRUTALIST TABULATION CHARTS</span>
          </div>
        </div>

        {/* Visual Charts Card */}
        <CivicCard
          headerPrefix="// GRAPHICAL TABULATION TELEMETRY"
          title="BALLOT VELOCITY & COHORT CHARTS"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Ballot Velocity & Participation Analytics
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Temporal distribution and demographic cohort rates rendered in high-contrast architectural graphics.
                </p>
              </div>
              <StatusStamp status="live" label="STREAM SYNCED" />
            </div>

            {/* Hourly Velocity Chart */}
            <div className="border-2 border-ink p-5 bg-paper space-y-4">
              <div className="flex items-center justify-between border-b border-ink/20 pb-2">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink flex items-center gap-1.5">
                  <Clock size={14} />
                  Hourly Ingestion Velocity (Thousands of Ballots / Hour)
                </span>
                <span className="font-mono text-[10px] bg-canvas border border-ink px-2 py-0.5 font-bold">
                  PEAK: 145K @ 18:00 UTC
                </span>
              </div>

              <div className="h-48 flex items-end justify-between gap-3 pt-6 px-2 border-b-2 border-ink">
                {hourlyData.map((d, i) => {
                  const heightPercent = (d.count / maxVal) * 100;
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                      <span className="font-mono text-[10px] font-bold text-ink">
                        {d.count}k
                      </span>
                      <div
                        className="w-full bg-ink hover:bg-ink-secondary transition-all border-2 border-ink cursor-pointer"
                        style={{ height: `${heightPercent}%` }}
                        title={`${d.hour}: ${d.count},000 ballots`}
                      />
                      <span className="font-mono text-[10px] text-ink-secondary font-bold">
                        {d.hour}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Demographic Cohort Distribution */}
            <div className="border-2 border-ink p-5 bg-paper space-y-4">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink flex items-center gap-1.5 border-b border-ink/20 pb-2">
                <Users size={14} />
                Accredited Elector Demographic Cohorts
              </span>

              <div className="space-y-4">
                {demographics.map((cohort, idx) => (
                  <div key={idx} className="space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="font-bold text-ink uppercase">{cohort.label}</span>
                      <span className="font-black text-ink">{cohort.percentage} ({cohort.count} Electors)</span>
                    </div>
                    <div className="h-4 border-2 border-ink bg-canvas p-0.5">
                      <div
                        className="h-full bg-ink"
                        style={{ width: cohort.percentage }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
                icon={<ArrowLeft size={16} />}
              >
                RETURN TO OVERVIEW
              </BrutalistButton>
              <Link to={`/admin/elections/${id || '1'}/results/export`}>
                <BrutalistButton variant="primary">
                  PROCEED TO RESULT EXPORT
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
