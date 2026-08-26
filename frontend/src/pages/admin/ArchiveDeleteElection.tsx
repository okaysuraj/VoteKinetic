import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ArchiveDeleteElection = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [deleteInput, setDeleteInput] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleArchive = () => {
    alert('Election archived to long-term immutable vault.');
    navigate('/admin/dashboard');
  };

  const handleDelete = () => {
    if (deleteInput !== 'DELETE') {
      alert('Please type DELETE to confirm');
      return;
    }
    setShowConfirmModal(false);
    alert('Election data purged completely.');
    navigate('/admin/dashboard');
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'close', onClick: () => navigate('/admin/dashboard') },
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
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-10 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Archive or Delete Election</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Manage lifecycle finalization for Ballot ID: #{id || 'REF-24-001'}.
          </p>
        </div>

        {/* 2-Option Bento Cards */}
        <div className="space-y-4">
          {/* Archive Card */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 md:p-6 shadow-sm space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary-container/20 text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">archive</span>
              </div>
              <div>
                <h3 className="font-bold text-sm md:text-base text-primary">Archive to Immutable Vault</h3>
                <p className="text-xs text-on-surface-variant">Lock all state records and transition election to read-only.</p>
              </div>
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed">
              Archiving seals the election ledger with a master root hash. All candidate registries and audit logs remain permanently accessible for compliance.
            </p>

            <button 
              onClick={handleArchive}
              className="w-full py-3 border border-primary text-primary font-bold text-xs rounded-lg hover:bg-surface-container-low transition-colors"
            >
              Seal & Archive Election
            </button>
          </div>

          {/* Delete Danger Card */}
          <div className="bg-[#fef2f2] border border-[#fecaca] rounded-xl p-5 md:p-6 shadow-sm space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#dc2626] text-white flex items-center justify-center">
                <span className="material-symbols-outlined text-[22px]">delete_forever</span>
              </div>
              <div>
                <h3 className="font-bold text-sm md:text-base text-[#991b1b]">Permanent Deletion</h3>
                <p className="text-xs text-[#b91c1c]">Draft instance purge (non-recoverable).</p>
              </div>
            </div>

            <p className="text-xs text-[#7f1d1d] leading-relaxed">
              Only un-deployed draft elections can be deleted. This permanently removes all metadata and provisional candidate records.
            </p>

            <button 
              onClick={() => setShowConfirmModal(true)}
              className="w-full py-3 bg-[#dc2626] text-white font-bold text-xs rounded-lg hover:bg-[#b91c1c] transition-colors shadow-sm"
            >
              Delete Draft Instance
            </button>
          </div>
        </div>

        {/* Delete Confirmation Modal */}
        {showConfirmModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-sm w-full p-6 shadow-xl space-y-4 text-center">
              <span className="material-symbols-outlined text-[#dc2626] text-[44px]">warning</span>
              <h2 className="text-lg font-bold text-[#991b1b]">Confirm Permanent Deletion</h2>
              <p className="text-xs text-on-surface-variant">
                Type <strong>DELETE</strong> below to confirm.
              </p>
              <input 
                type="text" 
                value={deleteInput}
                onChange={(e) => setDeleteInput(e.target.value)}
                placeholder="Type DELETE"
                className="w-full px-3 py-2 border border-outline-variant rounded-lg text-xs font-mono text-center"
              />
              <div className="flex gap-2 pt-2">
                <button 
                  onClick={() => setShowConfirmModal(false)}
                  className="w-1/2 py-2.5 border border-outline-variant text-on-surface font-bold text-xs rounded-lg"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleDelete}
                  disabled={deleteInput !== 'DELETE'}
                  className="w-1/2 py-2.5 bg-[#dc2626] text-white font-bold text-xs rounded-lg hover:bg-[#b91c1c] disabled:opacity-50"
                >
                  Purge Data
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
