import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { userApi } from '../../api/client';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const VoterProfile: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [logs, setLogs] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      userApi.getActivityLogs(user).then(res => {
        setLogs(res.activity || []);
      }).catch(console.error);
    }
  }, [user]);

  const handleCopyId = () => {
    navigator.clipboard.writeText(user?.uid || 'VK-8842-X');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'notifications', onClick: () => navigate('/voter/notifications') },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopAppBar */}
      <header className="w-full top-0 sticky bg-surface border-b border-outline-variant z-50 hidden md:block">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 flex justify-between items-center h-16">
          <div className="flex items-center gap-6 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <span className="font-headline-md text-headline-md font-bold text-primary">VOTEKINETIC</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/voter/notifications')} className="material-symbols-outlined text-primary cursor-pointer hover:text-secondary transition-colors">notifications</button>
            <button onClick={() => navigate('/voter/security')} className="material-symbols-outlined text-primary cursor-pointer hover:text-secondary transition-colors">security</button>
            <div className="w-8 h-8 rounded-full border border-outline-variant bg-surface-container flex items-center justify-center ml-2">
              <span className="material-symbols-outlined text-on-surface-variant text-sm">person</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[800px] mx-auto px-4 md:px-margin-desktop py-6 md:py-stack-lg flex-grow w-full mobile-page">
        {/* Profile Header Section */}
        <section className="flex flex-col items-center text-center mb-6 md:mb-stack-lg">
          <div className="relative mb-3 group">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-surface-container-high border-2 border-outline-variant flex items-center justify-center overflow-hidden">
              <span className="material-symbols-outlined text-outline text-5xl md:text-7xl" style={{ fontVariationSettings: "'FILL' 1" }}>shield</span>
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full shadow-lg hover:bg-secondary transition-all">
              <span className="material-symbols-outlined text-sm">edit</span>
            </button>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary">{user?.displayName || 'Jane Doe'}</h2>
          <p className="text-xs md:text-sm text-on-surface-variant">Institutional Administrator</p>
        </section>

        {/* Profile Information Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Identity Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col gap-3 shadow-sm">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined text-sm">badge</span>
              <span className="text-[11px] font-bold uppercase tracking-wider">Identity Details</span>
            </div>
            <div>
              <label className="text-xs text-on-surface-variant block mb-0.5">Full Name</label>
              <p className="text-base font-semibold text-on-surface">{user?.displayName || 'Jane Doe'}</p>
            </div>
            <div>
              <label className="text-xs text-on-surface-variant block mb-0.5">Voter Registration ID</label>
              <div className="flex items-center gap-2">
                <code className="font-mono bg-surface-container-highest px-2 py-1 rounded text-primary text-xs font-bold">
                  {user?.uid?.slice(0, 12) || 'VK-8842-X'}
                </code>
                <button 
                  onClick={handleCopyId}
                  className="material-symbols-outlined text-secondary text-base hover:opacity-80 transition-opacity"
                >
                  {copied ? 'done' : 'content_copy'}
                </button>
              </div>
            </div>
          </div>

          {/* Contact Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 flex flex-col gap-3 shadow-sm">
            <div className="flex items-center gap-2 text-primary">
              <span className="material-symbols-outlined text-sm">alternate_email</span>
              <span className="text-[11px] font-bold uppercase tracking-wider">System Communication</span>
            </div>
            <div>
              <label className="text-xs text-on-surface-variant block mb-0.5">Institutional Email</label>
              <p className="text-base font-semibold text-on-surface truncate">{user?.email || 'j.doe@agency.gov'}</p>
            </div>
            <div className="flex items-center gap-2 text-[#166534] bg-[#dcfce7] w-fit px-2.5 py-1 rounded-full border border-[#bbf7d0]">
              <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
              <span className="text-[10px] font-bold uppercase tracking-wide">Verified Agency Personnel</span>
            </div>
          </div>

          {/* Security Status Card (Full-width on desktop) */}
          <div className="md:col-span-2 bg-primary text-white rounded-xl p-4 md:p-5 flex items-center justify-between border border-primary shadow-sm">
            <div className="flex items-center gap-4">
              <div className="bg-white/10 p-2.5 rounded-lg text-white">
                <span className="material-symbols-outlined text-[24px]">security</span>
              </div>
              <div>
                <h4 className="text-sm font-bold">Encrypted Session Active</h4>
                <p className="text-xs text-white/70">Last login: Today, 09:42 AM from 192.168.1.1</p>
              </div>
            </div>
            <span className="material-symbols-outlined hidden md:block text-white/60">chevron_right</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col gap-3">
          <button className="w-full h-12 bg-primary text-white rounded-lg font-bold text-sm hover:bg-secondary transition-all flex items-center justify-center gap-2 shadow-sm active:scale-[0.98]">
            <span className="material-symbols-outlined text-[18px]">edit_square</span>
            <span>Edit Profile</span>
          </button>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <button 
              onClick={() => navigate('/reset-password')}
              className="w-full h-12 bg-white border border-outline-variant text-on-surface rounded-lg font-bold text-sm hover:bg-surface-container-low transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">lock_reset</span>
              <span>Change Password</span>
            </button>
            <button 
              onClick={() => navigate('/voter/notifications')}
              className="w-full h-12 bg-white border border-outline-variant text-on-surface rounded-lg font-bold text-sm hover:bg-surface-container-low transition-all flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-[18px]">notifications</span>
              <span>Notification Preferences</span>
            </button>
          </div>
        </div>

        {/* Security Disclaimer */}
        <div className="mt-6 p-4 bg-surface-container-low rounded-lg border border-outline-variant/50">
          <div className="flex gap-3 items-start">
            <span className="material-symbols-outlined text-secondary text-[20px] mt-0.5">info</span>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Personal data is encrypted and stored in compliance with VK-Institutional security protocols. Changes to your full name or registration ID may require manual verification by the central board.
            </p>
          </div>
        </div>
      </main>

      {/* Desktop Footer */}
      <footer className="w-full py-6 border-t border-outline-variant bg-surface-container-low mt-auto hidden md:block">
        <div className="max-w-[1440px] mx-auto px-10 flex justify-between items-center text-xs text-on-surface-variant">
          <span>© 2024 VOTEKINETIC. State-Grade Encryption Active.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Security Desk</a>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
