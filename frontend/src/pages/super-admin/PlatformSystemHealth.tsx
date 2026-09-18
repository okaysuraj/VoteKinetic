import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { 
  Activity, 
  Cpu, 
  CheckCircle2, 
  RefreshCw, 
  ArrowLeft, 
  Globe, 
  Radio, 
  ShieldCheck, 
  Server,
  Zap
} from 'lucide-react';

export const PlatformSystemHealth: React.FC = () => {
  const navigate = useNavigate();
  const [pinging, setPinging] = useState(false);
  const [lastProbe, setLastProbe] = useState('JUST NOW');

  const handlePingNodes = () => {
    setPinging(true);
    setTimeout(() => {
      setPinging(false);
      setLastProbe('1 SECOND AGO');
    }, 1200);
  };

  const validatorNodes = [
    { id: 'VK-NODE-01-ZRH', region: 'Zurich, Switzerland', latency: '12 ms', load: '24%', height: '#14,892,105', status: 'live' as const },
    { id: 'VK-NODE-02-SIN', region: 'Singapore Central', latency: '34 ms', load: '31%', height: '#14,892,105', status: 'live' as const },
    { id: 'VK-NODE-03-FRA', region: 'Frankfurt am Main', latency: '16 ms', load: '28%', height: '#14,892,105', status: 'live' as const },
    { id: 'VK-NODE-04-ASH', region: 'Ashburn, VA (US)', latency: '19 ms', load: '36%', height: '#14,892,105', status: 'live' as const },
    { id: 'VK-NODE-05-TYO', region: 'Tokyo Shinjuku', latency: '42 ms', load: '22%', height: '#14,892,105', status: 'live' as const }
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
            SYSTEM HEALTH TELEMETRY
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="live" label="ALL CLUSTERS OPERATIONAL" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // GLOBAL VALIDATOR NODES MESH
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                INFRASTRUCTURE TELEMETRY
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Real-time consensus latency, peer validator topology, cryptographic memory enclaves, and Byzantine fault tolerance metrics across all sovereign shards.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton 
                variant="primary" 
                size="md"
                onClick={handlePingNodes}
                disabled={pinging}
              >
                <RefreshCw className={`w-4 h-4 mr-1.5 ${pinging ? 'animate-spin' : ''}`} />
                {pinging ? 'PROBING PEERS...' : 'Probe Cluster Latency'}
              </BrutalistButton>
              <Link to="/super-admin/metrics">
                <BrutalistButton variant="secondary" size="md">
                  <Globe className="w-4 h-4 mr-1.5" />
                  Global Nodes
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* System Health Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <CivicCard
            headerPrefix="// PEER LATENCY"
            title="AVERAGE RTT"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              18 ms
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [OPTIMAL PROPAGATION]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// AVAILABILITY"
            title="30-DAY UPTIME"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              99.999%
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [ZERO OUTAGES]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// HARDWARE ENCLAVE"
            title="CPU / MEMORY LOAD"
            shadow="default"
          >
            <div className="text-2xl font-display font-extrabold text-ink my-1">
              28.4% / 14.2 GB
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [FIPS 140-3 LEVEL 4]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// FAULT TOLERANCE"
            title="BFT QUORUM MARGIN"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              +42 NODES
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [33% ATTACK RESISTANT]
            </p>
          </CivicCard>
        </div>

        {/* Validator Nodes Telemetry Matrix */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
              <Server className="w-4 h-4" />
              Accredited Validator Node Cluster
            </h2>
            <span className="font-mono text-xs text-ink-muted">
              PROBED: {lastProbe}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                  <th className="p-3">Node Identifier</th>
                  <th className="p-3">Geographic Region</th>
                  <th className="p-3">Round-Trip Latency</th>
                  <th className="p-3">Compute Load</th>
                  <th className="p-3">Synced Block</th>
                  <th className="p-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {validatorNodes.map((n) => (
                  <tr key={n.id} className="hover:bg-canvas/60 transition-colors">
                    <td className="p-3 font-bold text-ink">
                      {n.id}
                    </td>
                    <td className="p-3 text-ink-secondary font-sans">
                      {n.region}
                    </td>
                    <td className="p-3 text-emerald-800 font-bold">
                      {n.latency}
                    </td>
                    <td className="p-3 text-ink">
                      {n.load}
                    </td>
                    <td className="p-3 text-civic-blue font-bold">
                      {n.height}
                    </td>
                    <td className="p-3 text-right">
                      <StatusStamp status={n.status} label="ONLINE" size="sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Return to Platform */}
        <div className="flex justify-between items-center pt-2">
          <Link to="/super-admin" className="inline-flex items-center gap-1.5 font-mono text-xs text-ink hover:underline font-bold">
            <ArrowLeft className="w-4 h-4" />
            RETURN TO ROOT CONSOLE
          </Link>
          <span className="font-mono text-[10px] text-ink-muted uppercase">
            // SHA-256 CRYPTOGRAPHIC HEARTBEAT PROTOCOL
          </span>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
