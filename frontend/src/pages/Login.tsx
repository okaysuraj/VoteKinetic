// Voter Identity Authentication and Login View.

import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../components/CivicHeader';
import { CivicFooter } from '../components/CivicFooter';
import { BrutalistButton } from '../components/ui/BrutalistButton';
import { BrutalistInput } from '../components/ui/BrutalistInput';
import { CivicCard } from '../components/ui/CivicCard';
import { StatusStamp } from '../components/ui/StatusStamp';
import { ArrowRight, AlertTriangle } from 'lucide-react';

/**
 * Login component rendering the identity portal and role quick-fill presets.
 */
export const Login: React.FC = () => {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please verify your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoFill = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('password123');
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper">
      <CivicHeader />

      <main className="flex-grow flex items-center justify-center px-4 py-12 md:py-16">
        <div className="w-full max-w-md flex flex-col gap-6">
          {/* Header Title Banner */}
          <div className="text-left space-y-2">
            <div className="flex items-center gap-2">
              <StatusStamp status="live" label="SECURE ACCESS NODE" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">TLS 1.3 // ED25519</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-4xl uppercase tracking-tight text-ink">
              VOTER TERMINAL
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Authenticate your identity to retrieve active election ballots, cast encrypted votes, and view cryptographic receipts.
            </p>
          </div>

          {/* Civic Login Card */}
          <CivicCard
            headerPrefix="// FORM AUTH-01"
            title="CREDENTIAL ENTRY"
            shadow="lg"
            className="w-full"
          >
            <form className="space-y-5" onSubmit={handleSubmit}>
              <BrutalistInput
                label="Registered Email Address"
                type="email"
                required
                placeholder="citizen@organization.org"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <span className="font-mono text-xs uppercase tracking-wider text-ink font-bold">
                    Passphrase
                  </span>
                  <Link
                    to="/forgot-password"
                    className="font-mono text-[11px] text-civic-blue hover:underline uppercase"
                  >
                    Forgot Key?
                  </Link>
                </div>
                <BrutalistInput
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                />
              </div>

              {error && (
                <div className="p-3 bg-red-50 border-2 border-civic-red flex items-start gap-2 text-xs font-mono text-civic-red">
                  <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <BrutalistButton
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                isLoading={isLoading}
                iconRight={<ArrowRight size={18} />}
              >
                ACCESS VOTING STATION
              </BrutalistButton>
            </form>

            {/* Quick Demo Credentials Bar (Development Only) */}
            {import.meta.env.DEV && (
            <div className="mt-6 pt-5 border-t border-wire-hairline text-left">
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted block mb-2">
                // INSTANT DEMO ROLES (CLICK TO POPULATE):
              </span>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleDemoFill('voter@votekinetic.com')}
                  className="px-2 py-1 font-mono text-[11px] border border-wire-subtle bg-canvas hover:border-ink text-ink font-semibold"
                >
                  [Voter Demo]
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoFill('admin@votekinetic.com')}
                  className="px-2 py-1 font-mono text-[11px] border border-wire-subtle bg-canvas hover:border-ink text-ink font-semibold"
                >
                  [Admin Demo]
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoFill('observer@votekinetic.com')}
                  className="px-2 py-1 font-mono text-[11px] border border-wire-subtle bg-canvas hover:border-ink text-ink font-semibold"
                >
                  [Observer Demo]
                </button>
              </div>
            </div>
            )}
          </CivicCard>

          {/* Registration Redirect */}
          <div className="border-2 border-ink bg-paper p-4 text-center font-mono text-xs flex flex-col sm:flex-row items-center justify-between gap-2 shadow-brutal-sm">
            <span className="text-ink-secondary">Unregistered citizen or observer?</span>
            <Link
              to="/register"
              className="text-civic-blue font-bold uppercase tracking-wider hover:underline"
            >
              Start Voter Registration →
            </Link>
          </div>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
