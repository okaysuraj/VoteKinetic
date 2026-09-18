import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Activity, ArrowLeft, BarChart3, Users, Clock, ShieldCheck, RefreshCw } from 'lucide-react';

export const LiveTurnout: React.FC = () => {
  const navigate = useNavigate();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const districts = [
    { code: 'SEC-01', name: 'North Sector A (Urban Core)', rate: '84.2%', votes: '312,490', quorumMet: true },
    { code: 'SEC-02', name: 'Eastern Marches (Metropolitan)', rate: '79.1%', votes: '284,102', quorumMet: true },
    { code: 'SEC-03', name: 'Metro-South Precinct', rate: '76.8%', votes: '241,890', quorumMet: true },
    { code: 'SEC-04', name: 'Lake District & Harbor', rate: '71.5%', votes: '219,300', quorumMet: true },
    { code: 'SEC-05', name: 'Highland Center & Rural', rate: '68.3%', votes: '190,617', quorumMet: true }
  ];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 600);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/admin/turnout/analytics"
              className="font-mono text-xs font-bold text-ink hover:underline flex items-center gap-1"
            >
              <BarChart3 size={13} />
              <span>[HISTORICAL ANALYTICS]</span>
            </Link>
            <button
              onClick={handleRefresh}
              className={`p-1 border border-ink hover:bg-ink hover:text-paper transition-colors ${isRefreshing ? 'animate-spin' : ''}`}
              title="Refresh Stream"
            >
              <RefreshCw size={13} />
            </button>
          </div>
        </div>

        {/* Master Telemetry Masthead */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-wire-hairline pb-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <StatusStamp status="live" label="CONSENSUS STREAM ACTIVE" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // REAL-TIME ELECTOR PARTICIPATION
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                LIVE TURNOUT TELEMETRY
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Real-time cryptographic ingestion rate and statutory quorum tracking across all 5 municipal sectors.
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end font-mono text-xs bg-canvas border-2 border-ink p-3">
              <span className="text-ink-muted">THROUGHPUT:</span>
              <span className="text-base font-black text-ink">42.8 TX / SEC</span>
              <span className="text-[10px] text-ink-secondary">BLOCK HEIGHT: #8,914,022</span>
            </div>
          </div>

          {/* Core Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="border-2 border-ink p-4 bg-canvas space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase text-ink-muted block">
                Total Ballots Verified
              </span>
              <span className="font-display font-black text-2xl md:text-3xl text-ink">
                1,248,399
              </span>
              <span className="font-mono text-[10px] text-green-700 block font-bold">
                +4.2% OVER PRIOR STATUTORY CYCLE
              </span>
            </div>

            <div className="border-2 border-ink p-4 bg-canvas space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase text-ink-muted block">
                Global Quorum Attainment
              </span>
              <span className="font-display font-black text-2xl md:text-3xl text-ink">
                73.4%
              </span>
              <span className="font-mono text-[10px] text-ink-secondary block font-bold">
                QUORUM THRESHOLD: 50.0% (MET)
              </span>
            </div>

            <div className="border-2 border-ink p-4 bg-canvas space-y-1">
              <span className="font-mono text-[11px] font-bold uppercase text-ink-muted block">
                Active Precinct Terminals
              </span>
              <span className="font-display font-black text-2xl md:text-3xl text-ink">
                48 / 48
              </span>
              <span className="font-mono text-[10px] text-green-700 block font-bold">
                100% NODES REPORTING
              </span>
            </div>
          </div>

          {/* Turnout Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between font-mono text-xs font-bold text-ink">
              <span>QUORUM THRESHOLD PROGRESSION</span>
              <span>73.4% ATTAINED // 1,248,399 OF 1,700,000 REGISTERED</span>
            </div>
            <div className="h-6 border-2 border-ink bg-canvas p-0.5 overflow-hidden">
              <div
                className="h-full bg-ink transition-all duration-500"
                style={{ width: '73.4%' }}
              />
            </div>
          </div>
        </section>

        {/* Sector Ledger Card */}
        <CivicCard
          headerPrefix="// SECTOR PARTICIPATION LEDGER"
          title="PRECINCT QUORUM MATRIX"
          shadow="lg"
        >
          <div className="space-y-4">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse font-mono text-xs">
                <thead>
                  <tr className="border-b-2 border-ink bg-canvas text-left">
                    <th className="p-3 font-bold uppercase">Precinct Sector</th>
                    <th className="p-3 font-bold uppercase">Sector Code</th>
                    <th className="p-3 font-bold uppercase text-right">Ballots Ingested</th>
                    <th className="p-3 font-bold uppercase text-right">Turnout Rate</th>
                    <th className="p-3 font-bold uppercase text-center">Quorum Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y border-b-2 border-ink">
                  {districts.map((d, idx) => (
                    <tr key={idx} className="hover:bg-bone transition-colors">
                      <td className="p-3 font-bold text-ink flex items-center gap-2">
                        <span className="w-5 h-5 bg-ink text-paper text-[10px] flex items-center justify-center font-bold">
                          {idx + 1}
                        </span>
                        <span>{d.name}</span>
                      </td>
                      <td className="p-3 text-ink-secondary">{d.code}</td>
                      <td className="p-3 text-right font-bold text-ink">{d.votes}</td>
                      <td className="p-3 text-right font-bold text-ink">{d.rate}</td>
                      <td className="p-3 text-center">
                        <StatusStamp status="verified" label="QUORUM RATIFIED" size="sm" />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="font-mono text-xs text-ink-secondary">
                Consensus snapshot updated every 15 seconds from gossip protocol.
              </span>
              <Link to="/admin/turnout/analytics">
                <BrutalistButton variant="primary" icon={<BarChart3 size={14} />}>
                  VIEW COMPREHENSIVE ANALYTICS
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
