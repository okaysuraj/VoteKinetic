import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { 
  Globe, 
  Activity, 
  ArrowLeft, 
  Cpu, 
  CheckCircle2, 
  Zap, 
  Radio, 
  ShieldCheck,
  Server
} from 'lucide-react';

export const GlobalMetrics: React.FC = () => {
  const navigate = useNavigate();

  const nodes = [
    { id: 'VK-NODE-4819-A', location: 'Zurich, CH', status: 'ENCRYPTED', heartbeat: '120ms ago', tps: '540 TX/s' },
    { id: 'VK-NODE-2033-B', location: 'Singapore, SG', status: 'ENCRYPTED', heartbeat: '18ms ago', tps: '610 TX/s' },
    { id: 'VK-NODE-1102-X', location: 'Ashburn, VA (US)', status: 'ENCRYPTED', heartbeat: '42ms ago', tps: '720 TX/s' },
    { id: 'VK-NODE-9901-D', location: 'Frankfurt am Main, DE', status: 'ENCRYPTED', heartbeat: '95ms ago', tps: '510 TX/s' },
    { id: 'VK-NODE-3320-F', location: 'Tokyo, JP', status: 'ENCRYPTED', heartbeat: '65ms ago', tps: '460 TX/s' }
  ];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-6xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/super-admin" className="hover:text-ink hover:underline">
            PLATFORM
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            GLOBAL INFRASTRUCTURE METRICS
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="live" label="GLOBAL CONSENSUS SYNC" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // DECENTRALIZED MESH TELEMETRY
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                GLOBAL INFRASTRUCTURE METRICS
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Worldwide telemetry for distributed consensus validators, transaction velocity, cross-regional propagation times, and cryptographic batch load.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <Link to="/super-admin/health">
                <BrutalistButton variant="primary" size="md">
                  <Activity className="w-4 h-4 mr-1.5" />
                  Cluster Telemetry
                </BrutalistButton>
              </Link>
              <Link to="/super-admin">
                <BrutalistButton variant="secondary" size="md">
                  <ArrowLeft className="w-4 h-4 mr-1.5" />
                  Root Console
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Global Bento Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <CivicCard
            headerPrefix="// CANONICAL"
            title="BLOCK HEIGHT"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              #18,429,102
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [1.2S BLOCK TIME]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// VELOCITY"
            title="TOTAL TPS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              2,840 TX/s
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [ZERO DROPPED]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// DISTRIBUTION"
            title="GLOBAL REGIONS"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              5 CONTINENTS
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [128 TOTAL NODES]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// POST-QUANTUM"
            title="ENCLAVE INTEGRITY"
            shadow="default"
          >
            <div className="text-2xl font-display font-extrabold text-ink my-1">
              Kyber-1024
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [NIST LEVEL 5]
            </p>
          </CivicCard>
        </div>

        {/* Global Nodes Matrix */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
              <Globe className="w-4 h-4" />
              Cross-Regional Validator Mesh Roster
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              ALL GEOLOCATIONS ENCRYPTED
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                  <th className="p-3">Node Docket</th>
                  <th className="p-3">Sovereign Jurisdiction</th>
                  <th className="p-3">Throughput</th>
                  <th className="p-3">Last Heartbeat</th>
                  <th className="p-3 text-right">Enclave Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {nodes.map((node) => (
                  <tr key={node.id} className="hover:bg-canvas/60 transition-colors">
                    <td className="p-3 font-bold text-ink">
                      {node.id}
                    </td>
                    <td className="p-3 text-ink-secondary font-sans">
                      {node.location}
                    </td>
                    <td className="p-3 text-civic-blue font-bold">
                      {node.tps}
                    </td>
                    <td className="p-3 text-ink-muted">
                      {node.heartbeat}
                    </td>
                    <td className="p-3 text-right">
                      <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                        {node.status}
                      </span>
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
