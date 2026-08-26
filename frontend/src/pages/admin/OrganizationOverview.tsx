import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/client';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const OrganizationOverview = () => {
  const navigate = useNavigate();
  const { orgId } = useParams();
  const { user } = useAuth();
  
  const [org, setOrg] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && orgId) {
      organizationApi.getById(user, orgId)
        .then(res => setOrg(res.organization))
        .catch(err => console.error('Failed to load organization', err))
        .finally(() => setLoading(false));
    } else {
      setOrg({
        id: orgId || 'VK-ORG-88293',
        name: 'Federal Democratic Council',
        slug: 'federal-democratic',
        createdAt: '2023-01-15',
        plan: 'Enterprise'
      });
      setLoading(false);
    }
  }, [user, orgId]);

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'settings', onClick: () => navigate(`/admin/organizations/${orgId || '1'}/settings`) },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/admin/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">{org?.name || 'Organization'}</h1>
            <p className="text-xs text-on-surface-variant">Org ID: #{org?.id} • Plan: {org?.plan || 'Enterprise'}</p>
          </div>
          <button 
            onClick={() => navigate(`/admin/organizations/${orgId || '1'}/settings`)}
            className="w-full sm:w-auto px-4 py-2 border border-outline-variant text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container flex items-center justify-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">settings</span>
            <span>Settings</span>
          </button>
        </div>

        {/* Bento Stats */}
        <div className="grid grid-cols-2 gap-3.5">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">ELECTIONS HOSTED</span>
            <p className="text-xl md:text-2xl font-black text-primary mt-1">24</p>
          </div>
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm">
            <span className="text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">REGISTERED CITIZENS</span>
            <p className="text-xl md:text-2xl font-black text-primary mt-1">1.8M</p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-xs md:text-sm text-primary">Management Modules</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button 
              onClick={() => navigate(`/admin/organizations/${orgId || '1'}/members`)}
              className="p-3 border border-outline-variant rounded-lg text-left hover:border-primary transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[20px]">groups</span>
                <span className="text-xs font-bold text-primary">Team Members</span>
              </div>
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant">chevron_right</span>
            </button>

            <button 
              onClick={() => navigate('/admin/voters')}
              className="p-3 border border-outline-variant rounded-lg text-left hover:border-primary transition-all flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-secondary text-[20px]">how_to_reg</span>
                <span className="text-xs font-bold text-primary">Voter Roster</span>
              </div>
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant">chevron_right</span>
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};