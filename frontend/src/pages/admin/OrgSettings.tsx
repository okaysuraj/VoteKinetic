import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/client';
import { Loader2 } from 'lucide-react';

export const OrgSettings: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetchOrgAndRedirect = async () => {
      if (!user) return;
      try {
        const res = await organizationApi.list(user);
        if (res.organizations && res.organizations.length > 0) {
          navigate(`/admin/organizations/${res.organizations[0].id}/settings`, { replace: true });
        } else {
          navigate('/admin/dashboard');
        }
      } catch (err) {
        console.error('Failed to load organizations', err);
        navigate('/admin/dashboard');
      }
    };
    fetchOrgAndRedirect();
  }, [user, navigate]);

  return (
    <div className="flex h-screen items-center justify-center bg-canvas font-sans selection:bg-ink selection:text-paper">
      <div className="border-2 border-ink p-8 bg-paper text-ink shadow-brutal flex flex-col items-center gap-3">
        <Loader2 className="animate-spin text-ink" size={28} />
        <span className="font-mono text-xs font-bold uppercase tracking-wider">
          RESOLVING CIVIC WORKSPACE AUTHORITY...
        </span>
      </div>
    </div>
  );
};
