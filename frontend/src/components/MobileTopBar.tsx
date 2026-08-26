import React from 'react';
import { useNavigate } from 'react-router-dom';

interface MobileTopBarProps {
  /** Optional title override, defaults to "VOTEKINETIC" */
  title?: string;
  /** Right-side action icons. Each should be a Material Symbol name + optional onClick + optional badge */
  actions?: Array<{
    icon: string;
    onClick?: () => void;
    badge?: boolean;
  }>;
  /** Whether to show the VK shield icon */
  showLogo?: boolean;
}

export const MobileTopBar: React.FC<MobileTopBarProps> = ({
  title = 'VOTEKINETIC',
  actions,
  showLogo = true,
}) => {
  const navigate = useNavigate();

  const defaultActions: Array<{ icon: string; onClick?: () => void; badge?: boolean }> = [
    { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
  ];

  const resolvedActions = actions || defaultActions;

  return (
    <header className="bg-surface border-b border-outline-variant sticky top-0 z-50 md:hidden">
      <div className="flex justify-between items-center px-4 py-3 w-full">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
          {showLogo && (
            <span className="material-symbols-outlined text-primary text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              verified_user
            </span>
          )}
          <span className="text-[18px] font-bold tracking-tight text-primary font-['Public_Sans']">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {resolvedActions.map((action, i) => (
            <button
              key={i}
              onClick={action.onClick}
              className="relative text-on-surface-variant hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[24px]">{action.icon}</span>
              {action.badge && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-error rounded-full border-2 border-surface"></span>
              )}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
