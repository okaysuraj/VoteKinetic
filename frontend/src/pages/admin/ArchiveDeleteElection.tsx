import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi, type ElectionDetail } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Archive, Trash2, AlertTriangle, AlertCircle, CheckCircle2, X } from 'lucide-react';

export const ArchiveDeleteElection: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [election, setElection] = useState<ElectionDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [deleteInput, setDeleteInput] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [busy, setBusy] = useState<'archive' | 'delete' | null>(null);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  useEffect(() => {
    let active = true;
    const loadElection = async () => {
      if (!user || !id) {
        setLoading(false);
        return;
      }
      try {
        const res = await electionApi.getById(user, id);
        if (active) setElection(res.election);
      } catch (err: any) {
        if (active) setError(err?.message || 'Failed to load election.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadElection();
    return () => {
      active = false;
    };
  }, [user, id]);

  const handleArchive = async () => {
    if (!user || !id) return;
    setBusy('archive');
    setError('');
    setNotice('');
    try {
      await electionApi.updateStatus(user, id, 'ARCHIVED');
      setNotice('Election archived successfully.');
      setElection((prev) => (prev ? { ...prev, status: 'ARCHIVED' } : prev));
    } catch (err: any) {
      setError(err?.message || 'Failed to archive election.');
    } finally {
      setBusy(null);
    }
  };

  const handleDelete = async () => {
    if (deleteInput !== 'DELETE' || !user || !id) return;
    setBusy('delete');
    setError('');
    try {
      await electionApi.delete(user, id);
      setShowConfirmModal(false);
      navigate('/admin/dashboard');
    } catch (err: any) {
      setError(err?.message || 'Failed to delete election.');
      setShowConfirmModal(false);
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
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
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">#{id || 'N/A'}</span>
          </div>
        </div>

        <CivicCard
          headerPrefix="// LIFECYCLE FINALIZATION"
          title="ARCHIVE OR PURGE ELECTORAL MEASURE"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  {loading ? 'Loading...' : election?.title || 'Lifecycle Disposition Protocols'}
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Archive to read-only compliance storage or permanently delete this election record.
                </p>
              </div>
              {election?.status && (
                <StatusStamp
                  status={election.status === 'ARCHIVED' ? 'closed' : election.status === 'ACTIVE' ? 'live' : 'draft'}
                  label={election.status}
                />
              )}
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
                <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
                <span className="font-mono font-bold">{error}</span>
              </div>
            )}

            {notice && (
              <div className="bg-emerald-50 border-2 border-emerald-700 p-3 flex items-center justify-between gap-2 text-xs text-emerald-900">
                <div className="flex items-center gap-2 font-mono font-bold">
                  <CheckCircle2 size={16} />
                  <span>{notice}</span>
                </div>
                <Link to="/admin/dashboard" className="font-mono underline font-bold">
                  Back to Console
                </Link>
              </div>
            )}

            <div className="border-2 border-ink p-5 bg-paper space-y-3 shadow-brutal-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border-2 border-ink bg-canvas flex items-center justify-center flex-shrink-0">
                  <Archive size={20} className="text-ink" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-base text-ink uppercase">
                    Archive to Read-Only Storage
                  </h3>
                  <p className="font-sans text-xs text-ink-secondary">
                    Updates election status to ARCHIVED. Results and audit records remain accessible.
                  </p>
                </div>
              </div>

              <BrutalistButton
                type="button"
                variant="outline"
                fullWidth
                onClick={handleArchive}
                disabled={busy !== null || election?.status === 'ARCHIVED' || !id}
                icon={<Archive size={15} />}
              >
                {busy === 'archive'
                  ? 'ARCHIVING...'
                  : election?.status === 'ARCHIVED'
                    ? 'ALREADY ARCHIVED'
                    : 'SEAL & ARCHIVE MEASURE'}
              </BrutalistButton>
            </div>

            <div className="border-2 border-red-600 p-5 bg-red-50 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border-2 border-red-600 bg-red-600 text-paper flex items-center justify-center flex-shrink-0">
                  <Trash2 size={20} />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-base text-red-950 uppercase">
                    Permanent Delete (Irreversible)
                  </h3>
                  <p className="font-sans text-xs text-red-800">
                    Removes the election along with all associated candidates, eligibility rows, reminders, and votes.
                  </p>
                </div>
              </div>

              <button
                type="button"
                disabled={busy !== null || !id}
                onClick={() => setShowConfirmModal(true)}
                className="w-full py-3 bg-red-600 text-white font-mono text-xs font-bold hover:bg-red-700 disabled:opacity-50 transition-colors border-2 border-red-900 shadow-brutal-sm flex items-center justify-center gap-1.5 uppercase"
              >
                <Trash2 size={15} />
                <span>DELETE ELECTION PERMANENTLY</span>
              </button>
            </div>
          </div>
        </CivicCard>

        {showConfirmModal && (
          <div className="fixed inset-0 bg-ink/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-paper border-4 border-red-600 max-w-md w-full p-6 shadow-brutal-lg space-y-4">
              <div className="flex items-center justify-between border-b-2 border-red-600 pb-3">
                <div className="flex items-center gap-2">
                  <AlertTriangle size={20} className="text-red-600" />
                  <span className="font-mono text-xs font-bold uppercase text-red-900">
                    CONFIRM PERMANENT DELETE
                  </span>
                </div>
                <button onClick={() => setShowConfirmModal(false)} className="text-ink hover:text-red-600">
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-2 text-xs">
                <p className="font-sans text-ink leading-relaxed">
                  Type <strong className="font-mono text-red-600 font-black">DELETE</strong> below to permanently delete{' '}
                  <strong>{election?.title || id}</strong>.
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
                  disabled={busy === 'delete'}
                >
                  CANCEL
                </BrutalistButton>
                <button
                  type="button"
                  disabled={deleteInput !== 'DELETE' || busy === 'delete'}
                  onClick={handleDelete}
                  className="w-full py-2.5 bg-red-600 text-white font-mono text-xs font-bold hover:bg-red-700 disabled:opacity-50 transition-colors border-2 border-red-900 uppercase shadow-brutal-sm"
                >
                  {busy === 'delete' ? 'DELETING...' : 'CONFIRM DELETE'}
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
