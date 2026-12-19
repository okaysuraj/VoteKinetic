import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../firebase';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowRight, ArrowLeft, CheckCircle2, ShieldAlert, AlertTriangle } from 'lucide-react';

export const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError('');
    try {
      await sendPasswordResetEmail(auth, email.trim());
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || 'Failed to send password reset email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper">
      <CivicHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-12 md:py-16">
        <div className="w-full max-w-md flex flex-col gap-6">
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp status="pending" label="CREDENTIAL RECOVERY" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">FIREBASE AUTH</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
              PASSPHRASE RECOVERY
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Request a password reset link for your registered voter account.
            </p>
          </div>

          <CivicCard
            headerPrefix="// FORM REC-01"
            title="PASSWORD RESET REQUEST"
            shadow="lg"
            className="w-full"
          >
            {!submitted ? (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="p-3.5 bg-canvas border border-wire-subtle text-xs font-mono text-ink-secondary leading-relaxed flex items-start gap-2.5">
                  <ShieldAlert size={16} className="text-civic-blue shrink-0 mt-0.5" />
                  <span>
                    Firebase Auth will email a single-use password reset link to your registered address.
                  </span>
                </div>

                <BrutalistInput
                  label="Registered Elector Email"
                  type="email"
                  required
                  placeholder="voter@organization.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  helperText="Enter the email address associated with your account."
                />

                {error && (
                  <div className="p-3 bg-red-50 border-2 border-civic-red flex items-start gap-2 text-xs font-mono text-civic-red font-bold">
                    <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <BrutalistButton
                  type="submit"
                  variant="civic"
                  size="lg"
                  className="w-full"
                  isLoading={loading}
                  disabled={loading}
                  iconRight={<ArrowRight size={18} />}
                >
                  SEND RESET LINK
                </BrutalistButton>
              </form>
            ) : (
              <div className="space-y-5 text-left">
                <div className="p-4 bg-emerald-50 border-2 border-emerald-800 text-emerald-950 space-y-2">
                  <div className="flex items-center gap-2 font-display font-bold text-base uppercase">
                    <CheckCircle2 size={18} className="text-emerald-700" />
                    <span>RESET EMAIL SENT</span>
                  </div>
                  <p className="font-mono text-xs leading-relaxed">
                    A password reset link has been sent to <strong>{email}</strong>. Open the link from your email to choose a new password.
                  </p>
                </div>

                <div className="pt-2 flex flex-col gap-3">
                  <Link to="/login">
                    <BrutalistButton variant="primary" size="md" className="w-full">
                      RETURN TO SIGN IN
                    </BrutalistButton>
                  </Link>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setError('');
                    }}
                    className="font-mono text-xs text-ink-muted hover:text-ink text-center underline uppercase tracking-wider py-1"
                  >
                    Use a different email address
                  </button>
                </div>
              </div>
            )}
          </CivicCard>

          <div className="border-2 border-ink bg-paper p-4 text-center font-mono text-xs flex items-center justify-center gap-2 shadow-brutal-sm">
            <Link
              to="/login"
              className="text-ink font-bold uppercase tracking-wider hover:text-civic-blue flex items-center gap-1.5"
            >
              <ArrowLeft size={14} />
              <span>Return to Voter Sign In</span>
            </Link>
          </div>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
