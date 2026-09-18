import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Vote, Key, ShieldAlert, FileText, Download, CheckCircle2, ArrowLeft, ShieldCheck } from 'lucide-react';

export const VoterActivityLogs: React.FC = () => {
  const navigate = useNavigate();

  const logs = [
    {
      id: '1',
      timestamp: '2026-10-14 14:32:01 UTC',
      eventType: 'BALLOT COMMITMENT',
      status: 'VERIFIED',
      nodeId: 'NODE-EAST-01',
      hash: '0x7a3...f9b2',
      isError: false
    },
    {
      id: '2',
      timestamp: '2026-10-14 14:31:45 UTC',
      eventType: 'ENCLAVE AUTHENTICATION',
      status: 'VERIFIED',
      nodeId: 'NODE-WEST-02',
      hash: '0x3b1...c4a9',
      isError: false
    },
    {
      id: '3',
      timestamp: '2026-10-14 14:31:12 UTC',
      eventType: 'QUORUM CLEARANCE CHALLENGE',
      status: 'CHALLENGED',
      nodeId: 'NODE-CENTRAL-01',
      hash: '0x9f2...e1d4',
      isError: true
    },
    {
      id: '4',
      timestamp: '2026-10-14 14:30:55 UTC',
      eventType: 'ZERO-KNOWLEDGE BLINDING',
      status: 'VERIFIED',
      nodeId: 'LOCAL-SANDBOX',
      hash: '0x1a8...b7c3',
      isError: false
    },
    {
      id: '5',
      timestamp: '2026-10-14 14:30:10 UTC',
      eventType: 'EPHEMERAL TOKEN ISSUANCE',
      status: 'VERIFIED',
      nodeId: 'NODE-WEST-01',
      hash: '0x5c4...a2f8',
      isError: false
    }
  ];

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        {/* Header Title Banner */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <StatusStamp status="live" label="AUDIT TRAIL IMMUTABLE" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">LEDGER HEIGHT #84,912</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
              ACTIVITY AUDIT LOGS
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Cryptographic ledger telemetry documenting all citizen credential authentications and ballot transmissions.
            </p>
          </div>

          <BrutalistButton
            variant="outline"
            size="sm"
            onClick={() => alert('Exporting cryptographic audit log CSV with digital signature...')}
            icon={<Download size={14} />}
            className="shrink-0"
          >
            EXPORT AUDIT CSV
          </BrutalistButton>
        </div>

        {/* Logs Table / Cards */}
        <CivicCard
          headerPrefix="// IMMUTABLE TELEMETRY"
          title="ELECTOR SESSION EVENTS"
          shadow="lg"
          className="w-full"
        >
          <div className="space-y-3">
            {logs.map((log) => (
              <div
                key={log.id}
                className="p-4 bg-canvas border-2 border-ink flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-mono text-xs hover:bg-paper transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 border border-ink flex items-center justify-center shrink-0 ${
                    log.isError ? 'bg-red-100 text-red-900' : 'bg-paper text-ink'
                  }`}>
                    {log.isError ? <ShieldAlert size={18} /> : <ShieldCheck size={18} />}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm uppercase text-ink">
                      {log.eventType}
                    </h3>
                    <p className="text-ink-muted text-[11px]">
                      {log.timestamp}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 border-wire-subtle pt-2 sm:pt-0">
                  <div className="sm:text-right">
                    <span className="text-[10px] font-bold text-ink-muted uppercase block">
                      {log.nodeId}
                    </span>
                    <code className="text-ink font-bold">
                      {log.hash}
                    </code>
                  </div>
                  <span className={`px-2 py-0.5 border text-[10px] font-bold uppercase shrink-0 ${
                    log.isError
                      ? 'bg-red-100 border-red-800 text-red-900'
                      : 'bg-emerald-100 border-emerald-800 text-emerald-800'
                  }`}>
                    [{log.status}]
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CivicCard>

        <div className="pt-2">
          <BrutalistButton
            variant="outline"
            size="md"
            fullWidth
            onClick={() => navigate('/dashboard')}
            icon={<ArrowLeft size={16} />}
          >
            RETURN TO ELECTOR DASHBOARD
          </BrutalistButton>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
