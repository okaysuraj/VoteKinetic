import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const OrganizationListSuperAdmin = () => {
  const navigate = useNavigate();

  const organizations = [
    {
      id: 'ORG-9921-X',
      name: 'Federal Department of Justice',
      tier: 'ENTERPRISE',
      memberCount: '420,500 Members',
      status: 'Active'
    },
    {
      id: 'ORG-3342-L',
      name: 'Global Tech Union',
      tier: 'ENTERPRISE',
      memberCount: '156,000 Members',
      status: 'Active'
    },
    {
      id: 'ORG-1182-B',
      name: 'State Teachers Association',
      tier: 'STANDARD',
      memberCount: '88,200 Members',
      status: 'Active'
    }
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'add_business', onClick: () => navigate('/super-admin/orgs/new') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/super-admin')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/super-admin')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Tenant Organizations</h1>
            <p className="text-xs text-on-surface-variant">Institutional workspaces & sovereign tenant directory</p>
          </div>
          <button 
            onClick={() => navigate('/super-admin/orgs/new')}
            className="w-full sm:w-auto px-4 py-2 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary flex items-center justify-center gap-1.5 shadow-sm"
          >
            <span className="material-symbols-outlined text-[16px]">add_business</span>
            <span>New Organization</span>
          </button>
        </div>

        {/* Org Cards */}
        <div className="space-y-3">
          {organizations.map((org) => (
            <div 
              key={org.id}
              onClick={() => navigate(`/super-admin/orgs/${org.id}`)}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 flex items-center justify-between shadow-sm hover:border-primary transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary text-white font-bold text-xs flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">corporate_fare</span>
                </div>
                <div>
                  <h3 className="font-bold text-xs md:text-sm text-primary">{org.name}</h3>
                  <p className="text-[11px] text-on-surface-variant">{org.memberCount} • {org.tier}</p>
                </div>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#dcfce7] text-[#166534] text-[10px] font-bold uppercase">
                {org.status}
              </span>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="super-admin" />
    </div>
  );
};
