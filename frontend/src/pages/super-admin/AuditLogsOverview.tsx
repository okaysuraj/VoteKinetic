import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/client';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const AuditLogsOverview = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const { data: logsData } = useQuery({
    queryKey: ['audit-logs'],
    queryFn: () => adminApi.getAuditLogs(user!),
    enabled: !!user,
  });

  const logs = logsData?.logs || [
    { id: '1', action: 'ORGANIZATION_PROVISIONED', entityId: 'ORG-9921', createdAt: '2024-11-20 09:42:15', hash: '0x8f2a...390e' },
    { id: '2', action: 'MASTER_KEY_ROTATED', entityId: 'KEY-4412', createdAt: '2024-11-20 09:35:12', hash: '0x1c4d...88b1' },
    { id: '3', action: 'ELECTION_SEALED', entityId: 'VK-2024-001', createdAt: '2024-11-20 09:20:00', hash: '0x992b...fa32' }
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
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
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Global Audit Logs</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Immutable cryptographic audit trail recording all platform events.
          </p>
        </div>

        {/* Log Entries List */}
        <div className="space-y-3">
          {logs.map((log: any) => (
            <div key={log.id} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm space-y-1.5">
              <div className="flex justify-between items-start">
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-secondary-container text-on-secondary-container font-mono">
                  {log.action}
                </span>
                <span className="text-[10px] text-on-surface-variant">{log.createdAt}</span>
              </div>
              <p className="text-xs font-bold text-primary">Target: {log.entityId}</p>
              <code className="text-[10px] text-secondary font-mono block">{log.hash || '0x49f2...88a1'}</code>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="super-admin" />
    </div>
  );
};
