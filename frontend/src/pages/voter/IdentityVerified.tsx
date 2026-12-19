import React from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ShieldCheck, AlertTriangle, ArrowRight, Mail } from 'lucide-react';

export const IdentityVerified: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const isVerified = Boolean(user?.emailVerified);

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-xl mx-auto px-4 md:px-8 py-12 md:py-16 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className={`${isVerified ? 'bg-civic-green' : 'bg-amber-600'} text-paper px-2.5 py-1 font-bold`}>
              {isVerified ? 'VERIFIED' : 'PENDING'}
            </span>
            <span className="font-bold text-ink uppercase">
              ACCOUNT VERIFICATION STATUS
            </span>
          </div>
          <StatusStamp
            status={isVerified ? 'verified' : 'pending'}
            label={isVerified ? 'EMAIL VERIFIED' : 'UNVERIFIED'}
            size="sm"
          />
        </div>

        <CivicCard
          headerPrefix="// IDENTITY CHECK"
          title={isVerified ? 'IDENTITY CONFIRMED' : 'VERIFICATION REQUIRED'}
          shadow="lg"
          className="w-full"
        >
          <div className="space-y-6">
            <div className="border-b-2 border-ink pb-6 flex items-start gap-4">
              <div
                className={`w-14 h-14 border-2 flex items-center justify-center shrink-0 ${
                  isVerified
                    ? 'bg-emerald-100 border-emerald-800 text-emerald-900'
                    : 'bg-amber-100 border-amber-700 text-amber-900'
                }`}
              >
                {isVerified ? <ShieldCheck size={32} /> : <AlertTriangle size={32} />}
              </div>
              <div className="space-y-1 min-w-0">
                <h1 className="font-display font-extrabold text-2xl uppercase text-ink">
                  {isVerified ? 'Email Verified' : 'Email Not Yet Verified'}
                </h1>
                <p className="font-mono text-xs text-ink-muted break-all">
                  {user?.email || 'No signed-in email'}
                </p>
              </div>
            </div>

            <p className="font-sans text-xs md:text-sm text-ink-secondary leading-relaxed">
              {isVerified
                ? 'Your Firebase Auth email address is verified. You can proceed to check eligibility and access the official ballot.'
                : 'Your email address has not been verified yet. Verify your email before proceeding to ensure full account security.'}
            </p>

            <div className="p-4 bg-canvas border border-wire-subtle font-mono text-xs space-y-2">
              <div className="flex justify-between gap-2">
                <span className="text-ink-muted uppercase">USER ID:</span>
                <span className="font-bold text-ink">{user?.uid ? `${user.uid.slice(0, 12)}...` : '—'}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-ink-muted uppercase">EMAIL VERIFIED:</span>
                <span className={`font-bold ${isVerified ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {isVerified ? 'TRUE' : 'FALSE'}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t-2 border-ink flex flex-col gap-3">
              {isVerified ? (
                <BrutalistButton
                  variant="civic"
                  size="lg"
                  fullWidth
                  onClick={() => navigate(id ? `/voter/ballot/${id}` : '/voter/elections')}
                  iconRight={<ArrowRight size={18} />}
                >
                  OPEN OFFICIAL BALLOT
                </BrutalistButton>
              ) : (
                <>
                  <Link to="/verify-email" className="w-full">
                    <BrutalistButton
                      variant="civic"
                      size="lg"
                      fullWidth
                      iconLeft={<Mail size={18} />}
                    >
                      VERIFY EMAIL ADDRESS
                    </BrutalistButton>
                  </Link>
                  <BrutalistButton
                    variant="secondary"
                    size="md"
                    fullWidth
                    onClick={() => navigate(id ? `/voter/elections/${id}` : '/voter/elections')}
                  >
                    RETURN TO ELECTION
                  </BrutalistButton>
                </>
              )}
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
