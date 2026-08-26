import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const VoterActivityLogs = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const logs = [
    {
      id: '1',
      timestamp: '2024-11-05 14:32:01',
      eventType: 'Vote Cast',
      eventIcon: 'how_to_vote',
      status: 'Verified',
      nodeId: 'ND-US-East-1a',
      hash: '0x7a3...f9b2',
      isError: false
    },
    {
      id: '2',
      timestamp: '2024-11-05 14:31:45',
      eventType: 'User Auth',
      eventIcon: 'login',
      status: 'Verified',
      nodeId: 'ND-US-West-2b',
      hash: '0x3b1...c4a9',
      isError: false
    },
    {
      id: '3',
      timestamp: '2024-11-05 14:31:12',
      eventType: 'Auth Failure',
      eventIcon: 'gpp_bad',
      status: 'Rejected',
      nodeId: 'ND-EU-Central-1',
      hash: '0x9f2...e1d4',
      isError: true
    },
    {
      id: '4',
      timestamp: '2024-11-05 14:30:55',
      eventType: 'Vote Cast',
      eventIcon: 'how_to_vote',
      status: 'Verified',
      nodeId: 'ND-US-East-1b',
      hash: '0x1a8...b7c3',
      isError: false
    },
    {
      id: '5',
      timestamp: '2024-11-05 14:30:10',
      eventType: 'Ballot Req',
      eventIcon: 'description',
      status: 'Verified',
      nodeId: 'ND-US-West-1a',
      hash: '0x5c4...a2f8',
      isError: false
    }
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'notifications', onClick: () => navigate('/voter/notifications') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopAppBar */}
      <header className="fixed top-0 w-full z-50 bg-surface border-b border-outline-variant items-center justify-between px-margin-desktop h-16 w-full max-w-container-max mx-auto hidden md:flex">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/dashboard')}>
          <span className="material-symbols-outlined text-primary text-2xl">shield</span>
          <h1 className="font-bold text-headline-md text-primary">Voter Management</h1>
        </div>
        <div className="flex items-center gap-6">
          <nav className="flex items-center space-x-6 text-sm font-semibold">
            <Link to="/voter/elections" className="text-on-surface-variant hover:text-primary transition-colors">Elections</Link>
            <Link to="/voter/trace" className="text-on-surface-variant hover:text-primary transition-colors">Trace</Link>
            <Link to="/voter/logs" className="text-primary border-b-2 border-primary pb-0.5">Logs</Link>
            <Link to="/voter/security" className="text-on-surface-variant hover:text-primary transition-colors">Security</Link>
          </nav>
          <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-primary">account_circle</button>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="pt-6 md:pt-24 pb-24 px-4 md:px-margin-desktop max-w-container-max mx-auto w-full mobile-page">
        <section className="mb-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-on-surface">Voter Activity Logs</h1>
              <p className="text-xs md:text-sm text-on-surface-variant">Immutable cryptographic audit trail of electoral events.</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => alert('Exporting log stream...')}
                className="h-10 px-4 flex items-center gap-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-secondary transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">download</span>
                <span>Export Audit CSV</span>
              </button>
            </div>
          </div>
        </section>

        {/* Logs List / Cards */}
        <div className="space-y-3">
          {logs.map((log) => (
            <div 
              key={log.id}
              className="bg-surface-container-lowest border border-outline-variant p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm hover:border-primary transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                  log.isError ? 'bg-error-container text-error' : 'bg-secondary-container/20 text-secondary'
                }`}>
                  <span className="material-symbols-outlined text-[20px]">{log.eventIcon}</span>
                </div>
                <div>
                  <h3 className="font-bold text-xs md:text-sm text-primary">{log.eventType}</h3>
                  <p className="text-[11px] text-on-surface-variant font-mono">{log.timestamp}</p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 text-xs">
                <div className="text-left sm:text-right">
                  <p className="text-[10px] text-on-surface-variant uppercase font-bold">{log.nodeId}</p>
                  <code className="font-mono text-[11px] text-primary">{log.hash}</code>
                </div>
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                  log.isError ? 'bg-[#fee2e2] text-[#991b1b]' : 'bg-[#dcfce7] text-[#166534]'
                }`}>
                  {log.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
