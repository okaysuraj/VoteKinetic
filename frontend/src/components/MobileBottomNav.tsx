import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

type NavRole = 'voter' | 'admin' | 'super-admin' | 'observer';

interface NavItem {
  icon: string;
  filledIcon?: string;
  label: string;
  path: string;
  matchPaths?: string[];
}

const NAV_CONFIGS: Record<NavRole, NavItem[]> = {
  voter: [
    { icon: 'dashboard', label: 'Dashboard', path: '/dashboard', matchPaths: ['/dashboard', '/voter/dashboard'] },
    { icon: 'how_to_vote', label: 'Elections', path: '/voter/elections', matchPaths: ['/voter/elections', '/voter/my-elections', '/elections', '/ballot', '/vote'] },
    { icon: 'lock_person', label: 'Security', path: '/voter/security', matchPaths: ['/voter/security', '/voter/logs', '/voter/sessions'] },
    { icon: 'person', label: 'Profile', path: '/voter/profile', matchPaths: ['/voter/profile'] },
  ],
  admin: [
    { icon: 'home', label: 'Home', path: '/admin/dashboard', matchPaths: ['/admin/dashboard', '/admin'] },
    { icon: 'ballot', label: 'Elections', path: '/admin/elections', matchPaths: ['/admin/elections', '/admin/create-election', '/admin/edit-election'] },
    { icon: 'group', label: 'Users', path: '/admin/voters', matchPaths: ['/admin/voters', '/admin/voter-registry', '/admin/organizations'] },
    { icon: 'settings', label: 'Settings', path: '/admin/settings', matchPaths: ['/admin/settings', '/admin/org-settings'] },
  ],
  'super-admin': [
    { icon: 'dashboard', label: 'Dashboard', path: '/super-admin/dashboard', matchPaths: ['/super-admin/dashboard', '/super-admin'] },
    { icon: 'ballot', label: 'Ballots', path: '/super-admin/organizations', matchPaths: ['/super-admin/organizations', '/super-admin/create-org'] },
    { icon: 'security', label: 'Security', path: '/super-admin/security', matchPaths: ['/super-admin/security', '/super-admin/audit-logs', '/super-admin/abuse'] },
    { icon: 'settings', label: 'Settings', path: '/super-admin/settings', matchPaths: ['/super-admin/settings', '/super-admin/feature-flags', '/super-admin/platform-settings'] },
  ],
  observer: [
    { icon: 'dashboard', label: 'Dashboard', path: '/observer', matchPaths: ['/observer'] },
    { icon: 'ballot', label: 'Elections', path: '/observer/elections', matchPaths: ['/observer/elections'] },
    { icon: 'assessment', label: 'Results', path: '/observer/results', matchPaths: ['/observer/results'] },
    { icon: 'verified_user', label: 'Audit', path: '/observer/audit', matchPaths: ['/observer/audit'] },
    { icon: 'inbox', label: 'Inbox', path: '/voter/notifications', matchPaths: ['/voter/notifications'] },
  ],
};

interface MobileBottomNavProps {
  role: NavRole;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ role }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const items = NAV_CONFIGS[role];

  const isActive = (item: NavItem) => {
    const paths = item.matchPaths || [item.path];
    return paths.some(p => location.pathname === p || location.pathname.startsWith(p + '/'));
  };

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 bg-surface border-t border-outline-variant md:hidden">
      <div className="flex justify-around items-center h-16 w-full px-4 safe-area-bottom">
        {items.map((item) => {
          const active = isActive(item);
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center transition-transform active:scale-90 ${
                active
                  ? 'bg-secondary-container text-on-secondary-container rounded-full px-4 py-1'
                  : 'text-on-surface-variant hover:text-primary px-4 py-1'
              }`}
            >
              <span
                className="material-symbols-outlined text-[22px]"
                style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="text-[11px] font-medium mt-0.5">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
