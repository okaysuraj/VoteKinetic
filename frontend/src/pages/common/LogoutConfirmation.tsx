import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { LogOut, ArrowLeft, ShieldAlert, AlertTriangle } from 'lucide-react';

export const LogoutConfirmation: React.FC = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-12 md:py-16">
        <div className="w-full max-w-md flex flex-col gap-6">
          {/* Header Title Banner */}
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp status="pending" label="SESSION DISCONNECT" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">PROTOCOL SEC-TERM</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
              CONFIRM SIGN OUT
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Terminate your authenticated voter session and purge all ephemeral cryptographic keys from memory.
            </p>
          </div>

          {/* Civic Card */}
          <CivicCard
            headerPrefix="// AUTH TERMINATION"
            title="SESSION DISCONNECT REQUEST"
            shadow="lg"
            className="w-full"
          >
            <div className="space-y-6">
              <div className="border-b-2 border-ink pb-5 flex items-start gap-4">
                <div className="w-12 h-12 border-2 border-ink bg-amber-100 text-amber-900 flex items-center justify-center shrink-0">
                  <AlertTriangle size={24} />
                </div>
                <div className="space-y-1">
                  <h2 className="font-display font-bold text-lg uppercase text-ink">
                    Purge Active Keypair
                  </h2>
                  <p className="font-mono text-xs text-ink-muted">
                    USER ID: {user?.uid || 'VK-8472-91A'}
                  </p>
                </div>
              </div>

              <div className="p-3.5 bg-canvas border border-wire-subtle text-xs font-mono text-ink-secondary leading-relaxed flex items-start gap-2.5">
                <ShieldAlert size={16} className="text-civic-blue shrink-0 mt-0.5" />
                <span>
                  Any unsubmitted ballot selections will be purged from local device storage. Confirmed blockchain receipts will remain permanently recorded.
                </span>
              </div>

              <div className="space-y-3 pt-2">
                <BrutalistButton
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={handleLogout}
                  icon={<LogOut size={16} />}
                >
                  SIGN OUT & PURGE ENCLAVE
                </BrutalistButton>
                <BrutalistButton
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => navigate(-1)}
                  icon={<ArrowLeft size={16} />}
                >
                  CANCEL & REMAIN CONNECTED
                </BrutalistButton>
              </div>
            </div>
          </CivicCard>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
