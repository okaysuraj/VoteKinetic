// Civic Institutional Footer Component.

import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Lock } from 'lucide-react';

/**
 * Standard application footer displaying security compliance credentials,
 * civic protocol links, and open audit ledger access.
 */
export const CivicFooter: React.FC = () => {

  return (
    <footer className="w-full bg-paper border-t-2 border-ink mt-auto no-print">
      {/* Verification Ledger Banner */}
      <div className="border-b border-wire-hairline bg-canvas py-4 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-4 text-ink-secondary">
            <span className="flex items-center gap-1 text-ink font-bold">
              <ShieldCheck size={14} className="text-civic-green" />
              FEDERAL CRYPTOGRAPHIC AUDIT VERIFIED
            </span>
            <span className="hidden sm:inline text-wire-subtle">|</span>
            <span className="flex items-center gap-1">
              <Lock size={13} />
              END-TO-END VERIFIABLE (E2EV)
            </span>
            <span className="hidden sm:inline text-wire-subtle">|</span>
            <span>ZERO-KNOWLEDGE TALLY SHIELD</span>
          </div>
          <div className="text-ink-muted text-[11px]">
            LEDGER GENESIS: 2024-03-01 // AUDIT HASH: 0x94EF...7B2A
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
              State-grade electronic voting and democratic consensus protocol. Ballots are cryptographically sealed at the edge and verifiable on an immutable ledger.
            </p>
            <div className="font-mono text-[11px] text-ink-muted">
              © {new Date().getFullYear()} VoteKinetic Platform. Public Sector Institutional Grade.
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-ink font-bold mb-3">
              [CIVIC PROTOCOL]
            </h4>
            <ul className="space-y-2 font-mono text-xs text-ink-secondary">
              <li><Link to="/voter/integrity" className="hover:text-civic-blue transition-colors">Integrity Verification</Link></li>
              <li><Link to="/voter/trace" className="hover:text-civic-blue transition-colors">Anonymous Vote Trace</Link></li>
              <li><Link to="/observer" className="hover:text-civic-blue transition-colors">Public Audit Ledger</Link></li>
              <li><Link to="/voter/security" className="hover:text-civic-blue transition-colors">Session Cryptography</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs uppercase tracking-widest text-ink font-bold mb-3">
              [GOVERNANCE]
            </h4>
            <ul className="space-y-2 font-mono text-xs text-ink-secondary">
              <li><a href="#audit" className="hover:text-civic-blue transition-colors">Independent Security Audit</a></li>
              <li><a href="#compliance" className="hover:text-civic-blue transition-colors">FIPS 140-3 Compliance</a></li>
              <li><a href="#keys" className="hover:text-civic-blue transition-colors">Threshold Key Ceremony</a></li>
              <li><a href="#privacy" className="hover:text-civic-blue transition-colors">Voter Privacy Architecture</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-wire-hairline pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-ink-muted">
          <span>HOSTED ON RESILIENT INSTITUTIONAL INFRASTRUCTURE</span>
          <div className="flex gap-4">
            <span className="hover:text-ink cursor-pointer">PRIVACY PROTOCOL</span>
            <span>•</span>
            <span className="hover:text-ink cursor-pointer">LEGAL STATUS</span>
            <span>•</span>
            <span className="hover:text-ink cursor-pointer">SYSTEM STATUS: NOMINAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
