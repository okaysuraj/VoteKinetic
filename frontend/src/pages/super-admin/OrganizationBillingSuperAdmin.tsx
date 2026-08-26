import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const OrganizationBillingSuperAdmin = () => {
  const navigate = useNavigate();

  const invoices = [
    { id: 'VK-2024-8821', period: 'Dec 2024', amount: '$4,250.00', status: 'PAID' },
    { id: 'VK-2024-7410', period: 'Nov 2024', amount: '$4,250.00', status: 'PAID' },
    { id: 'VK-2024-6992', period: 'Oct 2024', amount: '$4,312.50', status: 'PAID' }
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
          <button onClick={() => navigate(-1)} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Organization Billing</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Institutional tier subscription and ledger settlement history.
          </p>
        </div>

        {/* Current Plan Bento */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-secondary">ACTIVE TIER</span>
              <h2 className="text-xl font-bold text-primary">Enterprise Governance</h2>
              <p className="text-xs text-on-surface-variant">Unlimited elections, dedicated HSM node clusters</p>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#dcfce7] text-[#166534] text-[10px] font-bold uppercase">
              ACTIVE
            </span>
          </div>

          <div className="border-t border-outline-variant/40 pt-3 flex justify-between items-center text-xs">
            <span className="text-on-surface-variant">Renewal Date</span>
            <span className="font-bold text-primary">January 01, 2025</span>
          </div>
        </div>

        {/* Invoice List */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-xs md:text-sm text-primary">Settlement Invoices</h3>
          <div className="space-y-2.5">
            {invoices.map((inv) => (
              <div key={inv.id} className="flex justify-between items-center text-xs border-b border-outline-variant/30 pb-2">
                <div>
                  <h4 className="font-bold text-primary">{inv.period}</h4>
                  <code className="text-[10px] text-on-surface-variant font-mono">{inv.id}</code>
                </div>
                <div className="text-right">
                  <span className="font-mono font-bold text-primary block">{inv.amount}</span>
                  <span className="text-[10px] text-[#166534] font-bold">{inv.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="super-admin" />
    </div>
  );
};
