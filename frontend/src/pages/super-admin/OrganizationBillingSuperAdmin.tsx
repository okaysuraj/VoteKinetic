import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { 
  CreditCard, 
  Download, 
  ArrowLeft, 
  FileText, 
  Cpu, 
  CheckCircle2, 
  Clock, 
  Layers,
  Database
} from 'lucide-react';

export const OrganizationBillingSuperAdmin: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const invoices = [
    { id: 'INV-2024-0011', period: 'October 2024', amount: '$4,800.00', date: '2024-11-01', status: 'SETTLED' },
    { id: 'INV-2024-0010', period: 'September 2024', amount: '$4,800.00', date: '2024-10-01', status: 'SETTLED' },
    { id: 'INV-2024-0009', period: 'August 2024', amount: '$4,800.00', date: '2024-09-01', status: 'SETTLED' }
  ];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-5xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/super-admin/orgs" className="hover:text-ink hover:underline">
            TENANT ORGANIZATIONS
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            BILLING & RESOURCE QUOTA // {id || 'ORG-9921-X'}
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="verified" label="SOVEREIGN ENTERPRISE CONTRACT" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // ANNUAL GOVERNANCE SUBSCRIPTION
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                ORGANIZATION BILLING LEDGER
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-xl leading-relaxed">
                Institutional quota allocation and cryptographic infrastructure usage ledger. All compute resources and validator node hours are metered in consensus blocks.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link to={`/super-admin/orgs/${id || 'ORG-9921-X'}`}>
                <BrutalistButton variant="secondary" size="md">
                  <ArrowLeft className="w-4 h-4 mr-1.5" />
                  Workspace Dossier
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Resource Utilization Quotas */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <CivicCard
            headerPrefix="// NODE COMPUTE"
            title="VALIDATOR HOURS"
            shadow="default"
          >
            <div className="text-2xl font-display font-extrabold text-ink my-1">
              30,240 / 40,000 hrs
            </div>
            <div className="w-full bg-canvas border border-ink h-2 mt-2">
              <div className="bg-ink h-full" style={{ width: '75.6%' }}></div>
            </div>
            <p className="font-mono text-[10px] text-ink-muted mt-2">
              75.6% QUOTA CONSUMED
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// CRYPTOGRAPHY"
            title="ZK-SNARK VERIFICATIONS"
            shadow="default"
          >
            <div className="text-2xl font-display font-extrabold text-ink my-1">
              1.42M / 2.00M
            </div>
            <div className="w-full bg-canvas border border-ink h-2 mt-2">
              <div className="bg-civic-blue h-full" style={{ width: '71%' }}></div>
            </div>
            <p className="font-mono text-[10px] text-ink-muted mt-2">
              71.0% INCLUDED PROOFS USED
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// ARCHIVE"
            title="WORM STORAGE"
            shadow="default"
          >
            <div className="text-2xl font-display font-extrabold text-ink my-1">
              420 GB / 1,000 GB
            </div>
            <div className="w-full bg-canvas border border-ink h-2 mt-2">
              <div className="bg-emerald-700 h-full" style={{ width: '42%' }}></div>
            </div>
            <p className="font-mono text-[10px] text-ink-muted mt-2">
              42.0% SECURE ARCHIVE USED
            </p>
          </CivicCard>
        </div>

        {/* Invoice Statement History */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Settled Invoice Receipts
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              AUTOMATIC MONTHLY RECONCILIATION
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                  <th className="p-3">Invoice Number</th>
                  <th className="p-3">Billing Cycle</th>
                  <th className="p-3">Total Amount</th>
                  <th className="p-3">Settlement Date</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-canvas/60 transition-colors">
                    <td className="p-3 font-bold text-ink">
                      {inv.id}
                    </td>
                    <td className="p-3 text-ink-secondary font-sans">
                      {inv.period}
                    </td>
                    <td className="p-3 text-ink font-bold">
                      {inv.amount}
                    </td>
                    <td className="p-3 text-ink-muted">
                      {inv.date}
                    </td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                        {inv.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button 
                        onClick={() => alert(`Downloading signed receipt for ${inv.id}`)}
                        className="p-1 border border-ink hover:bg-ink hover:text-paper transition-colors"
                        title="Download Signed PDF"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
