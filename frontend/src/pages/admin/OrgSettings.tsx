import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { organizationApi } from '../../api/client';

export const OrgSettings: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const fetchOrgAndRedirect = async () => {
      if (!user) return;
      try {
        const res = await organizationApi.listAll(user);
        if (res.organizations && res.organizations.length > 0) {
          navigate(`/admin/organizations/${res.organizations[0].id}/settings`, { replace: true });
        } else {
          // If no org found, maybe redirect to a selection or show message
          alert('No organization found for your account.');
          navigate('/admin');
        }
      } catch (err) {
        console.error('Failed to load organizations', err);
        navigate('/admin');
      }
    };
    fetchOrgAndRedirect();
  }, [user, navigate]);

  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <div className="text-on-surface-variant flex flex-col items-center">
        <span className="material-symbols-outlined animate-spin text-4xl mb-4">progress_activity</span>
        <p>Loading organization settings...</p>
      </div>
    </div>
  );
};
