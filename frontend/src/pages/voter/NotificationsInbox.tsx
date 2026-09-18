import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { notificationApi, NotificationItem } from '../../api/client';
import { useNavigate } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Bell, ShieldAlert, Vote, Info, Check, ArrowRight, ArrowLeft } from 'lucide-react';

export const NotificationsInbox: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<'All' | 'Unread'>('All');
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  const defaultNotifications: NotificationItem[] = [
    {
      id: '1',
      title: 'Security Alert: Hardware Enclave Authorized',
      content: 'A cryptographic keypair binding was certified from Chrome on macOS.',
      type: 'SECURITY',
      isRead: false,
      createdAt: new Date().toISOString()
    },
    {
      id: '2',
      title: '2026 Sovereign Council Voting is Live',
      content: 'The digital polling window for District 04 is officially open for casting ballots.',
      type: 'ELECTION',
      isRead: false,
      createdAt: new Date(Date.now() - 3600000).toISOString()
    },
    {
      id: '3',
      title: 'Precinct Clearance Level 3 Confirmed',
      content: 'Your citizen identity credentials have been cross-checked by the Central Electoral Board.',
      type: 'SYSTEM',
      isRead: true,
      createdAt: new Date(Date.now() - 86400000).toISOString()
    }
  ];

  useEffect(() => {
    if (user) {
      fetchNotifications();
    } else {
      setNotifications(defaultNotifications);
      setLoading(false);
    }
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const data = await notificationApi.list(user!);
      setNotifications(data.notifications.length > 0 ? data.notifications : defaultNotifications);
    } catch (err) {
      console.error('Failed to load notifications', err);
      setNotifications(defaultNotifications);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAllRead = async () => {
    if (user) {
      try {
        await notificationApi.markAllRead(user);
      } catch (err) {
        console.error('Failed to mark all read', err);
      }
    }
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeFilter === 'Unread') return !n.isRead;
    return true;
  });

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-4xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        {/* Header Title Banner */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <StatusStamp status="live" label="CIVIC DISPATCHES" size="sm" />
              <span className="font-mono text-[11px] text-ink-muted uppercase">PRECINCT INBOX #04</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl md:text-5xl uppercase tracking-tight text-ink">
              NOTIFICATIONS & ALERTS
            </h1>
            <p className="font-sans text-sm text-ink-secondary leading-relaxed">
              Official institutional broadcasts, precinct election schedules, and security enclave notifications.
            </p>
          </div>

          <button
            type="button"
            onClick={handleMarkAllRead}
            className="font-mono text-xs font-bold uppercase underline hover:text-civic-blue transition-colors self-start sm:self-auto"
          >
            MARK ALL AS READ
          </button>
        </div>

        {/* Filter Bar */}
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

        {/* Notifications List */}
        <CivicCard
          headerPrefix="// BROADCAST FEED"
          title="ELECTOR NOTIFICATIONS"
          shadow="lg"
          className="w-full"
        >
          <div className="space-y-3">
            {filteredNotifications.length === 0 ? (
              <div className="p-8 text-center font-mono text-xs text-ink-muted">
                NO NOTIFICATIONS TO DISPLAY.
              </div>
            ) : (
              filteredNotifications.map((n) => (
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
                          <span className="font-mono text-[9px] font-bold px-1.5 py-0.2 bg-civic-red text-white uppercase">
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
                      {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <ArrowRight size={14} className="ml-auto mt-2 text-ink-muted" />
                  </div>
                </div>
              ))
            )}
          </div>
        </CivicCard>

        <div className="pt-2">
          <BrutalistButton
            variant="outline"
            size="md"
            fullWidth
            onClick={() => navigate('/dashboard')}
            icon={<ArrowLeft size={16} />}
          >
            RETURN TO ELECTOR DASHBOARD
          </BrutalistButton>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
