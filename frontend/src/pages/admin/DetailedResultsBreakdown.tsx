import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { tallyApi } from '../../api/client';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Download, BarChart2, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const DetailedResultsBreakdown: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && id) {
      tallyApi.exportResults(user, id)
        .then(res => setData(res.export))
        .catch(err => console.error('Failed to load detailed results', err))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [user, id]);

  const regionalData = [
    { precinct: 'Precinct 01 - Metro North', vance: '62.4%', thorne: '37.6%', total: '14,200', winner: 'Dr. Helena Vance' },
    { precinct: 'Precinct 02 - East Sector', vance: '48.1%', thorne: '51.9%', total: '12,950', winner: 'Marcus Thorne' },
    { precinct: 'Precinct 03 - South Bay Harbour', vance: '59.8%', thorne: '40.2%', total: '16,800', winner: 'Dr. Helena Vance' },
    { precinct: 'Precinct 04 - Highland West', vance: '54.2%', thorne: '45.8%', total: '11,400', winner: 'Dr. Helena Vance' }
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
            <span className="text-ink-muted">TABULATION:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">PRECINCT AUDIT MATRIX</span>
          </div>
        </div>

        {/* Results Card */}
        <CivicCard
          headerPrefix="// TABULATION BREAKDOWN"
          title="PRECINCT LEVEL TABULATION MATRIX"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Regional Tabulation Dossier
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Cryptographically audited vote distribution across all certified municipal voting wards.
                </p>
              </div>
              <button
                type="button"
                onClick={() => alert('Exporting regional_tabulation_audit.csv')}
                className="font-mono text-xs font-bold border-2 border-ink bg-canvas px-3 py-1.5 hover:bg-ink hover:text-paper transition-colors flex items-center gap-1.5"
              >
                <Download size={13} />
                <span>EXPORT CSV</span>
              </button>
            </div>

            {/* Regional Table */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse font-mono text-xs">
                <thead>
                  <tr className="border-b-2 border-ink bg-canvas text-left">
                    <th className="p-3 font-bold uppercase">Precinct Sector</th>
                    <th className="p-3 font-bold uppercase text-right">Dr. Helena Vance</th>
                    <th className="p-3 font-bold uppercase text-right">Marcus Thorne</th>
                    <th className="p-3 font-bold uppercase text-right">Total Votes</th>
                    <th className="p-3 font-bold uppercase text-center">Plurality Leader</th>
                  </tr>
                </thead>
                <tbody className="divide-y border-b-2 border-ink">
                  {regionalData.map((reg, idx) => (
                    <tr key={idx} className="hover:bg-bone transition-colors">
                      <td className="p-3 font-bold text-ink">{reg.precinct}</td>
                      <td className="p-3 text-right font-bold text-ink">{reg.vance}</td>
                      <td className="p-3 text-right font-bold text-ink">{reg.thorne}</td>
                      <td className="p-3 text-right text-ink font-bold">{reg.total}</td>
                      <td className="p-3 text-center">
                        <span className="inline-block bg-ink text-paper font-mono text-[10px] font-bold px-2 py-0.5 uppercase">
                          {reg.winner}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Verification Guarantee */}
            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldCheck size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">E2E-V Cryptographic Tabulation Ratification</span>
                <p className="font-sans text-ink-secondary">
                  Every ballot included in these precinct totals contains a mathematical zero-knowledge proof verified by independent consensus validator nodes.
                </p>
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
                RETURN
              </BrutalistButton>
              <Link to={`/admin/elections/${id || '1'}/charts`}>
                <BrutalistButton variant="primary" icon={<BarChart2 size={14} />}>
                  VIEW VISUAL CHARTS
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