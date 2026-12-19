import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { ArrowLeft, Copy, ShieldCheck, AlertCircle } from 'lucide-react';

export const DuplicateElectionConfirmation: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [sourceTitle, setSourceTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [isCopying, setIsCopying] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const loadSource = async () => {
      if (!user || !id) {
        setLoading(false);
        return;
      }
      try {
        const res = await electionApi.getById(user, id);
        if (active) setSourceTitle(res.election?.title || '');
      } catch (err: any) {
        if (active) setError(err?.message || 'Unable to load source election.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadSource();
    return () => {
      active = false;
    };
  }, [user, id]);

  const handleDuplicate = async () => {
    if (!user || !id) {
      setError('Missing election identifier or authentication.');
      return;
    }
    setIsCopying(true);
    setError('');
    try {
      const res = (await electionApi.clone(user, id)) as { election?: { id: string } };
      const clonedId = res?.election?.id;
      if (clonedId) {
        navigate(`/admin/edit-election/${clonedId}`);
      } else {
        navigate('/admin/dashboard');
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to clone election.');
    } finally {
      setIsCopying(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-xl mx-auto px-4 md:px-8 py-12 w-full flex-grow flex items-center justify-center">
        <CivicCard
          headerPrefix="// TEMPLATE REPLICATION PROTOCOL"
          title="DUPLICATE ELECTORAL MEASURE"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-wire-hairline pb-4">
              <div className="w-12 h-12 border-2 border-ink bg-paper text-ink flex items-center justify-center flex-shrink-0">
                <Copy size={24} />
              </div>
              <div>
                <h2 className="font-display font-extrabold text-xl text-ink uppercase">
                  Clone Ballot Template
                </h2>
                <p className="font-sans text-xs text-ink-secondary mt-0.5">
                  Creates a new DRAFT copy with fresh RSA keys, cloned candidates, and zero votes.
                </p>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
                <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
                <span className="font-mono font-bold">{error}</span>
              </div>
            )}

            <div className="space-y-1.5">
              <label className="font-mono text-xs font-bold text-ink uppercase">
                Source Election
              </label>
              <div className="w-full bg-canvas border-2 border-ink p-3 font-mono text-xs font-bold text-ink">
                {loading ? 'Loading election...' : sourceTitle || id || 'Unknown Election'}
              </div>
              {sourceTitle && (
                <p className="font-mono text-[11px] text-ink-muted">
                  Cloned title will be: <span className="font-bold text-ink">Copy of {sourceTitle}</span>
                </p>
              )}
            </div>

            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldCheck size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">Clean Cryptographic State</span>
                <p className="font-sans text-ink-secondary">
                  The backend generates a new asymmetric RSA keypair, sets status to DRAFT, schedules default draft dates, and preserves the candidate slate.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/dashboard')}
                icon={<ArrowLeft size={16} />}
                disabled={isCopying}
              >
                CANCEL
              </BrutalistButton>
              <BrutalistButton
                type="button"
                variant="primary"
                disabled={isCopying || loading || !id}
                onClick={handleDuplicate}
                icon={<Copy size={16} />}
              >
                {isCopying ? 'CLONING TEMPLATE...' : 'CONFIRM & CLONE TEMPLATE'}
              </BrutalistButton>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
