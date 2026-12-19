// Civic Institutional Header Component.

import React, { useEffect, useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { API_URL } from '../config/api';
import { StatusStamp } from './ui/StatusStamp';
import { BrutalistButton } from './ui/BrutalistButton';
import { Bell, User as UserIcon, LogOut } from 'lucide-react';

interface HealthStatus {
  status: 'ok' | 'degraded' | 'offline';
  db: string;
  protocol: string;
  timestamp: string;
}

/**
 * Props for the CivicHeader component.
 */
interface CivicHeaderProps {
  /** Optional active election title displayed in the telemetry bar */
  currentElectionTitle?: string;
}

const HEALTH_URL = `${API_URL.replace(/\/api$/, '')}/health`;

/**
 * Top navigation header providing brand identity, live health telemetry,
 * role-specific navigation menus, and session management.
 */
export const CivicHeader: React.FC<CivicHeaderProps> = ({ currentElectionTitle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, role, logout } = useAuth();
  const [health, setHealth] = useState<HealthStatus | null>(null);

  useEffect(() => {
    let active = true;

    const fetchHealth = async () => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const res = await fetch(HEALTH_URL, { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (active) {
          setHealth({
            status: data.status === 'ok' ? 'ok' : 'degraded',
            db: data.db || 'UNKNOWN',
            protocol: data.protocol || 'RSA-2048/AES-256-GCM',
            timestamp: data.timestamp || new Date().toISOString(),
          });
        }
      } catch {
        if (active) {
          setHealth({
            status: 'offline',
            db: 'DISCONNECTED',
            protocol: 'RSA-2048/AES-256-GCM',
            timestamp: new Date().toISOString(),
          });
        }
      } finally {
        clearTimeout(timeout);
      }
    };

    fetchHealth();
    const interval = setInterval(fetchHealth, 60_000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (e) {
      console.error(e);
    }
  };

  const isCurrent = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const isOnline = health?.status === 'ok';
  const isDegraded = health?.status === 'degraded';
  const statusLabel = !health
    ? 'CHECKING...'
    : isOnline
    ? 'ONLINE'
    : isDegraded
    ? 'DEGRADED'
    : 'OFFLINE';
  const statusDot = !health
    ? 'bg-amber-500 animate-pulse'
    : isOnline
    ? 'bg-civic-green animate-pulse'
    : isDegraded
    ? 'bg-amber-500'
    : 'bg-civic-red';

  const isAdmin = role === 'ADMIN' || role === 'ORG_ADMIN' || role === 'ELECTION_ADMIN' || role === 'SUPER_ADMIN';
  const isObserver = role === 'OBSERVER' || role === 'AUDITOR';
  const isVoter = role === 'VOTER';

  return (
    <header className="w-full bg-paper border-b-2 border-ink sticky top-0 z-50">
      {/* Top Telemetry Micro-Bar */}
      <div className="hidden lg:flex items-center justify-between px-6 py-1 bg-canvas border-b border-wire-subtle text-[11px] font-mono text-ink-secondary">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-ink font-semibold">
            <span className={`w-1.5 h-1.5 ${statusDot}`} />
            VOTEKINETIC API: {statusLabel}
          </span>
          <span className="text-wire-subtle">|</span>
          <span>DB: {health?.db || 'CHECKING'}</span>
          <span className="text-wire-subtle">|</span>
          <span>PROTOCOL: {health?.protocol || 'RSA-2048/AES-256-GCM'}</span>
        </div>
        <div className="flex items-center gap-4">
          {currentElectionTitle ? (
            <span className="text-ink font-medium truncate max-w-md">
              ACTIVE SESSION: <strong className="text-civic-blue">{currentElectionTitle}</strong>
            </span>
          ) : (
            <span>
              HEARTBEAT:{' '}
              {health?.timestamp
                ? new Date(health.timestamp).toLocaleTimeString('en-GB', { hour12: false, timeZone: 'UTC' }) + ' UTC'
                : 'PENDING'}
            </span>
          )}
        </div>
      </div>

      {/* Primary Masthead */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 md:h-18 flex items-center justify-between">
        {/* Brand / Logo */}
        <div
          onClick={() => navigate(user ? '/dashboard' : '/')}
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          <div className="w-9 h-9 md:w-10 md:h-10 bg-ink text-paper border-2 border-ink flex items-center justify-center font-display font-bold text-base md:text-lg group-hover:bg-civic-blue group-hover:border-civic-blue transition-colors">
            VK
          </div>
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-lg md:text-xl tracking-tight text-ink uppercase leading-none">
              VOTEKINETIC
            </span>
            <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-widest text-ink-muted leading-tight mt-0.5">
              CIVIC BALLOT LEDGER
            </span>
          </div>
        </div>

        {/* Navigation / Role Context */}
        {user ? (
          <div className="flex items-center gap-3 md:gap-6">
            <nav className="hidden md:flex items-center gap-1">
              <Link
                to="/dashboard"
                className={`px-3 py-1.5 font-display font-bold text-xs uppercase tracking-wider transition-colors border-2 ${
                  isCurrent('/dashboard') || (isCurrent('/voter') && !isCurrent('/voter/elections'))
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-transparent text-ink border-transparent hover:border-wire-subtle'
                }`}
              >
                Dashboard
              </Link>
              {isVoter && (
                <Link
                  to="/voter/elections"
                  className={`px-3 py-1.5 font-display font-bold text-xs uppercase tracking-wider transition-colors border-2 ${
                    isCurrent('/voter/elections') || isCurrent('/voter/ballot')
                      ? 'bg-ink text-paper border-ink'
                      : 'bg-transparent text-ink border-transparent hover:border-wire-subtle'
                  }`}
                >
                  Ballots
                </Link>
              )}
              {role === 'SUPER_ADMIN' && (
                <Link
                  to="/superadmin"
                  className={`px-3 py-1.5 font-display font-bold text-xs uppercase tracking-wider transition-colors border-2 ${
                    isCurrent('/superadmin') || isCurrent('/super-admin')
                      ? 'bg-ink text-paper border-ink'
                      : 'bg-transparent text-ink border-transparent hover:border-wire-subtle'
                  }`}
                >
                  Super Admin
                </Link>
              )}
              {isAdmin && (
                <Link
                  to="/admin"
                  className={`px-3 py-1.5 font-display font-bold text-xs uppercase tracking-wider transition-colors border-2 ${
                    isCurrent('/admin')
                      ? 'bg-ink text-paper border-ink'
                      : 'bg-transparent text-ink border-transparent hover:border-wire-subtle'
                  }`}
                >
                  Admin Console
                </Link>
              )}
              {(isObserver || isAdmin) && (
                <Link
                  to="/observer"
                  className={`px-3 py-1.5 font-display font-bold text-xs uppercase tracking-wider transition-colors border-2 ${
                    isCurrent('/observer')
                      ? 'bg-ink text-paper border-ink'
                      : 'bg-transparent text-ink border-transparent hover:border-wire-subtle'
                  }`}
                >
                  Audit Tally
                </Link>
              )}
            </nav>

            <div className="flex items-center gap-2 md:gap-3 pl-2 md:border-l-2 md:border-wire-hairline">
              <StatusStamp status="verified" label={role || 'VOTER'} size="sm" />

              {isVoter && (
                <>
                  <button
                    onClick={() => navigate('/voter/notifications')}
                    className="w-8 h-8 md:w-9 md:h-9 border-2 border-ink flex items-center justify-center text-ink hover:bg-canvas transition-colors"
                    title="Notifications"
                  >
                    <Bell size={16} />
                  </button>

                  <button
                    onClick={() => navigate('/voter/profile')}
                    className="w-8 h-8 md:w-9 md:h-9 border-2 border-ink flex items-center justify-center text-ink hover:bg-canvas transition-colors"
                    title="Voter Profile & Credentials"
                  >
                    <UserIcon size={16} />
                  </button>
                </>
              )}

              <button
                onClick={handleLogout}
                className="w-8 h-8 md:w-9 md:h-9 border-2 border-ink flex items-center justify-center text-ink hover:bg-red-50 hover:text-civic-red hover:border-civic-red transition-colors"
                title="End Secure Session"
              >
                <LogOut size={16} />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 md:gap-3">
            <Link to="/login">
              <BrutalistButton variant="secondary" size="sm">
                Access Terminal
              </BrutalistButton>
            </Link>
            <Link to="/register" className="hidden sm:inline-block">
              <BrutalistButton variant="primary" size="sm">
                Register Voter
              </BrutalistButton>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};
