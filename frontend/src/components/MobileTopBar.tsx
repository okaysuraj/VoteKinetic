import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  Bell, 
  User as UserIcon, 
  HelpCircle, 
  X, 
  Building2, 
  CreditCard, 
  BarChart2, 
  Plus 
} from 'lucide-react';

export interface MobileTopBarAction {
  icon?: string;
  iconNode?: React.ReactNode;
  onClick?: () => void;
  badge?: boolean;
}

interface MobileTopBarProps {
  title?: string;
  actions?: MobileTopBarAction[];
  showLogo?: boolean;
}

const renderIcon = (iconName?: string) => {
  switch (iconName) {
    case 'close':
      return <X size={18} />;
    case 'shield':
      return <Shield size={18} />;
    case 'bell':
      return <Bell size={18} />;
    case 'add_business':
    case 'building':
      return <Building2 size={18} />;
    case 'credit_card':
      return <CreditCard size={18} />;
    case 'query_stats':
      return <BarChart2 size={18} />;
    case 'add':
      return <Plus size={18} />;
    case 'account_circle':
    default:
      return <UserIcon size={18} />;
  }
};

export const MobileTopBar: React.FC<MobileTopBarProps> = ({
  title = 'VOTEKINETIC',
  actions,
  showLogo = true,
}) => {
  const navigate = useNavigate();

  const defaultActions: MobileTopBarAction[] = [
    {
      iconNode: <UserIcon size={18} />,
      onClick: () => navigate('/voter/profile'),
    },
  ];

  const resolvedActions = actions || defaultActions;

  return (
    <header className="bg-paper border-b-2 border-ink sticky top-0 z-50 md:hidden">
      <div className="flex justify-between items-center px-4 py-2.5 w-full">
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('/dashboard')}>
          {showLogo && (
            <div className="w-7 h-7 bg-ink text-paper font-display font-bold text-xs flex items-center justify-center border border-ink">
              VK
            </div>
          )}
          <span className="text-base font-display font-bold tracking-tight text-ink uppercase">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {resolvedActions.map((action, i) => (
            <button
              key={i}
              onClick={action.onClick}
              className="relative w-8 h-8 border border-ink bg-canvas flex items-center justify-center text-ink active:translate-x-0.5 active:translate-y-0.5"
            >
              {action.iconNode ? (
                action.iconNode
              ) : (
                renderIcon(action.icon)
              )}
              {action.badge && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-civic-red border border-paper" />
              )}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
