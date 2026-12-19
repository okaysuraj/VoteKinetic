import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { voteApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Wifi, WifiOff, RefreshCw, Trash2, ArrowLeft, CheckCircle2, AlertTriangle } from 'lucide-react';

const QUEUE_KEY = '@vote_queue';

interface QueuedVote {
  id?: string;
  electionId: string;
  electionTitle?: string;
  token: string;
  encryptedPayload: string;
  queuedAt?: string;
}

function readQueue(): QueuedVote[] {
  try {
    const raw = localStorage.getItem(QUEUE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const OfflineModeVoteQueue: React.FC = () => {
  const navigate = useNavigate();
  const [queue, setQueue] = useState<QueuedVote[]>(() => readQueue());
  const [online, setOnline] = useState<boolean>(navigator.onLine);
  const [retryingIdx, setRetryingIdx] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    const onOnline = () => setOnline(true);
    const onOffline = () => setOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const persistQueue = (next: QueuedVote[]) => {
    setQueue(next);
    if (next.length === 0) {
      localStorage.removeItem(QUEUE_KEY);
    } else {
      localStorage.setItem(QUEUE_KEY, JSON.stringify(next));
    }
  };

  const handleRetry = async (index: number) => {
    const item = queue[index];
    if (!item) return;
    setRetryingIdx(index);
    setStatusMessage(null);
    setErrorMessage(null);
    try {
      const res = await voteApi.submit(item.electionId, item.token, item.encryptedPayload);
      const next = queue.filter((_, i) => i !== index);
      persistQueue(next);
      setStatusMessage(`Submitted successfully! Receipt hash: ${res.receipt}`);
    } catch (err: any) {
      setErrorMessage(err?.error || err?.message || 'Retry failed. The item remains queued.');
    } finally {
      setRetryingIdx(null);
    }
  };

  const handleRemove = (index: number) => {
    const next = queue.filter((_, i) => i !== index);
    persistQueue(next);
    setStatusMessage('Removed item from local browser queue.');
  };

  const handleClearAll = () => {
    persistQueue([]);
    setStatusMessage('Local queue cleared.');
    setErrorMessage(null);
  };

  const handleRefresh = () => {
    setOnline(navigator.onLine);
    setQueue(readQueue());
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        <div className="text-left space-y-2">
          <div className="flex items-center gap-2">
            <StatusStamp
              status={online ? 'active' : 'pending'}
              label={online ? 'BROWSER ONLINE' : 'BROWSER OFFLINE'}
              size="sm"
            />
            <span className="font-mono text-[11px] text-ink-muted uppercase">KEY: {QUEUE_KEY}</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
            OFFLINE BALLOT QUEUE
          </h1>
          <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
            View, retry, or clear encrypted ballots stored in this browser&apos;s local storage under <code>{QUEUE_KEY}</code>.
          </p>
        </div>

        <div className={`p-4 border-2 border-ink flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${online ? 'bg-emerald-50' : 'bg-amber-50'}`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 border-2 border-ink bg-paper flex items-center justify-center text-ink shrink-0">
              {online ? <Wifi size={20} /> : <WifiOff size={20} />}
            </div>
            <div>
              <h2 className="font-display font-bold text-sm uppercase text-ink">
                {online ? 'Network Connected' : 'Network Offline'}
              </h2>
              <p className="font-sans text-xs text-ink-secondary">
                {queue.length} queued item{queue.length === 1 ? '' : 's'} stored in localStorage.
              </p>
            </div>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <BrutalistButton
              variant="secondary"
              size="sm"
              onClick={handleRefresh}
              iconLeft={<RefreshCw size={14} />}
            >
              REFRESH
            </BrutalistButton>
            {queue.length > 0 && (
              <BrutalistButton
                variant="danger"
                size="sm"
                onClick={handleClearAll}
                iconLeft={<Trash2 size={14} />}
              >
                CLEAR ALL
              </BrutalistButton>
            )}
          </div>
        </div>

        {statusMessage && (
          <div className="p-3 bg-emerald-50 border-2 border-emerald-800 font-mono text-xs text-emerald-950 font-bold break-all flex items-start gap-2">
            <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
            <span>{statusMessage}</span>
          </div>
        )}

        {errorMessage && (
          <div className="p-3 bg-red-50 border-2 border-civic-red font-mono text-xs text-civic-red font-bold flex items-start gap-2">
            <AlertTriangle size={16} className="shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        <CivicCard headerPrefix="// LOCAL STORAGE" title="QUEUED BALLOTS" shadow="md">
          {queue.length === 0 ? (
            <div className="py-10 text-center font-mono text-xs text-ink-muted">
              No queued ballots found in local storage.
            </div>
          ) : (
            <div className="space-y-3">
              {queue.map((item, idx) => (
                <div key={item.id || `${item.electionId}-${idx}`} className="p-4 bg-canvas border-2 border-ink space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-base uppercase text-ink">
                        {item.electionTitle || `Election ${item.electionId}`}
                      </h3>
                      <p className="font-mono text-[11px] text-ink-muted break-all">
                        ID: {item.electionId}
                        {item.queuedAt ? ` • QUEUED: ${new Date(item.queuedAt).toLocaleString()}` : ''}
                      </p>
                    </div>
                    <StatusStamp status="pending" label="QUEUED" size="sm" />
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-wire-subtle">
                    <BrutalistButton
                      variant="civic"
                      size="sm"
                      isLoading={retryingIdx === idx}
                      disabled={retryingIdx !== null}
                      onClick={() => handleRetry(idx)}
                      iconLeft={<RefreshCw size={14} />}
                    >
                      RETRY SUBMIT
                    </BrutalistButton>
                    <BrutalistButton
                      variant="danger"
                      size="sm"
                      disabled={retryingIdx !== null}
                      onClick={() => handleRemove(idx)}
                      iconLeft={<Trash2 size={14} />}
                    >
                      REMOVE
                    </BrutalistButton>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CivicCard>

        <div className="pt-2">
          <BrutalistButton
            variant="outline"
            size="md"
            fullWidth
            onClick={() => navigate('/dashboard')}
            iconLeft={<ArrowLeft size={16} />}
          >
            RETURN TO DASHBOARD
          </BrutalistButton>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
