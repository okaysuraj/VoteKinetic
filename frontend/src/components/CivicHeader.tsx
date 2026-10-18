// Civic Institutional Header Component.

import React from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { StatusStamp } from './ui/StatusStamp';
import { BrutalistButton } from './ui/BrutalistButton';
import { Bell, User as UserIcon, LogOut } from 'lucide-react';

/**
 * Props for the CivicHeader component.
 */
interface CivicHeaderProps {
  /** Optional active election title displayed in the telemetry bar */
  currentElectionTitle?: string;
}

/**
 * Top navigation header providing brand identity, telemetry status,
 * role-specific navigation menus, and voter session management.
 */
export const CivicHeader: React.FC<CivicHeaderProps> = ({ currentElectionTitle }) => {

  const navigate = useNavigate();
  const location = useLocation();
  const { user, role, logout } = useAuth();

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

  return (
    <header className="w-full bg-paper border-b-2 border-ink sticky top-0 z-50">
      {/* Top Telemetry Micro-Bar */}
      <div className="hidden lg:flex items-center justify-between px-6 py-1 bg-canvas border-b border-wire-subtle text-[11px] font-mono text-ink-secondary">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-ink font-semibold">
            <span className="w-1.5 h-1.5 bg-civic-green animate-pulse" />
            VOTEKINETIC SYSTEM: ONLINE
          </span>
          <span className="text-wire-subtle">|</span>
          <span>PROTOCOL: AES-GCM + ZK-STARK</span>
          <span className="text-wire-subtle">|</span>
          <span>LEDGER BLOCK: #14,892,105</span>
        </div>
        <div className="flex items-center gap-4">
          {currentElectionTitle ? (
            <span className="text-ink font-medium truncate max-w-md">
              ACTIVE SESSION: <strong className="text-civic-blue">{currentElectionTitle}</strong>
            </span>
          ) : (
            <span>SECURE TERMINAL // NODE ID: 0x98A1...E4F2</span>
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
                  isCurrent('/dashboard') || isCurrent('/voter') && !isCurrent('/voter/elections')
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-transparent text-ink border-transparent hover:border-wire-subtle'
                }`}
              >
                Dashboard
              </Link>
              <Link
                to="/voter/elections"
                className={`px-3 py-1.5 font-display font-bold text-xs uppercase tracking-wider transition-colors border-2 ${
                  isCurrent('/voter/elections') || isCurrent('/ballot')
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-transparent text-ink border-transparent hover:border-wire-subtle'
                }`}
              >
                Ballots
              </Link>
              {(role === 'ADMIN' || role === 'ORG_ADMIN' || role === 'SUPER_ADMIN') && (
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
              {role === 'OBSERVER' && (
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
