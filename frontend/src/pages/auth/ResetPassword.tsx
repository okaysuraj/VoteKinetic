import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { confirmPasswordReset, updatePassword } from 'firebase/auth';
import { auth } from '../../firebase';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { BrutalistInput } from '../../components/ui/BrutalistInput';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowRight, CheckCircle2, CheckSquare, Square, AlertTriangle } from 'lucide-react';

export const ResetPassword = () => {
  const [searchParams] = useSearchParams();
  const oobCode = searchParams.get('oobCode');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const requirements = {
    length: password.length >= 8,
    upper: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password)
  };

  const allMet = Object.values(requirements).every(Boolean);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!allMet) {
      setError('Your new passphrase does not fulfill all institutional cryptographic requirements.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Confirmation passphrase does not match.');
      return;
    }

    setLoading(true);
    try {
      if (oobCode) {
        await confirmPasswordReset(auth, oobCode, password);
      } else if (auth.currentUser) {
        await updatePassword(auth.currentUser, password);
      } else {
        throw new Error('No valid reset code provided. Please use the reset link sent to your email.');
      }
      setSubmitted(true);
    } catch (err: any) {
      setError(err?.message || 'Failed to update passphrase.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper">
      <CivicHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-12 md:py-16">
        <div className="w-full max-w-md flex flex-col gap-6">
          {/* Header Title Banner */}
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp status="live" label="KEY EXCHANGE" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">PROTOCOL SEC-RESET</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
              RESET PASSPHRASE
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Mint a replacement cryptographic passphrase to secure your digital ballot access.
            </p>
          </div>

          {/* Civic Card */}
          <CivicCard
            headerPrefix="// FORM SEC-KEY"
            title="SECURITY RE-MINTING"
            shadow="lg"
            className="w-full"
          >
            {!submitted ? (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <BrutalistInput
                  label="New Cryptographic Passphrase"
                  type="password"
                  required
                  placeholder="Minimum 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />

                <BrutalistInput
                  label="Confirm Replacement Passphrase"
                  type="password"
                  required
                  placeholder="Re-enter passphrase"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />

                {/* Password Criteria Checklist */}
                <div className="p-3.5 bg-canvas border border-wire-subtle space-y-2 font-mono text-xs text-ink">
                  <span className="text-[10px] uppercase font-bold text-ink-muted block mb-1">
                    CRYPTOGRAPHIC COMPLEXITY CRITERIA:
                  </span>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      {requirements.length ? <CheckSquare size={14} className="text-civic-green" /> : <Square size={14} className="text-ink-muted" />}
                      <span className={requirements.length ? 'font-bold text-ink' : 'text-ink-secondary'}>At least 8 characters in length</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {requirements.upper ? <CheckSquare size={14} className="text-civic-green" /> : <Square size={14} className="text-ink-muted" />}
                      <span className={requirements.upper ? 'font-bold text-ink' : 'text-ink-secondary'}>One uppercase letter [A-Z]</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {requirements.number ? <CheckSquare size={14} className="text-civic-green" /> : <Square size={14} className="text-ink-muted" />}
                      <span className={requirements.number ? 'font-bold text-ink' : 'text-ink-secondary'}>One numerical digit [0-9]</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {requirements.special ? <CheckSquare size={14} className="text-civic-green" /> : <Square size={14} className="text-ink-muted" />}
                      <span className={requirements.special ? 'font-bold text-ink' : 'text-ink-secondary'}>One special character symbol</span>
                    </div>
                  </div>
                </div>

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
                  disabled={!allMet || !confirmPassword}
                  iconRight={<ArrowRight size={18} />}
                >
                  CONFIRM NEW CREDENTIALS
                </BrutalistButton>
              </form>
            ) : (
              <div className="space-y-5 text-left">
                <div className="p-4 bg-emerald-50 border-2 border-emerald-800 text-emerald-950 space-y-2">
                  <div className="flex items-center gap-2 font-display font-bold text-base uppercase">
                    <CheckCircle2 size={18} className="text-emerald-700" />
                    <span>PASSPHRASE RE-MINTED SUCCESSFULLY</span>
                  </div>
                  <p className="font-mono text-xs leading-relaxed">
                    Your voter encryption keys have been updated. All previous active sessions have been invalidated.
                  </p>
                </div>

                <BrutalistButton
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => navigate('/login')}
                  iconRight={<ArrowRight size={18} />}
                >
                  SIGN IN WITH NEW CREDENTIALS
                </BrutalistButton>
              </div>
            )}
          </CivicCard>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
