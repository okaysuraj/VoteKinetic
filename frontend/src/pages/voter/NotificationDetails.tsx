import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { notificationApi, NotificationItem } from '../../api/notifications';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Calendar, Vote, AlertTriangle } from 'lucide-react';

export const NotificationDetails: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [notification, setNotification] = useState<NotificationItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user || !id) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    notificationApi.getById(user, id)
      .then(async (data) => {
        setNotification(data.notification);
        if (!data.notification.isRead) {
          await notificationApi.markRead(user, id).catch(() => {});
        }
      })
      .catch((err: any) => {
        setError(err?.message || 'Notification could not be loaded.');
        setNotification(null);
      })
      .finally(() => setLoading(false));
  }, [user, id]);

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3 font-mono text-xs">
          <span className="font-bold text-ink uppercase">
            NOTIFICATION #{id || '—'}
          </span>
          <StatusStamp
            status={notification ? 'verified' : error ? 'danger' : 'pending'}
            label={notification ? notification.type : error ? 'UNAVAILABLE' : 'LOADING'}
            size="sm"
          />
        </div>

        {loading ? (
          <CivicCard headerPrefix="// LOADING" title="FETCHING NOTIFICATION" shadow="lg">
            <div className="py-10 text-center font-mono text-xs text-ink-muted">
              LOADING NOTIFICATION...
            </div>
          </CivicCard>
        ) : error || !notification ? (
          <CivicCard headerPrefix="// ERROR" title="NOT FOUND" shadow="lg">
            <div className="space-y-4">
              <div className="p-4 bg-red-50 border-2 border-civic-red font-mono text-xs text-civic-red font-bold flex items-center gap-2">
                <AlertTriangle size={16} />
                <span>{error || 'No notification matched this identifier.'}</span>
              </div>
              <BrutalistButton
                variant="outline"
                size="md"
                onClick={() => navigate('/voter/notifications')}
                iconLeft={<ArrowLeft size={16} />}
              >
                RETURN TO INBOX
              </BrutalistButton>
            </div>
          </CivicCard>
        ) : (
          <CivicCard
            headerPrefix="// TRANSMISSION RECORD"
            title={notification.type || 'NOTIFICATION'}
            shadow="lg"
            className="w-full"
          >
            <div className="space-y-6">
              <div className="border-b-2 border-ink pb-4 space-y-2">
                <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase text-ink">
                  {notification.title}
                </h1>
                <div className="flex items-center gap-4 font-mono text-xs text-ink-muted">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    {new Date(notification.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="font-sans text-sm text-ink-secondary leading-relaxed space-y-4">
                <p className="whitespace-pre-wrap">{notification.content}</p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <BrutalistButton
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={() => navigate('/voter/elections')}
                  iconLeft={<Vote size={16} />}
                >
                  OPEN ACTIVE BALLOTS
                </BrutalistButton>
                <BrutalistButton
                  variant="outline"
                  size="md"
                  fullWidth
                  onClick={() => navigate('/voter/notifications')}
                  iconLeft={<ArrowLeft size={16} />}
                >
                  RETURN TO INBOX
                </BrutalistButton>
              </div>
            </div>
          </CivicCard>
        )}
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
