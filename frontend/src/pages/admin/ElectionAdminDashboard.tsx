import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/client';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ElectionAdminDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [elections, setElections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      electionApi.listAll(user)
        .then(res => setElections(res.elections || []))
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [user]);

  const defaultElections = [
    { id: 'REF-24-001', name: 'National Referendum 2024', status: 'LIVE', statusColor: 'bg-[#dbeafe] text-[#1e40af]', participation: 68, barColor: 'bg-[#2563eb]', actions: ['view', 'settings'] },
    { id: 'MUN-24-05A', name: 'Municipal Mayoral Race - District 5', status: 'TALLYING', statusColor: 'bg-[#001b44] text-white', participation: 100, barColor: 'bg-[#001b44]', actions: ['chart'] },
    { id: 'EDU-24-112', name: 'Statewide Board of Education', status: 'SCHEDULED', statusColor: 'bg-[#f1f5f9] text-[#475569] border border-outline-variant', participation: null, actions: ['calendar'] },
    { id: 'UTL-25-001', name: 'Local Utility Board Proposition', status: 'DRAFT', statusColor: 'bg-[#f1f5f9] text-[#475569]', participation: null, actions: ['edit', 'delete'] }
  ];

  const displayElections = elections.length > 0 ? elections.map(e => ({
    id: e.id,
    name: e.title,
    status: e.status?.toUpperCase() || 'DRAFT',
    statusColor: e.status === 'ACTIVE' || e.status === 'LIVE' ? 'bg-[#dbeafe] text-[#1e40af]' : 'bg-[#f1f5f9] text-[#475569]',
    participation: e.stats?.turnoutPercentage || 68,
    barColor: 'bg-[#2563eb]',
    actions: ['view', 'settings']
  })) : defaultElections;

  return (
    <div className="bg-[#f9f9fc] text-on-surface min-h-screen flex flex-col md:flex-row font-sans w-full">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'account_balance', onClick: () => navigate('/admin/dashboard') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Sidebar - Hidden on mobile */}
      <aside className="hidden md:flex w-64 bg-[#f0f4f9] border-r border-outline-variant min-h-screen flex-col justify-between p-6 shrink-0">
        <div className="flex flex-col gap-6">
          {/* User Profile Box */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-cover bg-center overflow-hidden border border-outline-variant" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200')" }}></div>
            <div>
              <h3 className="text-sm font-bold text-primary">Admin Console</h3>
              <p className="text-[11px] text-on-surface-variant">Level 4 Access</p>
            </div>
          </div>

          {/* New Election Button */}
          <button 
            onClick={() => navigate('/admin/create-election/step-1')}
            className="w-full py-3 bg-[#001b44] hover:bg-[#002d72] text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            <span>New Election</span>
          </button>

          {/* Nav Links */}
          <nav className="flex flex-col gap-1 text-xs font-semibold text-on-surface-variant">
            <Link to="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-[#3b82f6] text-white font-bold shadow-sm">
              <span className="material-symbols-outlined text-[18px]">grid_view</span>
              <span>Dashboard</span>
            </Link>
            <Link to="/admin/voters" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/60 transition-colors">
              <span className="material-symbols-outlined text-[18px]">groups</span>
              <span>Voter Registry</span>
            </Link>
            <Link to="/admin/candidates" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/60 transition-colors">
              <span className="material-symbols-outlined text-[18px]">how_to_vote</span>
              <span>Ballot Config</span>
            </Link>
            <Link to="/voter/security" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/60 transition-colors">
              <span className="material-symbols-outlined text-[18px]">key</span>
              <span>Cryptographic Keys</span>
            </Link>
            <Link to="/observer" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/60 transition-colors">
              <span className="material-symbols-outlined text-[18px]">verified_user</span>
              <span>Audit Logs</span>
            </Link>
          </nav>
        </div>

        {/* Bottom Nav Links */}
        <div className="border-t border-outline-variant pt-4 flex flex-col gap-1 text-xs font-semibold text-on-surface-variant">
          <Link to="/voter/security" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/60 transition-colors">
            <span className="material-symbols-outlined text-[18px]">shield</span>
            <span>Security Settings</span>
          </Link>
          <Link to="/observer" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/60 transition-colors">
            <span className="material-symbols-outlined text-[18px]">bar_chart</span>
            <span>System Health</span>
          </Link>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-h-screen overflow-x-hidden">
        {/* TopNavBar - Desktop only */}
        <header className="bg-white border-b border-outline-variant w-full px-8 py-4 hidden md:flex justify-between items-center">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer">account_balance</span>
            <span className="material-symbols-outlined text-on-surface-variant cursor-pointer">shield</span>
            <button 
              onClick={() => logout ? logout() : navigate('/login')}
              className="px-4 py-2 border border-outline-variant rounded-lg text-xs font-bold text-primary hover:bg-[#f9f9fc]"
            >
              Secure Logout
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-4 md:p-10 flex flex-col gap-6 md:gap-8 max-w-[1280px] w-full mx-auto flex-grow mobile-page">
          {/* Header & Action Buttons */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-primary">Institutional Health Overview</h1>
              <p className="text-xs md:text-sm text-on-surface-variant mt-1">Command Center Dashboard</p>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => alert('Generating cryptographic audit report...')}
                className="px-5 py-3 border border-outline-variant bg-white text-primary font-bold text-xs rounded-lg hover:bg-[#f9f9fc] flex items-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">receipt_long</span>
                <span>Generate Audit Report</span>
              </button>

              <button 
                onClick={() => navigate('/admin/create-election/step-1')}
                className="px-5 py-3 bg-[#001b44] hover:bg-[#002d72] text-white font-bold text-xs rounded-lg flex items-center gap-2 shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px]">add_circle</span>
                <span>Create New Election</span>
              </button>
            </div>
          </div>

          {/* 3 Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">TOTAL ACTIVE ELECTIONS</span>
                <span className="material-symbols-outlined text-secondary text-[22px]">how_to_vote</span>
              </div>
              <p className="text-4xl font-extrabold text-primary mt-4">12</p>
            </div>

            <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">PENDING APPROVALS</span>
                <span className="material-symbols-outlined text-secondary text-[22px]">pending_actions</span>
              </div>
              <p className="text-4xl font-extrabold text-primary mt-4">04</p>
            </div>

            <div className="bg-white border border-outline-variant rounded-2xl p-6 shadow-sm flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">SYSTEM HEALTH</span>
                <span className="material-symbols-outlined text-secondary text-[22px]">verified_user</span>
              </div>
              <p className="text-4xl font-extrabold text-primary mt-4">99.9%</p>
            </div>
          </div>

          {/* Current Elections Table Card */}
          <div className="bg-white border border-outline-variant rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-outline-variant flex justify-between items-center">
              <h3 className="text-base font-bold text-primary">Current Elections</h3>
              <button className="flex items-center gap-1.5 text-xs text-on-surface-variant hover:text-primary font-semibold">
                <span className="material-symbols-outlined text-[18px]">tune</span>
                <span>Filter</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-outline-variant text-[10px] text-on-surface-variant uppercase font-bold bg-[#f9f9fc]">
                    <th className="p-4 pl-6">ELECTION NAME</th>
                    <th className="p-4">STATUS</th>
                    <th className="p-4">PARTICIPATION %</th>
                    <th className="p-4 pr-6 text-right">QUICK ACTIONS</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant">
                  {displayElections.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#f9f9fc] transition-colors">
                      <td className="p-4 pl-6">
                        <p className="font-bold text-primary text-sm">{row.name}</p>
                        <p className="text-[10px] text-on-surface-variant font-mono">ID: {row.id}</p>
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded text-[10px] font-bold uppercase ${row.statusColor}`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="p-4">
                        {row.participation !== null ? (
                          <div className="flex items-center gap-3">
                            <div className="w-32 bg-[#e2e8f0] h-2 rounded-full overflow-hidden">
                              <div className={`${row.barColor || 'bg-primary'} h-full rounded-full`} style={{ width: `${row.participation}%` }}></div>
                            </div>
                            <span className="font-bold text-primary">{row.participation}%</span>
                          </div>
                        ) : (
                          <span className="text-on-surface-variant font-mono">--</span>
                        )}
                      </td>
                      <td className="p-4 pr-6 text-right">
                        <div className="flex items-center justify-end gap-3 text-on-surface-variant">
                          <button 
                            onClick={() => navigate(`/admin/elections/${row.id}/status`)}
                            title="Status History" 
                            className="hover:text-primary"
                          >
                            <span className="material-symbols-outlined text-[18px]">history</span>
                          </button>
                          <button 
                            onClick={() => navigate(`/admin/edit-election/${row.id}`)}
                            title="Edit Election" 
                            className="hover:text-primary"
                          >
                            <span className="material-symbols-outlined text-[18px]">edit</span>
                          </button>
                          <button 
                            onClick={() => navigate(`/admin/duplicate-election/${row.id}`)}
                            title="Duplicate Election" 
                            className="hover:text-primary"
                          >
                            <span className="material-symbols-outlined text-[18px]">content_copy</span>
                          </button>
                          <button 
                            onClick={() => navigate(`/admin/archive-delete-election/${row.id}`)}
                            title="Archive / Delete" 
                            className="hover:text-[#ba1a1a]"
                          >
                            <span className="material-symbols-outlined text-[18px]">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Footer */}
            <div className="p-4 border-t border-outline-variant flex justify-between items-center text-xs text-on-surface-variant">
              <span>Showing 1 to {displayElections.length} of 12 entries</span>
              <div className="flex items-center gap-2">
                <button className="p-1 rounded hover:bg-[#f0f0f3]"><span className="material-symbols-outlined text-[18px]">chevron_left</span></button>
                <button className="p-1 rounded hover:bg-[#f0f0f3]"><span className="material-symbols-outlined text-[18px]">chevron_right</span></button>
              </div>
            </div>
          </div>
        </main>

        {/* Institutional Footer - hidden on mobile */}
        <footer className="w-full bg-[#f0f4f9] border-t border-outline-variant mt-auto hidden md:block">
          <div className="px-8 py-6 flex flex-col md:flex-row justify-between items-center text-xs text-on-surface-variant gap-4">
            <div>
              <span>© 2024 VOTEKINETIC. State-Grade Encryption Enabled.</span>
            </div>
            <div className="flex flex-wrap gap-6">
              <a className="hover:text-primary transition-colors" href="#">Security Disclosure</a>
              <a className="hover:text-primary transition-colors" href="#">Compliance Standards</a>
              <a className="hover:text-primary transition-colors" href="#">Privacy Policy</a>
              <a className="hover:text-primary transition-colors" href="#">Accessibility</a>
            </div>
          </div>
        </footer>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
