// Responsive Mobile Bottom Tab Navigation Component.

import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Vote, ShieldCheck, User, Home, Settings, Users, BarChart3, Eye } from 'lucide-react';

/** Supported navigation role categories */
type NavRole = 'voter' | 'admin' | 'super-admin' | 'observer';

/** Tab item configuration descriptor */
interface NavItem {
  icon: React.ReactNode;
  label: string;
  path: string;
  matchPaths?: string[];
}

/** Role-specific bottom tab destinations */
const NAV_CONFIGS: Record<NavRole, NavItem[]> = {
  voter: [
    { icon: <LayoutDashboard size={18} />, label: 'Dashboard', path: '/dashboard', matchPaths: ['/dashboard', '/voter/dashboard'] },
    { icon: <Vote size={18} />, label: 'Ballots', path: '/voter/elections', matchPaths: ['/voter/elections', '/voter/my-elections', '/elections', '/ballot', '/vote'] },
    { icon: <ShieldCheck size={18} />, label: 'Security', path: '/voter/security', matchPaths: ['/voter/security', '/voter/logs', '/voter/sessions', '/voter/integrity'] },
    { icon: <User size={18} />, label: 'Profile', path: '/voter/profile', matchPaths: ['/voter/profile'] },
  ],
  admin: [
    { icon: <Home size={18} />, label: 'Console', path: '/admin/dashboard', matchPaths: ['/admin/dashboard', '/admin'] },
    { icon: <Vote size={18} />, label: 'Elections', path: '/admin/elections/new', matchPaths: ['/admin/elections', '/admin/create-election', '/admin/edit-election'] },
    { icon: <Users size={18} />, label: 'Voters', path: '/admin/voters', matchPaths: ['/admin/voters', '/admin/voter-registry'] },
    { icon: <Settings size={18} />, label: 'Settings', path: '/admin/settings', matchPaths: ['/admin/settings', '/admin/org-settings'] },
  ],
  'super-admin': [
    { icon: <LayoutDashboard size={18} />, label: 'Platform', path: '/super-admin', matchPaths: ['/super-admin', '/superadmin'] },
    { icon: <Vote size={18} />, label: 'Orgs', path: '/super-admin/organizations', matchPaths: ['/super-admin/organizations', '/super-admin/orgs'] },
    { icon: <ShieldCheck size={18} />, label: 'Integrity', path: '/super-admin/abuse', matchPaths: ['/super-admin/abuse', '/super-admin/logs', '/super-admin/integrity'] },
    { icon: <Settings size={18} />, label: 'System', path: '/super-admin/settings', matchPaths: ['/super-admin/settings', '/super-admin/health'] },
  ],
  observer: [
    { icon: <LayoutDashboard size={18} />, label: 'Audits', path: '/observer', matchPaths: ['/observer'] },
    { icon: <Vote size={18} />, label: 'Elections', path: '/observer/elections', matchPaths: ['/observer/elections'] },
    { icon: <BarChart3 size={18} />, label: 'Tally', path: '/observer/tally', matchPaths: ['/observer/tally'] },
    { icon: <Eye size={18} />, label: 'Ledger', path: '/observer/audit', matchPaths: ['/observer/audit'] },
  ],
};

/** Props for MobileBottomNav */
interface MobileBottomNavProps {
  /** Active role to render matching navigation tab bar */
  role: NavRole;
}

/**
 * Fixed bottom bar providing single-tap navigation on mobile viewport sizes.
 */
export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ role }) => {

  const navigate = useNavigate();
  const location = useLocation();

  const items = NAV_CONFIGS[role] || NAV_CONFIGS.voter;

  const isActive = (item: NavItem) => {
    const paths = item.matchPaths || [item.path];
    return paths.some(p => location.pathname === p || location.pathname.startsWith(p + '/'));
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-paper border-t-2 border-ink md:hidden shadow-lg safe-area-bottom">
      <div className="flex justify-around items-center h-15 w-full px-2">
        {items.map((item) => {
          const active = isActive(item);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center py-1 px-3 border transition-all ${
                active
                  ? 'bg-ink text-paper border-ink'
                  : 'bg-transparent text-ink border-transparent active:bg-canvas'
              }`}
            >
              <div className="shrink-0">{item.icon}</div>
              <span className="font-mono text-[10px] uppercase font-bold tracking-wider mt-0.5">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
