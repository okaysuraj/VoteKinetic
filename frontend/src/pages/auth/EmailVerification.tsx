import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { sendEmailVerification } from 'firebase/auth';
import { auth } from '../../firebase';
import { useAuth } from '../../context/AuthContext';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowRight, RefreshCw, AlertTriangle, CheckCircle2, Mail, ArrowLeft } from 'lucide-react';

export const EmailVerification: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [checking, setChecking] = useState(false);
  const [sentMessage, setSentMessage] = useState('');
  const [error, setError] = useState('');
  const [verified, setVerified] = useState<boolean>(Boolean(user?.emailVerified));

  const handleSendVerification = async () => {
    setError('');
    setSentMessage('');
    if (!auth.currentUser) {
      setError('You must be signed in to send a verification email.');
      return;
    }

    setSending(true);
    try {
      await sendEmailVerification(auth.currentUser);
      setSentMessage(`Verification email sent to ${auth.currentUser.email}. Check your inbox and spam folder.`);
    } catch (err: any) {
      setError(err?.message || 'Failed to send verification email.');
    } finally {
      setSending(false);
    }
  };

  const handleCheckStatus = async () => {
    setError('');
    setSentMessage('');
    if (!auth.currentUser) {
      setError('You must be signed in to check verification status.');
      return;
    }

    setChecking(true);
    try {
      await auth.currentUser.reload();
      const isNowVerified = Boolean(auth.currentUser.emailVerified);
      setVerified(isNowVerified);
      if (isNowVerified) {
        setSentMessage('Email address verified. Redirecting...');
      } else {
        setError('Email is not yet verified. Open the link from your inbox, then click Refresh Status.');
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to reload account status.');
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper">
      <CivicHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-12 md:py-16">
        <div className="w-full max-w-md flex flex-col gap-6">
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp
                status={verified ? 'verified' : 'pending'}
                label={verified ? 'EMAIL VERIFIED' : 'VERIFICATION REQUIRED'}
                size="sm"
              />
              <span className="font-mono text-[11px] text-ink-muted uppercase">FIREBASE AUTH</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
              EMAIL VERIFICATION
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Verify ownership of your registered email address using the official Firebase verification link.
            </p>
          </div>

          <CivicCard
            headerPrefix="// ACCOUNT VERIFICATION"
            title={verified ? 'VERIFIED' : 'CHECK INBOX'}
            shadow="lg"
            className="w-full"
          >
            <div className="space-y-5">
              {!user ? (
                <div className="space-y-4">
                  <div className="p-3 bg-amber-50 border-2 border-amber-700 font-mono text-xs text-amber-950">
                    Sign in to your account to request or check an email verification link.
                  </div>
                  <Link to="/login">
                    <BrutalistButton variant="civic" size="lg" fullWidth iconRight={<ArrowRight size={18} />}>
                      SIGN IN
                    </BrutalistButton>
                  </Link>
                </div>
              ) : verified ? (
                <div className="space-y-4">
                  <div className="p-4 bg-emerald-50 border-2 border-emerald-800 text-emerald-950 flex items-start gap-3">
                    <CheckCircle2 size={20} className="text-emerald-700 shrink-0 mt-0.5" />
                    <div className="font-mono text-xs leading-relaxed">
                      <span className="font-bold uppercase block mb-1">Email Address Confirmed</span>
                      <span>{user.email} is verified and ready for voting workflows.</span>
                    </div>
                  </div>
                  <BrutalistButton
                    variant="civic"
                    size="lg"
                    fullWidth
                    onClick={() => navigate('/dashboard')}
                    iconRight={<ArrowRight size={18} />}
                  >
                    CONTINUE TO DASHBOARD
                  </BrutalistButton>
                </div>
              ) : (
                <>
                  <div className="p-4 bg-canvas border border-wire-subtle flex items-start gap-3">
                    <Mail size={18} className="text-civic-blue shrink-0 mt-0.5" />
                    <div className="font-mono text-xs text-ink-secondary leading-relaxed">
                      <span className="block text-ink font-bold mb-1">{user.email}</span>
                      <span>
                        Click below to send a verification link to this address. After opening the link in your email, refresh your status.
                      </span>
                    </div>
                  </div>

                  {sentMessage && (
                    <div className="p-3 bg-emerald-50 border-2 border-emerald-800 flex items-start gap-2 text-xs font-mono text-emerald-950 font-bold">
                      <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-emerald-700" />
                      <span>{sentMessage}</span>
                    </div>
                  )}

                  {error && (
                    <div className="p-3 bg-red-50 border-2 border-civic-red flex items-start gap-2 text-xs font-mono text-civic-red font-bold">
                      <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="space-y-3">
                    <BrutalistButton
                      variant="civic"
                      size="lg"
                      fullWidth
                      onClick={handleCheckStatus}
                      isLoading={checking}
                      iconRight={<RefreshCw size={16} />}
                    >
                      REFRESH VERIFICATION STATUS
                    </BrutalistButton>

                    <BrutalistButton
                      variant="secondary"
                      size="md"
                      fullWidth
                      onClick={handleSendVerification}
                      isLoading={sending}
                      iconLeft={<Mail size={16} />}
                    >
                      SEND VERIFICATION EMAIL
                    </BrutalistButton>
                  </div>
                </>
              )}

              <div className="pt-3 border-t border-wire-hairline flex items-center justify-between text-xs font-mono">
                <Link to="/dashboard" className="text-ink-secondary hover:text-ink flex items-center gap-1">
                  <ArrowLeft size={12} />
                  <span>Back to Dashboard</span>
                </Link>
                <Link to="/verification" className="text-civic-blue hover:underline font-bold">
                  Status Overview
                </Link>
              </div>
            </div>
          </CivicCard>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
