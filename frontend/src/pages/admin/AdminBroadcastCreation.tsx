import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const AdminBroadcastCreation = () => {
  const navigate = useNavigate();
  const [recipientType, setRecipientType] = useState('All Registered Voters');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) {
      alert('Please enter both a subject line and body.');
      return;
    }
    alert(`Broadcast "${subject}" dispatched.`);
    navigate('/admin/broadcasts');
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'history', onClick: () => navigate('/admin/broadcasts') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/admin/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Create Broadcast Notice</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Dispatch cryptographically signed notifications to eligible voters.
          </p>
        </div>

        <form onSubmit={handleDispatch} className="space-y-4">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-primary">Target Audience</label>
              <select 
                value={recipientType}
                onChange={(e) => setRecipientType(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-outline-variant rounded-lg text-xs font-medium text-primary"
              >
                <option>All Registered Voters</option>
                <option>District 4 Voters Only</option>
                <option>Poll Observers & Auditors</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-primary">Subject Line *</label>
              <input 
                type="text" 
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Official Voting Period Opening Notice"
                className="w-full px-3.5 py-2.5 bg-white border border-outline-variant rounded-lg text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-primary">Message Body *</label>
              <textarea 
                rows={4}
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Compose communication content..."
                className="w-full px-3.5 py-2.5 bg-white border border-outline-variant rounded-lg text-xs resize-none"
              />
            </div>
          </div>

          <div className="flex justify-between items-center pt-2">
            <button 
              type="button" 
              onClick={() => navigate('/admin/dashboard')}
              className="px-5 py-2.5 border border-outline-variant text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-6 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary transition-all shadow-md flex items-center gap-1.5"
            >
              <span className="material-symbols-outlined text-[16px]">send</span>
              <span>Dispatch Broadcast</span>
            </button>
          </div>
        </form>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
