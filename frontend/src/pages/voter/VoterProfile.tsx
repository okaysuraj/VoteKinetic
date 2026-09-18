import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/client';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { User, Key, Mail, ShieldCheck, Copy, Check, Lock, Bell, ArrowRight, ShieldAlert } from 'lucide-react';

export const VoterProfile: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      userApi.getActivityLogs(user).then(res => {
        setLogs(res.activity || []);
      }).catch(console.error);
    }
  }, [user]);

  const voterId = user?.uid ? `VK-${user.uid.slice(0, 8).toUpperCase()}-04` : 'VK-8842-91A-04';

  const handleCopyId = () => {
    navigator.clipboard.writeText(voterId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        {/* Header Title Banner */}
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp status="verified" label="ELECTOR IDENTITY ACTIVE" size="sm" />
            <span className="font-mono text-[11px] text-ink-muted uppercase">PRECINCT DISTRICT 04</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            VOTER CREDENTIAL DOSSIER
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            Immutable citizen registration record, cryptographic key bindings, and sovereign precinct access levels.
          </p>
        </div>

        {/* Master Voter Keycard */}
        <div className="p-6 bg-paper border-2 border-ink shadow-brutal flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 border-2 border-ink bg-canvas flex items-center justify-center text-ink shrink-0">
              <User size={36} strokeWidth={2} />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="font-display font-extrabold text-2xl uppercase text-ink">
                  {user?.displayName || 'Accredited Citizen'}
                </h2>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-ink text-paper uppercase">
                  LEVEL 3 ACCREDITED
                </span>
              </div>
              <p className="font-mono text-xs text-ink-secondary">
                REGISTRAR: DISTRICT 04 METROPOLITAN BOARD
              </p>
            </div>
          </div>

          {/* Copyable Voter Key */}
          <div className="flex items-center gap-2 border-2 border-ink bg-canvas p-2 shrink-0 self-stretch sm:self-auto justify-between">
            <div className="px-2">
              <span className="font-mono text-[10px] text-ink-muted uppercase block">
                CITIZEN ID
              </span>
              <code className="font-mono text-xs font-bold text-ink tracking-wider">
                {voterId}
              </code>
            </div>
            <button
              type="button"
              onClick={handleCopyId}
              className="p-2 border border-ink bg-paper hover:bg-neutral-100 active:translate-x-[1px] active:translate-y-[1px] transition-all font-mono text-xs font-bold flex items-center gap-1"
            >
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-700" />
                  <span className="text-emerald-700">COPIED</span>
                </>
              ) : (
                <>
                  <Copy size={14} />
                  <span>COPY</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bento Grid Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Identity & Enclave */}
          <CivicCard
            headerPrefix="// ENCLAVE SPECS"
            title="AUTHENTICATION BINDINGS"
            shadow="md"
          >
            <div className="space-y-4 font-mono text-xs">
              <div className="flex justify-between border-b border-wire-subtle pb-2">
                <span className="text-ink-muted">ELECTOR EMAIL:</span>
                <span className="font-bold text-ink truncate max-w-[220px]">
                  {user?.email || 'citizen@sovereign.gov'}
                </span>
              </div>
              <div className="flex justify-between border-b border-wire-subtle pb-2">
                <span className="text-ink-muted">KEYPAIR ALGORITHM:</span>
                <span className="font-bold text-ink">Ed25519-Curve25519</span>
              </div>
              <div className="flex justify-between border-b border-wire-subtle pb-2">
                <span className="text-ink-muted">HARDWARE BACKED:</span>
                <span className="font-bold text-emerald-700">YES (FIPS 140-3 L3)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-ink-muted">QUORUM CLEARANCE:</span>
                <span className="font-bold text-ink">GENERAL & MUNICIPAL</span>
              </div>
            </div>
          </CivicCard>

          {/* Quick Actions & Security */}
          <CivicCard
            headerPrefix="// CREDENTIAL ACTIONS"
            title="SECURITY MANAGEMENT"
            shadow="md"
          >
            <div className="space-y-3">
              <BrutalistButton
                variant="outline"
                size="md"
                fullWidth
                onClick={() => navigate('/reset-password')}
                icon={<Key size={16} />}
              >
                RE-MINT PASSPHRASE
              </BrutalistButton>
              <BrutalistButton
                variant="outline"
                size="md"
                fullWidth
                onClick={() => navigate('/voter/security')}
                icon={<Lock size={16} />}
              >
                HARDWARE SESSIONS & ENCLAVES
              </BrutalistButton>
              <BrutalistButton
                variant="outline"
                size="md"
                fullWidth
                onClick={() => navigate('/voter/logs')}
                icon={<ShieldCheck size={16} />}
              >
                INSPECT CRYPTOGRAPHIC AUDIT LOGS
              </BrutalistButton>
            </div>
          </CivicCard>
        </div>

        {/* Legal Disclaimer */}
        <div className="p-4 bg-canvas border border-wire-subtle text-xs font-mono text-ink-secondary leading-relaxed flex items-start gap-2.5">
          <ShieldAlert size={16} className="text-civic-blue shrink-0 mt-0.5" />
          <span>
            Citizen registration records are mathematically attested. Changes to voter precinct assignments require verified in-person signature validation with your local municipal board.
          </span>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
