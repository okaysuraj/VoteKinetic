import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { 
  Building2, 
  ShieldCheck, 
  Key, 
  ArrowLeft, 
  CheckCircle2, 
  Cpu, 
  AlertTriangle,
  Server,
  FileCheck
} from 'lucide-react';

export const CreateOrganizationSuperAdmin: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [sector, setSector] = useState('Governmental Agency');
  const [email, setEmail] = useState('');
  const [tier, setTier] = useState('SOVEREIGN ENTERPRISE');
  const [nodeCount, setNodeCount] = useState(16);
  const [rootKey, setRootKey] = useState('ed25519_pk_0x8f2a9914c1e028b8d4f09281a8b417c80214ef');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      navigate('/super-admin/orgs');
    }, 1000);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/super-admin/orgs" className="hover:text-ink hover:underline">
            TENANT ORGANIZATIONS
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase">
            PROVISION NEW WORKSPACE
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="active" label="PROVISIONING PROTOCOL" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // ROOT SHARD ALLOCATION
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                PROVISION TENANT WORKSPACE
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-xl leading-relaxed">
                Initialize an isolated institutional voting instance. Automatically generates genesis smart contracts, provisions dedicated validator clusters, and enclaves root administrator certificates.
              </p>
            </div>

            <Link to="/super-admin/orgs">
              <BrutalistButton variant="secondary" size="md">
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                Return to Directory
              </BrutalistButton>
            </Link>
          </div>
        </section>

        {/* Provisioning Dossier Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8 space-y-6">
            <div className="border-b-2 border-ink pb-3 flex items-center justify-between">
              <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                Institutional Dossier Parameters
              </h2>
              <span className="font-mono text-xs text-ink-muted">
                SECTION 01 / 03
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="font-mono text-xs font-bold text-ink uppercase block">
                  Organization Legal Entity Name *
                </label>
                <input 
                  type="text" 
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Federal Department of Justice"
                  className="w-full px-3.5 py-2.5 bg-canvas border-2 border-ink font-sans text-sm focus:outline-none focus:ring-1 focus:ring-ink"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase block">
                  Governance Sector *
                </label>
                <select 
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-canvas border-2 border-ink font-sans text-xs focus:outline-none focus:ring-1 focus:ring-ink"
                >
                  <option>Governmental Agency</option>
                  <option>State Electoral Commission</option>
                  <option>Labor & Collective Bargaining</option>
                  <option>Corporate Shareholder Assembly</option>
                  <option>Academic Governance & Senate</option>
                  <option>Non-Governmental Organization</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase block">
                  Authorized Officer Email *
                </label>
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. governance@justice.gov"
                  className="w-full px-3.5 py-2.5 bg-canvas border-2 border-ink font-sans text-sm focus:outline-none focus:ring-1 focus:ring-ink"
                />
              </div>
            </div>

            {/* Architecture & Tier */}
            <div className="border-t-2 border-ink pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-sm uppercase text-ink flex items-center gap-2">
                  <Server className="w-4 h-4" />
                  Cluster Tier & Node Enclave
                </h3>
                <span className="font-mono text-xs text-ink-muted">
                  SECTION 02 / 03
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { tier: 'SOVEREIGN ENTERPRISE', nodes: '32-64 Nodes', rate: 'Dedicated Hardware Enclave' },
                  { tier: 'INSTITUTIONAL', nodes: '16 Nodes', rate: 'Dedicated Shard Partition' },
                  { tier: 'STANDARD', nodes: '8 Nodes', rate: 'Shared Quorum Pool' }
                ].map((item) => (
                  <div 
                    key={item.tier}
                    onClick={() => setTier(item.tier)}
                    className={`p-4 border-2 cursor-pointer transition-all ${
                      tier === item.tier 
                        ? 'border-ink bg-canvas shadow-brutal' 
                        : 'border-ink/40 bg-paper hover:border-ink'
                    }`}
                  >
                    <span className="font-display font-bold text-xs uppercase block text-ink">
                      {item.tier}
                    </span>
                    <span className="font-mono text-xs font-bold text-civic-blue block mt-1">
                      {item.nodes}
                    </span>
                    <span className="font-sans text-[11px] text-ink-secondary block mt-0.5">
                      {item.rate}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 pt-2">
                <label className="font-mono text-xs font-bold text-ink uppercase block">
                  Dedicated Validator Nodes Allocation ({nodeCount} Nodes)
                </label>
                <input 
                  type="range"
                  min="4"
                  max="64"
                  step="4"
                  value={nodeCount}
                  onChange={(e) => setNodeCount(Number(e.target.value))}
                  className="w-full accent-ink cursor-pointer"
                />
                <div className="flex justify-between font-mono text-[10px] text-ink-muted">
                  <span>4 Minimal Nodes</span>
                  <span>16 Standard</span>
                  <span>64 High-Throughput Fault-Tolerant</span>
                </div>
              </div>
            </div>

            {/* Root Cryptographic Certificates */}
            <div className="border-t-2 border-ink pt-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-sm uppercase text-ink flex items-center gap-2">
                  <Key className="w-4 h-4" />
                  Root Administrator Key Ceremony
                </h3>
                <span className="font-mono text-xs text-ink-muted">
                  SECTION 03 / 03
                </span>
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase block">
                  Administrator Ed25519 Public Key Digest *
                </label>
                <input 
                  type="text" 
                  required
                  value={rootKey}
                  onChange={(e) => setRootKey(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-canvas border-2 border-ink font-mono text-xs text-ink focus:outline-none focus:ring-1 focus:ring-ink"
                />
                <span className="font-mono text-[10px] text-ink-muted block">
                  // This public key will sign genesis block genesis-receipt.json
                </span>
              </div>
            </div>

            {/* Submit Actions */}
            <div className="border-t-2 border-ink pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs font-mono text-ink-secondary">
                <FileCheck className="w-4 h-4 text-emerald-800 shrink-0" />
                <span>NIST SP 800-53 / FIPS 140-3 Compliant Protocol</span>
              </div>

              <BrutalistButton 
                type="submit" 
                variant="primary" 
                size="lg"
                disabled={submitting}
                className="w-full sm:w-auto"
              >
                {submitting ? 'ALLOCATING SHARD...' : 'PROVISION SOVEREIGN TENANT'}
              </BrutalistButton>
            </div>
          </div>
        </form>
      </main>

      <CivicFooter />
    </div>
  );
};
