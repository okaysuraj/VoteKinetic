import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, TrendingUp, TrendingDown, Minus, Download, BarChart3, PieChart, Activity } from 'lucide-react';

export const TurnoutAnalytics: React.FC = () => {
  const navigate = useNavigate();

  const regions = [
    { district: 'North Sector A (Urban Core)', turnout: '84.2%', prior: '81.8%', delta: '+2.4%', trend: 'up' },
    { district: 'Eastern Marches (Metropolitan)', turnout: '79.1%', prior: '78.0%', delta: '+1.1%', trend: 'up' },
    { district: 'Metro-South Precinct', turnout: '76.8%', prior: '77.6%', delta: '-0.8%', trend: 'down' },
    { district: 'Lake District & Harbor', turnout: '71.5%', prior: '71.5%', delta: '0.0%', trend: 'flat' },
    { district: 'Highland Center & Rural', turnout: '68.3%', prior: '64.9%', delta: '+3.4%', trend: 'up' }
  ];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/turnout"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Live Turnout</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted">DATASET:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">2022-2026 STATUTORY AUDIT</span>
          </div>
        </div>

        {/* Analytics Card */}
        <CivicCard
          headerPrefix="// ELECTORAL COMPARATIVE ANALYSIS"
          title="HISTORICAL TURNOUT ANALYTICS"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Comparative Precinct Metrics
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Benchmarking current citizen engagement rates against prior statutory general election cycles.
                </p>
              </div>
              <button
                type="button"
                onClick={() => alert('Exporting precinct_turnout_historical.csv')}
                className="font-mono text-xs font-bold border-2 border-ink bg-canvas px-3 py-1.5 hover:bg-ink hover:text-paper transition-colors flex items-center gap-1.5"
              >
                <Download size={13} />
                <span>EXPORT CSV</span>
              </button>
            </div>

            {/* Comparative Breakdown Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse font-mono text-xs">
                <thead>
                  <tr className="border-b-2 border-ink bg-canvas text-left">
                    <th className="p-3 font-bold uppercase">Precinct Sector</th>
                    <th className="p-3 font-bold uppercase text-right">Current Cycle</th>
                    <th className="p-3 font-bold uppercase text-right">Prior Benchmark</th>
                    <th className="p-3 font-bold uppercase text-right">Delta (%)</th>
                    <th className="p-3 font-bold uppercase text-center">Trend Indicator</th>
                  </tr>
                </thead>
                <tbody className="divide-y border-b-2 border-ink">
                  {regions.map((r, idx) => (
                    <tr key={idx} className="hover:bg-bone transition-colors">
                      <td className="p-3 font-bold text-ink">{r.district}</td>
                      <td className="p-3 text-right font-black text-ink">{r.turnout}</td>
                      <td className="p-3 text-right text-ink-secondary">{r.prior}</td>
                      <td className="p-3 text-right font-bold text-ink">{r.delta}</td>
                      <td className="p-3 text-center">
                        {r.trend === 'up' && (
                          <span className="inline-flex items-center gap-1 text-green-700 font-bold">
                            <TrendingUp size={13} /> INCREASE
                          </span>
                        )}
                        {r.trend === 'down' && (
                          <span className="inline-flex items-center gap-1 text-red-600 font-bold">
                            <TrendingDown size={13} /> DECREASE
                          </span>
                        )}
                        {r.trend === 'flat' && (
                          <span className="inline-flex items-center gap-1 text-ink-muted font-bold">
                            <Minus size={13} /> STABLE
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Demographic Distribution Punch-cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="border-2 border-ink p-4 bg-canvas space-y-2">
                <span className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5">
                  <BarChart3 size={14} /> Peak Hourly Ingestion Times
                </span>
                <p className="font-sans text-xs text-ink-secondary">
                  Highest volume occurs between <strong>17:00 UTC - 19:30 UTC</strong>, accounting for 38.2% of total daily ledger submissions.
                </p>
              </div>

              <div className="border-2 border-ink p-4 bg-canvas space-y-2">
                <span className="font-mono text-xs font-bold uppercase text-ink flex items-center gap-1.5">
                  <PieChart size={14} /> Submission Terminal Channels
                </span>
                <p className="font-sans text-xs text-ink-secondary">
                  64% Cast via Hardware Enclave (Passkey WebAuthn) • 36% Cast via Municipal Kiosk Terminals.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/turnout')}
                icon={<ArrowLeft size={16} />}
              >
                RETURN TO LIVE STREAM
              </BrutalistButton>
              <BrutalistButton
                type="button"
                variant="primary"
                onClick={() => navigate('/admin/dashboard')}
              >
                ADMIN CONSOLE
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
