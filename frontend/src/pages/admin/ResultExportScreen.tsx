import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { tallyApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Download, FileSpreadsheet, Code2, CheckCircle2, AlertCircle } from 'lucide-react';

function csvCell(value: unknown): string {
  const s = String(value ?? '');
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
}

export const ResultExportScreen: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [activeFormat, setActiveFormat] = useState<'csv' | 'json'>('json');
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const formats = [
    {
      id: 'json' as const,
      name: 'Official Tally JSON Bundle',
      ext: '.JSON',
      icon: <Code2 size={22} />,
      desc: 'Structured tally export including vote counts, percentages, winnerId, and ranked runoff rounds when applicable.',
    },
    {
      id: 'csv' as const,
      name: 'Candidate Tabulation CSV',
      ext: '.CSV',
      icon: <FileSpreadsheet size={22} />,
      desc: 'Formula-safe spreadsheet export listing every candidate, vote total, and percentage share.',
    },
  ];

  const triggerDownload = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleExport = async () => {
    if (!user || !id) {
      setError('Missing election ID or authentication.');
      return;
    }
    setIsExporting(true);
    setError('');
    setSuccessMsg('');
    try {
      const res = await tallyApi.exportResults(user, id);
      const exportBundle = res.export;
      const slug = id.slice(0, 8);

      if (activeFormat === 'json') {
        const blob = new Blob([JSON.stringify(exportBundle, null, 2)], { type: 'application/json;charset=utf-8;' });
        triggerDownload(blob, `election-results-${slug}.json`);
      } else {
        const candidates = exportBundle?.data?.candidates || [];
        const rows = [
          ['Election ID', 'Election Title', 'Type', 'Generated At', 'Candidate ID', 'Candidate Name', 'Votes', 'Percentage'],
          ...candidates.map((c: any) => [
            exportBundle.electionId,
            exportBundle.title,
            exportBundle.type,
            exportBundle.generatedAt,
            c.id,
            c.name,
            c.votes,
            c.percentage,
          ]),
        ];
        const csv = rows.map((row) => row.map(csvCell).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        triggerDownload(blob, `election-results-${slug}.csv`);
      }

      setSuccessMsg(`Exported official results bundle as .${activeFormat.toUpperCase()}.`);
    } catch (err: any) {
      setError(err?.message || 'Unable to export results. Ensure the election is CLOSED or ARCHIVED.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to={id ? `/admin/elections/${id}/results` : '/admin/dashboard'}
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Election Results</span>
          </Link>
          <span className="bg-ink text-paper px-2 py-0.5 font-mono text-xs font-bold">
            OFFICIAL TALLY EXPORT
          </span>
        </div>

        <CivicCard
          headerPrefix="// IMMUTABLE AUDIT DATA DISPATCH"
          title="EXPORT OFFICIAL RESULTS BUNDLE"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Results Extraction
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Pull the live tally export from the backend and download it directly as JSON or formula-safe CSV.
                </p>
              </div>
              <StatusStamp status="verified" label="LIVE EXPORT" />
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
                <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
                <span className="font-mono font-bold">{error}</span>
              </div>
            )}

            {successMsg && (
              <div className="bg-emerald-50 border-2 border-emerald-700 p-3 flex items-center gap-2 text-xs font-mono font-bold text-emerald-900">
                <CheckCircle2 size={16} />
                <span>{successMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {formats.map((fmt) => (
                <div
                  key={fmt.id}
                  onClick={() => setActiveFormat(fmt.id)}
                  className={`border-2 border-ink p-4 cursor-pointer transition-all ${
                    activeFormat === fmt.id
                      ? 'bg-ink text-paper shadow-brutal-sm'
                      : 'bg-paper text-ink hover:bg-bone'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs font-bold">{fmt.ext}</span>
                    {activeFormat === fmt.id && (
                      <span className="text-xs font-bold bg-paper text-ink px-1.5 py-0.5">
                        SELECTED
                      </span>
                    )}
                  </div>
                  <div className="mb-2">{fmt.icon}</div>
                  <h3 className="font-display font-extrabold text-sm uppercase mb-1">{fmt.name}</h3>
                  <p className={`font-sans text-[11px] leading-relaxed ${
                    activeFormat === fmt.id ? 'text-paper-muted' : 'text-ink-secondary'
                  }`}>
                    {fmt.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
                icon={<ArrowLeft size={16} />}
              >
                RETURN
              </BrutalistButton>
              <BrutalistButton
                type="button"
                variant="primary"
                disabled={isExporting || !id}
                onClick={handleExport}
                icon={<Download size={16} />}
              >
                {isExporting ? 'GENERATING EXPORT...' : `DOWNLOAD .${activeFormat.toUpperCase()} RESULTS`}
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
