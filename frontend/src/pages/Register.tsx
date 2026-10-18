// Voter Registration and Accreditation View.

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../components/CivicHeader';
import { CivicFooter } from '../components/CivicFooter';
import { BrutalistButton } from '../components/ui/BrutalistButton';
import { BrutalistInput } from '../components/ui/BrutalistInput';
import { CivicCard } from '../components/ui/CivicCard';
import { StatusStamp } from '../components/ui/StatusStamp';
import { ArrowRight, AlertTriangle, CheckSquare, Square } from 'lucide-react';

/**
 * Register component handling voter credential onboarding and legal declaration attestation.
 */
export const Register: React.FC = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmId, setConfirmId] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!confirmId) {
      setError('You must confirm your legal electoral identity declaration before proceeding.');
      return;
    }

    if (password.length < 8) {
      setError('Passphrase must be at least 8 characters long.');
      return;
    }

    setIsLoading(true);
    try {
      await register(email, password);
      navigate('/verification');
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please review your submission.');
      setIsLoading(false);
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
              <StatusStamp status="pending" label="ACCREDITATION PORTAL" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">PROTOCOL REG-V2</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
              VOTER REGISTRATION
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Create your cryptographic voting credentials. Your identity will be verified against the official precinct registry.
            </p>
          </div>

          {/* Civic Registration Card */}
          <CivicCard
            headerPrefix="// FORM REG-01"
            title="CREDENTIAL ISSUANCE"
            shadow="lg"
            className="w-full"
          >
            <form className="space-y-5" onSubmit={handleSubmit}>
              <BrutalistInput
                label="Official Email Address"
                type="email"
                required
                placeholder="citizen@organization.org"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                helperText="Must match your official institutional or electoral roster."
              />

              <BrutalistInput
                label="Cryptographic Passphrase"
                type="password"
                required
                placeholder="Minimum 8 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                helperText="Used to derive your zero-knowledge ballot encryption keys."
              />

              {/* Legal Declaration */}
              <div
                onClick={() => setConfirmId(!confirmId)}
                className={`p-3.5 border-2 transition-all cursor-pointer select-none flex items-start gap-3 ${
                  confirmId
                    ? 'border-ink bg-zinc-100 shadow-brutal-sm'
                    : 'border-wire-hairline bg-paper hover:border-ink'
                }`}
              >
                <div className="mt-0.5 shrink-0 text-ink">
                  {confirmId ? <CheckSquare size={18} /> : <Square size={18} />}
                </div>
                <div className="text-xs font-sans text-ink leading-relaxed">
                  <span className="font-bold uppercase font-mono text-[11px] block text-ink mb-0.5">
                    Civic Declaration:
                  </span>
                  I solemnly declare under penalty of perjury and institutional governance regulations that I am an accredited eligible voter and hold sole custody of these credentials.
                </div>
              </div>

              {error && (
                <div className="p-3 bg-red-50 border-2 border-civic-red flex items-start gap-2 text-xs font-mono text-civic-red">
                  <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <BrutalistButton
                type="submit"
                variant="civic"
                size="lg"
                className="w-full"
                isLoading={isLoading}
                iconRight={<ArrowRight size={18} />}
              >
                GENERATE VOTER IDENTITY
              </BrutalistButton>
            </form>
          </CivicCard>

          {/* Login Redirect */}
          <div className="border-2 border-ink bg-paper p-4 text-center font-mono text-xs flex flex-col sm:flex-row items-center justify-between gap-2 shadow-brutal-sm">
            <span className="text-ink-secondary">Already hold accredited credentials?</span>
            <Link
              to="/login"
              className="text-civic-blue font-bold uppercase tracking-wider hover:underline"
            >
              Access Voting Station →
            </Link>
          </div>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
