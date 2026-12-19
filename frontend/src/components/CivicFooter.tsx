// Civic Institutional Footer Component.

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock } from 'lucide-react';
import { API_URL } from '../config/api';

interface FooterHealth {
  status: 'ok' | 'degraded' | 'offline';
  db: string;
  protocol: string;
  timestamp: string;
}

const HEALTH_URL = `${API_URL.replace(/\/api$/, '')}/health`;

/**
 * Standard application footer displaying live API status,
 * protocol details, and working civic navigation links.
 */
export const CivicFooter: React.FC = () => {
  const [health, setHealth] = useState<FooterHealth | null>(null);

  useEffect(() => {
    let active = true;

    const fetchHealth = async () => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const res = await fetch(HEALTH_URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (active) {
          setHealth({
            status: data.status === 'ok' ? 'ok' : 'degraded',
            db: data.db || 'UNKNOWN',
            protocol: data.protocol || 'RSA-2048/AES-256-GCM',
            timestamp: data.timestamp || new Date().toISOString(),
          });
        }
      } catch {
        if (active) {
          setHealth({
            status: 'offline',
            db: 'DISCONNECTED',
            protocol: 'RSA-2048/AES-256-GCM',
            timestamp: new Date().toISOString(),
          });
        }
      } finally {
        clearTimeout(timeout);
      }
    };

    fetchHealth();
    const interval = setInterval(fetchHealth, 60_000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const statusText = !health
    ? 'CHECKING'
    : health.status === 'ok'
    ? 'NOMINAL'
    : health.status === 'degraded'
    ? 'DEGRADED'
    : 'OFFLINE';

  return (
    <footer className="w-full bg-paper border-t-2 border-ink mt-auto no-print">
      {/* Live System Status Banner */}
      <div className="border-b border-wire-hairline bg-canvas py-4 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-4 text-ink-secondary">
            <span className="flex items-center gap-1 text-ink font-bold">
              <ShieldCheck
                size={14}
                className={health?.status === 'ok' ? 'text-civic-green' : 'text-amber-600'}
              />
              API STATUS: {statusText}
            </span>
            <span className="hidden sm:inline text-wire-subtle">|</span>
            <span className="flex items-center gap-1">
              <Lock size={13} />
              {health?.protocol || 'RSA-2048/AES-256-GCM'}
            </span>
            <span className="hidden sm:inline text-wire-subtle">|</span>
            <span>DB: {health?.db || 'CHECKING'}</span>
          </div>
          <div className="text-ink-muted text-[11px]">
            {health?.timestamp
              ? `LAST CHECK: ${new Date(health.timestamp).toLocaleString('en-GB', { timeZone: 'UTC', hour12: false })} UTC`
              : 'CONNECTING TO BACKEND...'}
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 bg-ink text-paper font-display font-bold text-sm flex items-center justify-center">
                VK
              </span>
              <span className="font-display font-extrabold text-base tracking-tight text-ink uppercase">
                VOTEKINETIC
              </span>
            </div>
            <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-md leading-relaxed">
              Electronic voting platform with client-side ballot encryption, single-use voting tokens, and anonymous SHA-256 receipt verification.
            </p>
            <div className="font-mono text-[11px] text-ink-muted">
              © {new Date().getFullYear()} VoteKinetic Platform.
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-ink font-bold mb-3">
              [CIVIC PROTOCOL]
            </h4>
            <ul className="space-y-2 font-mono text-xs text-ink-secondary">
              <li><Link to="/voter/integrity" className="hover:text-civic-blue transition-colors">Integrity Verification</Link></li>
              <li><Link to="/voter/verification" className="hover:text-civic-blue transition-colors">Receipt Verification</Link></li>
              <li><Link to="/voter/trace" className="hover:text-civic-blue transition-colors">Anonymous Vote Trace</Link></li>
              <li><Link to="/voter/security" className="hover:text-civic-blue transition-colors">Session Security</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-ink font-bold mb-3">
              [OVERSIGHT]
            </h4>
            <ul className="space-y-2 font-mono text-xs text-ink-secondary">
              <li><Link to="/observer/audit" className="hover:text-civic-blue transition-colors">Audit Trail Log</Link></li>
              <li><Link to="/observer" className="hover:text-civic-blue transition-colors">Observer Portal</Link></li>
              <li><Link to="/voter/elections" className="hover:text-civic-blue transition-colors">Ballot Registry</Link></li>
              <li><Link to="/voter/accessibility" className="hover:text-civic-blue transition-colors">Accessibility & Locale</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-wire-hairline pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
          <span>CLIENT-SIDE RSA-2048 ENCRYPTION // ANONYMOUS TOKEN SUBMISSION</span>
          <div className="flex gap-4">
            <Link to="/voter/verification" className="hover:text-ink transition-colors">VERIFY RECEIPT</Link>
            <span>•</span>
            <Link to="/voter/integrity" className="hover:text-ink transition-colors">INTEGRITY</Link>
            <span>•</span>
            <span>SYSTEM STATUS: {statusText}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
