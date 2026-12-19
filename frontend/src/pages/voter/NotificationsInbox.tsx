import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { notificationApi, NotificationItem } from '../../api/notifications';
import { useNavigate } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Bell, ShieldAlert, Vote, ArrowRight, ArrowLeft, AlertTriangle } from 'lucide-react';

export const NotificationsInbox: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<'All' | 'Unread'>('All');
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    fetchNotifications();
  }, [user]);

  const fetchNotifications = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await notificationApi.list(user!);
      setNotifications(data.notifications || []);
    } catch (err: any) {
      setError(err?.message || 'Failed to load notifications.');
      setNotifications([]);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAllRead = async () => {
    if (!user || notifications.length === 0) return;
    try {
      await notificationApi.markAllRead(user);
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    } catch (err: any) {
      setError(err?.message || 'Failed to mark notifications as read.');
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const filteredNotifications = notifications.filter(n => (activeFilter === 'Unread' ? !n.isRead : true));

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <StatusStamp
                status={unreadCount > 0 ? 'live' : 'neutral'}
                label={`${unreadCount} UNREAD`}
                size="sm"
              />
              <span className="font-mono text-[11px] text-ink-muted uppercase">INBOX</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
              NOTIFICATIONS &amp; ALERTS
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Official election announcements and account notices delivered to your VoteKinetic inbox.
            </p>
          </div>

          <button
            type="button"
            onClick={handleMarkAllRead}
            disabled={unreadCount === 0}
            className="font-mono text-xs font-bold uppercase underline hover:text-civic-blue disabled:opacity-40 transition-colors self-start sm:self-auto"
          >
            MARK ALL AS READ
          </button>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border-2 border-civic-red font-mono text-xs text-civic-red font-bold flex items-center gap-2">
            <AlertTriangle size={16} />
            <span>{error}</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          {(['All', 'Unread'] as const).map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-1.5 font-mono text-xs font-bold uppercase border-2 border-ink transition-all ${
                activeFilter === filter
                  ? 'bg-ink text-paper shadow-brutal-sm'
                  : 'bg-paper text-ink hover:bg-canvas'
              }`}
            >
              [{filter.toUpperCase()}]
            </button>
          ))}
        </div>

        <CivicCard headerPrefix="// BROADCAST FEED" title="NOTIFICATIONS" shadow="lg" className="w-full">
          {loading ? (
            <div className="p-8 text-center font-mono text-xs text-ink-muted">LOADING NOTIFICATIONS...</div>
          ) : filteredNotifications.length === 0 ? (
            <div className="p-8 text-center font-mono text-xs text-ink-muted">
              NO NOTIFICATIONS TO DISPLAY.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredNotifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => navigate(`/voter/notifications/${n.id}`)}
                  className={`p-4 border-2 border-ink cursor-pointer hover:bg-neutral-50 transition-all flex items-start justify-between gap-4 select-none ${
                    !n.isRead ? 'bg-amber-50/40 shadow-brutal-sm' : 'bg-paper'
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 border border-ink bg-canvas flex items-center justify-center text-ink shrink-0 mt-0.5">
                      {n.type === 'SECURITY' ? (
                        <ShieldAlert size={18} className="text-civic-red" />
                      ) : n.type === 'ELECTION' ? (
                        <Vote size={18} className="text-civic-blue" />
                      ) : (
                        <Bell size={18} />
                      )}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-display font-bold text-sm uppercase text-ink">
                          {n.title}
                        </h3>
                        {!n.isRead && (
                          <span className="font-mono text-[9px] font-bold px-1.5 py-0.5 bg-civic-red text-white uppercase">
                            NEW
                          </span>
                        )}
                      </div>
                      <p className="font-sans text-xs text-ink-secondary leading-relaxed line-clamp-2">
                        {n.content}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-mono text-[10px] text-ink-muted block">
                      {new Date(n.createdAt).toLocaleDateString()}
                    </span>
                    <ArrowRight size={14} className="ml-auto mt-2 text-ink-muted" />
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
