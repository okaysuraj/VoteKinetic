import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { notificationApi, NotificationItem } from '../../api/client';
import { Link, useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const NotificationsInbox = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<'All' | 'Unread'>('All');
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchNotifications();
    } else {
      setLoading(false);
    }
  }, [user]);

  const defaultNotifications: NotificationItem[] = [
    {
      id: '1',
      title: 'Security Alert: New Device Logged In',
      content: 'A login to your voter identity from Chrome on macOS was verified.',
      type: 'SECURITY',
      isRead: false,
      createdAt: new Date().toISOString()
    },
    {
      id: '2',
      title: '2024 Presidential Primary Voting is Live',
      content: 'The digital polling window for your district is officially open until 8:00 PM EST.',
      type: 'ELECTION',
      isRead: false,
      createdAt: new Date(Date.now() - 3600000).toISOString()
    },
    {
      id: '3',
      title: 'Identity Document Level 4 Re-verified',
      content: 'Your sovereign credentials have been verified by the State Election Registry.',
      type: 'SYSTEM',
      isRead: true,
      createdAt: new Date(Date.now() - 86400000).toISOString()
    }
  ];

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
    if (!user) return;
    try {
      await notificationApi.markAllRead(user);
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
    } catch (err) {
      console.error('Failed to mark all read', err);
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeFilter === 'Unread') return !n.isRead;
    return true;
  });

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Notifications</h1>
            <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
              Official institutional broadcasts and security alerts
            </p>
          </div>
          <button 
            onClick={handleMarkAllRead}
            className="text-xs font-bold text-secondary hover:underline"
          >
            Mark all as read
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2">
          {(['All', 'Unread'] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeFilter === filter
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.map((notification) => (
            <div 
              key={notification.id}
              onClick={() => navigate(`/voter/notifications/${notification.id}`)}
              className={`group bg-surface-container-lowest border border-outline-variant p-4 rounded-xl hover:shadow-sm transition-all cursor-pointer ${
                !notification.isRead ? 'border-l-[4px] border-l-secondary bg-secondary-container/10' : ''
              }`}
            >
              <div className="flex gap-3.5 items-start">
                <div className="flex-shrink-0 w-10 h-10 bg-secondary-container/20 rounded-full flex items-center justify-center text-secondary mt-0.5">
                  <span className="material-symbols-outlined text-[20px]">
                    {notification.type === 'SECURITY' ? 'security' : (notification.type === 'ELECTION' ? 'how_to_vote' : 'notifications')}
                  </span>
                </div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start mb-0.5">
                    <h3 className="font-bold text-xs md:text-sm text-primary">{notification.title}</h3>
                    <span className="text-[10px] text-on-surface-variant whitespace-nowrap ml-2">
                      {new Date(notification.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-2">{notification.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
