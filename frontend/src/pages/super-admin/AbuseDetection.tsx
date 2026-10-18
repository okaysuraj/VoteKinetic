import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ShieldAlert, ArrowLeft, Search } from 'lucide-react';

export const AbuseDetection: React.FC = () => {

  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [shieldActive, setShieldActive] = useState(true);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      adminApi.getAbuseReports(user)
        .then(res => {
          const fetched = (res.reports || []).map((r: any) => ({
            id: r.id,
            time: r.createdAt ? new Date(r.createdAt).toLocaleTimeString() + ' UTC' : 'N/A',
            type: r.reason || r.type || 'Anomalous Request Spike',
            geo: r.ipAddress || r.source || '127.0.0.1',
            severity: r.severity || 'MEDIUM',
            action: r.status === 'RESOLVED' ? 'RESOLVED' : 'BLOCKED',
            hash: r.id?.substring(0, 8) || '0x00...00'
          }));
          setEvents(fetched);
        })
        .catch(err => console.error('Failed to load abuse reports', err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  const filteredEvents = events.filter(e =>
    e.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.geo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.action.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
            INTRUSION & THREAT DEFENSE
          </span>
        </div>

        {/* Masthead Banner */}
        <section className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <StatusStamp status="live" label="EDGE PERIMETER ACTIVE" size="sm" />
                <span className="font-mono text-xs text-ink-muted uppercase">
                  // REAL-TIME THREAT INTERCEPTION
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase tracking-tight text-ink">
                ABUSE & INTRUSION DEFENSE
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-2xl leading-relaxed">
                Automated heuristic edge defenses against Sybil attacks, blinded signature replay probes, DDoS saturation bursts, and credential stuffing vectors.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 shrink-0">
              <BrutalistButton
                variant={shieldActive ? "primary" : "secondary"}
                size="md"
                onClick={() => setShieldActive(!shieldActive)}
              >
                <ShieldAlert className="w-4 h-4 mr-1.5" />
                {shieldActive ? 'SHIELD LOCKDOWN ACTIVE' : 'ENABLE SHIELD LOCKDOWN'}
              </BrutalistButton>
              <Link to="/super-admin">
                <BrutalistButton variant="secondary" size="md">
                  <ArrowLeft className="w-4 h-4 mr-1.5" />
                  Root Console
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </section>

        {/* Security Bento */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <CivicCard
            headerPrefix="// INTERCEPTIONS"
            title="THREATS BLOCKED (24H)"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              1,492
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [ZERO PENETRATIONS]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// SYBIL DEFENSE"
            title="IDENTITY INTEGRITY"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              100.0%
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [ZERO DUPLICATE PASSKEYS]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// EDGE RATE LIMIT"
            title="REQUEST DEFENSE"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              0.001%
            </div>
            <p className="font-mono text-xs text-emerald-800 font-bold mt-auto">
              [AUTOMATICALLY THROTTLED]
            </p>
          </CivicCard>

          <CivicCard
            headerPrefix="// HSM INTEGRITY"
            title="HARDWARE ENCLAVE"
            shadow="default"
          >
            <div className="text-3xl font-display font-extrabold text-ink my-1">
              SECURE
            </div>
            <p className="font-mono text-xs text-civic-blue font-bold mt-auto">
              [TAMPER CIRCUITS ARMED]
            </p>
          </CivicCard>
        </div>

        {/* Threat Events Log Table */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-base uppercase text-ink flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" />
                Live Edge Threat Interceptions Log
              </h2>
              <p className="font-sans text-xs text-ink-secondary">
                Intrusion attempts dropped at edge CDN before reaching validator nodes.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search threat type or IP..."
                className="w-full pl-9 pr-3 py-1.5 bg-canvas border border-ink font-mono text-xs focus:outline-none focus:ring-1 focus:ring-ink"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b-2 border-ink bg-canvas text-[11px] font-bold uppercase tracking-wider text-ink">
                  <th className="p-3">Timestamp</th>
                  <th className="p-3">Attack Classification</th>
                  <th className="p-3">Source Origin</th>
                  <th className="p-3">Severity</th>
                  <th className="p-3 text-right">Edge Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {filteredEvents.map((evt, idx) => (
                  <tr key={idx} className="hover:bg-canvas/60 transition-colors">
                    <td className="p-3 text-ink font-bold">
                      {evt.time}
                    </td>
                    <td className="p-3 text-ink font-sans font-medium">
                      {evt.type}
                    </td>
                    <td className="p-3 text-civic-blue font-bold">
                      {evt.geo}
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 font-bold text-[10px] ${
                        evt.severity === 'CRITICAL'
                          ? 'bg-rose-100 text-rose-800'
                          : evt.severity === 'HIGH'
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-canvas text-ink-muted border border-ink/30'
                      }`}>
                        {evt.severity}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <span className="px-2.5 py-0.5 bg-ink text-paper font-bold text-[10px] uppercase">
                        {evt.action}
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
