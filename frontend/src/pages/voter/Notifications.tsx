import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { notificationApi, NotificationItem } from '../../api/client';

export const Notifications = () => {
  const { user } = useAuth();
  const [activeNotification, setActiveNotification] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchNotifications();
    }
  }, [user]);

  const fetchNotifications = async () => {
    try {
      const data = await notificationApi.list(user!);
      setNotifications(data.notifications);
      if (data.notifications.length > 0 && !activeNotification) {
        setActiveNotification(data.notifications[0].id);
      }
    } catch (err) {
      console.error('Failed to load notifications', err);
    } finally {
      setLoading(false);
    }
  };

  const markAllAsRead = async () => {
    if (!user) return;
    try {
      await notificationApi.markAllRead(user);
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
    } catch (err) {
      console.error('Failed to mark all as read', err);
    }
  };

  const markAsRead = async (id: string) => {
    if (!user) return;
    setActiveNotification(id);
    const notification = notifications.find(n => n.id === id);
    if (notification && !notification.isRead) {
      try {
        await notificationApi.markRead(user, id);
        setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
      } catch (err) {
        console.error('Failed to mark as read', err);
      }
    }
  };

  return (
    <div className="bg-surface text-on-surface flex flex-col min-h-screen">
      {/* TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full top-0 sticky z-50">
        <div className="flex justify-between items-center px-4 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <Link to="/dashboard" className="font-headline-md text-headline-md font-bold text-primary">VOTEKINETIC</Link>
          <div className="flex items-center gap-4">
            <Link to="/voter/notifications" className="material-symbols-outlined p-2 text-secondary border-b-2 border-secondary pb-1">notifications</Link>
            <Link to="/voter/profile" className="material-symbols-outlined p-2 text-on-surface-variant hover:text-primary transition-colors">account_circle</Link>
          </div>
        </div>
      </header>
      
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 md:px-10 py-8">
        {/* Inbox Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="font-headline-lg text-headline-lg text-primary mb-2">Notifications Inbox</h1>
            <p className="font-body-md text-body-md text-on-surface-variant">Manage your institutional alerts and system updates.</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={markAllAsRead}
              className="flex items-center gap-2 text-secondary font-label-md text-label-md hover:underline"
            >
              <span className="material-symbols-outlined text-[18px]">done_all</span>
              Mark all as read
            </button>
          </div>
        </div>
        
        {/* Master-Detail Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden min-h-[700px] shadow-sm">
          {/* Left Column: Master List */}
          <div className="md:col-span-5 border-r border-outline-variant flex flex-col bg-surface-container-low">
            {/* Tabs */}
            <div className="flex border-b border-outline-variant bg-surface">
              <button className="flex-1 py-4 font-label-md text-label-md text-secondary border-b-2 border-secondary bg-secondary/5">All</button>
              <button className="flex-1 py-4 font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors">Unread</button>
            </div>
            
            {/* Search/Filter within List */}
            <div className="p-4 border-b border-outline-variant bg-surface">
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
                <input className="w-full pl-10 pr-4 py-2 bg-surface-container-high border-none rounded-lg text-body-md focus:ring-2 focus:ring-secondary/20 outline-none" placeholder="Search notifications..." type="text"/>
              </div>
            </div>
            
            {/* Scrollable List */}
            <div className="flex-1 overflow-y-auto">
              {loading ? (
                <div className="p-8 text-center text-on-surface-variant font-label-md">Loading notifications...</div>
              ) : notifications.length === 0 ? (
                <div className="p-8 text-center text-on-surface-variant font-label-md">No notifications found.</div>
              ) : (
                notifications.map(notification => (
                  <div 
                    key={notification.id}
                    className={`p-4 border-b border-outline-variant cursor-pointer transition-all group ${activeNotification === notification.id ? 'bg-secondary-fixed/30 border-l-4 border-l-secondary' : 'hover:bg-surface-container-highest'}`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="flex gap-4">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        notification.type === 'security' ? 'bg-error-container text-error' : 
                        'bg-secondary-fixed text-on-secondary-fixed-variant'
                      }`}>
                        <span className="material-symbols-outlined">{notification.type === 'security' ? 'security' : 'notifications'}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="font-label-md text-label-md text-on-surface truncate pr-2">{notification.title}</h3>
                          <span className="font-label-sm text-label-sm text-outline shrink-0">
                            {new Date(notification.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2 mb-2">{notification.content}</p>
                      </div>
                      {!notification.isRead && <div className="w-2 h-2 rounded-full bg-secondary shrink-0 mt-2"></div>}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
          
          {/* Right Column: Detail View */}
          <div className="md:col-span-7 flex flex-col bg-surface" id="detail-view">
            {activeNotification && notifications.find(n => n.id === activeNotification) ? (() => {
              const notif = notifications.find(n => n.id === activeNotification)!;
              return (
                <>
                  {/* Detail Header */}
                  <div className="p-8 border-b border-outline-variant flex justify-between items-start">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        notif.type === 'security' ? 'bg-error-container text-error' : 'bg-secondary-fixed text-secondary'
                      }`}>
                        <span className="material-symbols-outlined text-[32px]">{notif.type === 'security' ? 'security' : 'notifications'}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          {notif.type === 'security' && (
                            <span className="px-2 py-0.5 bg-error-container text-on-error-container font-label-sm text-label-sm rounded">High Priority</span>
                          )}
                          <span className="font-label-sm text-label-sm text-outline">Ref: {notif.id.substring(0, 8).toUpperCase()}</span>
                        </div>
                        <h2 className="font-headline-md text-headline-md text-primary">{notif.title}</h2>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-colors">
                        <span className="material-symbols-outlined">delete</span>
                      </button>
                    </div>
                  </div>
                  
                  {/* Detail Content */}
                  <div className="flex-1 p-8 overflow-y-auto">
                    <div className="max-w-[600px]">
                      <div className="mb-8">
                        <p className="font-label-md text-label-md text-on-surface mb-2">Timestamp: <span className="font-normal text-on-surface-variant">{new Date(notif.createdAt).toLocaleString()}</span></p>
                        <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                          {notif.content}
                        </p>
                      </div>
                      
                      {notif.type === 'security' && (
                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                          <button className="bg-primary text-on-primary px-6 py-3 font-label-md text-label-md rounded-lg flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                            <span className="material-symbols-outlined">verified_user</span>
                            Acknowledge Warning
                          </button>
                          <Link to="/voter/security" className="border border-error text-error px-6 py-3 font-label-md text-label-md rounded-lg flex items-center justify-center gap-2 hover:bg-error/5 transition-colors">
                            <span className="material-symbols-outlined">lock_reset</span>
                            Review Security Settings
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                </>
              );
            })() : (
              <div className="flex-1 flex items-center justify-center text-on-surface-variant font-label-md">
                Select a notification to view details
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-low border-t border-outline-variant mt-8">
        <div className="flex flex-col md:flex-row justify-between items-center px-4 md:px-10 py-4 w-full max-w-[1440px] mx-auto gap-4">
          <div className="text-center md:text-left">
            <div className="font-label-md text-label-md font-bold text-on-surface mb-1">VOTEKINETIC</div>
            <p className="font-label-sm text-label-sm text-on-surface-variant max-w-[400px]">© 2024 VOTEKINETIC Institutional Voting Systems.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-secondary hover:underline transition-all" href="#">Security Protocol</a>
            <a className="font-label-sm text-label-sm text-on-surface-variant hover:text-secondary hover:underline transition-all" href="#">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
