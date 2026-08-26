import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const CreateOrganizationSuperAdmin = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [sector, setSector] = useState('Governmental Agency');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Organization "${name}" provisioned.`);
    navigate('/super-admin/orgs');
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'close', onClick: () => navigate('/super-admin/orgs') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/super-admin')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/super-admin/orgs')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Provision Tenant Organization</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Create an isolated sovereign workspace with root governance keys.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-primary">Organization Legal Name *</label>
              <input 
                type="text" 
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Federal Department of Justice"
                className="w-full px-3.5 py-2.5 bg-white border border-outline-variant rounded-lg text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-primary">Institutional Sector</label>
              <select 
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-outline-variant rounded-lg text-xs font-medium"
              >
                <option>Governmental Agency</option>
                <option>University / Higher Ed</option>
                <option>Trade Union & Labor</option>
                <option>Corporate Board</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-primary">Primary Administrator Email *</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. admin@justice.gov"
                className="w-full px-3.5 py-2.5 bg-white border border-outline-variant rounded-lg text-xs"
              />
            </div>
          </div>

          <div className="flex justify-between items-center pt-2">
            <button 
              type="button" 
              onClick={() => navigate('/super-admin/orgs')}
              className="px-5 py-2.5 border border-outline-variant text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-6 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary transition-all shadow-md"
            >
              Provision Workspace
            </button>
          </div>
        </form>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="super-admin" />
    </div>
  );
};
