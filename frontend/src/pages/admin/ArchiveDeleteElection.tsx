import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Archive, Trash2, ShieldAlert, AlertTriangle, X } from 'lucide-react';

export const ArchiveDeleteElection: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [deleteInput, setDeleteInput] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleArchive = () => {
    alert('Election archived to long-term immutable vault.');
    navigate('/admin/dashboard');
  };

  const handleDelete = () => {
    if (deleteInput !== 'DELETE') return;
    setShowConfirmModal(false);
    navigate('/admin/dashboard');
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted">BALLOT DOCKET:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">#{id || 'REF-2026-001'}</span>
          </div>
        </div>

        {/* Options Card */}
        <CivicCard
          headerPrefix="// LIFECYCLE FINALIZATION"
          title="ARCHIVE OR PURGE ELECTORAL MEASURE"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4">
              <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                Lifecycle Disposition Protocols
              </h2>
              <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                Select between sealing to the long-term immutable vault or permanently purging an uncommitted draft instance.
              </p>
            </div>

            {/* Option 1: Archive */}
            <div className="border-2 border-ink p-5 bg-paper space-y-3 shadow-brutal-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border-2 border-ink bg-canvas flex items-center justify-center flex-shrink-0">
                  <Archive size={20} className="text-ink" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-base text-ink uppercase">
                    Archive to Sovereign Long-Term Vault
                  </h3>
                  <p className="font-sans text-xs text-ink-secondary">
                    Permanently lock state records and transition election to read-only compliance storage.
                  </p>
                </div>
              </div>

              <p className="font-sans text-xs text-ink leading-relaxed">
                Archiving seals the election ledger with a master root hash. All candidate registries and audit logs remain permanently accessible for regulatory verification.
              </p>

              <BrutalistButton
                type="button"
                variant="outline"
                fullWidth
                onClick={handleArchive}
                icon={<Archive size={15} />}
              >
                SEAL & ARCHIVE MEASURE
              </BrutalistButton>
            </div>

            {/* Option 2: Delete Danger Zone */}
            <div className="border-2 border-red-600 p-5 bg-red-50 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border-2 border-red-600 bg-red-600 text-paper flex items-center justify-center flex-shrink-0">
                  <Trash2 size={20} />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-base text-red-950 uppercase">
                    Permanent Draft Purge (Irreversible)
                  </h3>
                  <p className="font-sans text-xs text-red-800">
                    Draft instance purge. Removes provisional candidates and parameters.
                  </p>
                </div>
              </div>

              <p className="font-sans text-xs text-red-900 leading-relaxed">
                Only un-deployed draft elections can be deleted. Once consensus nodes have ratified a genesis block, elections cannot be deleted.
              </p>

              <button
                type="button"
                onClick={() => setShowConfirmModal(true)}
                className="w-full py-3 bg-red-600 text-white font-mono text-xs font-bold hover:bg-red-700 transition-colors border-2 border-red-900 shadow-brutal-sm flex items-center justify-center gap-1.5 uppercase"
              >
                <Trash2 size={15} />
                <span>PURGE DRAFT INSTANCE</span>
              </button>
            </div>
          </div>
        </CivicCard>

        {/* Purge Modal */}
        {showConfirmModal && (
          <div className="fixed inset-0 bg-ink/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-paper border-4 border-red-600 max-w-md w-full p-6 shadow-brutal-lg space-y-4 animate-in fade-in zoom-in duration-150">
              <div className="flex items-center justify-between border-b-2 border-red-600 pb-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle size={20} className="text-red-600" />
                  <span className="font-mono text-xs font-bold uppercase text-red-900">
                    CONFIRM PERMANENT PURGE
                  </span>
                </div>
                <button onClick={() => setShowConfirmModal(false)} className="text-ink hover:text-red-600">
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-2 text-xs">
                <p className="font-sans text-ink leading-relaxed">
                  Type <strong className="font-mono text-red-600 font-black">DELETE</strong> below to permanently erase this draft election from the system database.
                </p>
                <input
                  type="text"
                  value={deleteInput}
                  onChange={(e) => setDeleteInput(e.target.value)}
                  placeholder="Type DELETE"
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:border-red-600"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <BrutalistButton
                  type="button"
                  variant="outline"
                  fullWidth
                  onClick={() => setShowConfirmModal(false)}
                >
                  CANCEL
                </BrutalistButton>
                <button
                  type="button"
                  disabled={deleteInput !== 'DELETE'}
                  onClick={handleDelete}
                  className="w-full py-2.5 bg-red-600 text-white font-mono text-xs font-bold hover:bg-red-700 disabled:opacity-50 transition-colors border-2 border-red-900 uppercase shadow-brutal-sm"
                >
                  CONFIRM PURGE
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
