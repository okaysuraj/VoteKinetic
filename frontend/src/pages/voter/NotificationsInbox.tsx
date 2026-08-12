import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { notificationApi, NotificationItem } from '../../api/client';
import { Link } from 'react-router-dom';

export const NotificationsInbox = () => {
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState('All');
  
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
    } catch (err) {
      console.error('Failed to load notifications', err);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id: string) => {
    if (!user) return;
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

  const markAllAsRead = async () => {
    if (!user) return;
    try {
      await notificationApi.markAllRead(user);
      setNotifications(notifications.map(n => ({ ...n, isRead: true })));
    } catch (err) {
      console.error('Failed to mark all as read', err);
    }
  };

  return (
    <div className="bg-[#f9f9fc] text-[#1a1c1e] min-h-screen flex flex-col font-sans pb-16 md:pb-0">
      
      {/* TopAppBar */}
      <header className="w-full top-0 sticky z-50 bg-white border-b border-outline-variant shadow-sm">
        <div className="flex justify-between items-center px-4 md:px-10 py-4 max-w-[1200px] mx-auto">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[28px]">verified_user</span>
            <span className="text-xl font-bold tracking-tight text-primary">VOTEKINETIC</span>
          </div>
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-8 items-center">
              <Link to="/voter/dashboard" className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">Dashboard</Link>
              <Link to="/voter/elections" className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">Elections</Link>
              <Link to="/voter/profile" className="text-sm font-bold text-on-surface-variant hover:text-primary transition-colors">Profile</Link>
              <Link to="/voter/notifications/inbox" className="text-sm font-bold text-primary border-b-2 border-primary py-1 relative">
                Inbox
                {notifications.some(n => !n.isRead) && (
                  <span className="absolute -top-1 -right-3 w-2 h-2 bg-secondary rounded-full"></span>
                )}
              </Link>
            </nav>
            <div className="w-8 h-8 rounded-full bg-[#f0f0f3] flex items-center justify-center relative cursor-pointer md:hidden">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">notifications</span>
              {notifications.some(n => !n.isRead) && (
                <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-secondary rounded-full border-2 border-white"></div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow w-full max-w-[800px] mx-auto px-4 py-8 md:py-12">
        
        {/* Header & Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2 tracking-tight">System Inbox</h1>
            <p className="text-sm font-medium text-on-surface-variant">Secure alerts, confirmations, and institutional notices.</p>
          </div>
          <button 
            className="text-secondary font-bold text-sm flex items-center gap-2 hover:bg-[#f0f0f3] px-3 py-2 rounded-lg transition-colors w-fit"
            onClick={markAllAsRead}
          >
            <span className="material-symbols-outlined text-[18px]">done_all</span>
            Mark all as read
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-2 sm:gap-3 mb-8 overflow-x-auto no-scrollbar pb-2">
          {['All', 'Unread', 'security', 'info'].map(filter => (
            <button
              key={filter}
              className={`px-4 md:px-5 py-2 md:py-2.5 rounded-full font-bold text-xs md:text-sm transition-all whitespace-nowrap active:scale-95 capitalize ${
                activeFilter === filter 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'bg-white border border-outline-variant text-on-surface-variant hover:bg-[#f0f0f3]'
              }`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          
          {loading ? (
             <div className="py-20 text-center text-on-surface-variant font-bold">Loading...</div>
          ) : notifications.filter(n => activeFilter === 'All' || (activeFilter === 'Unread' && !n.isRead) || activeFilter === n.type).length === 0 ? (
            /* Empty State */
            <div className="flex flex-col items-center justify-center py-20 text-center animate-[fade-in_0.3s_ease-out]">
              <span className="material-symbols-outlined text-6xl text-[#e2e2e5] mb-4">mail_outline</span>
              <h3 className="text-xl font-bold text-[#1a1c1e] mb-2">All caught up!</h3>
              <p className="text-sm font-medium text-on-surface-variant max-w-xs mx-auto leading-relaxed">
                There are no new notifications at this time. We'll alert you when something important happens.
              </p>
            </div>
          ) : (
            notifications.filter(n => activeFilter === 'All' || (activeFilter === 'Unread' && !n.isRead) || activeFilter === n.type).map(notification => (
              
              <div 
                key={notification.id}
                className={`group relative bg-white border border-outline-variant p-4 md:p-5 rounded-xl hover:shadow-md transition-all cursor-pointer ${!notification.isRead ? 'border-l-4 border-l-secondary bg-[#fff7ed]' : 'hover:bg-[#f9f9fc]'}`}
                onClick={() => markAsRead(notification.id)}
              >
                <div className="flex gap-4 md:gap-5">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${!notification.isRead ? 'bg-[#dbeafe] text-[#1d4ed8]' : 'bg-[#f0f0f3] text-[#4b5563]'}`}>
                    <span className="material-symbols-outlined text-[24px]">{notification.type === 'security' ? 'security' : 'notifications'}</span>
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-1 gap-2">
                      <h3 className={`text-base md:text-lg text-[#1a1c1e] ${!notification.isRead ? 'font-bold' : 'font-semibold'}`}>
                        {notification.title}
                      </h3>
                      <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest whitespace-nowrap mt-1">
                        {new Date(notification.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <p className={`text-sm md:text-base leading-relaxed ${!notification.isRead ? 'text-[#1a1c1e] font-medium' : 'text-on-surface-variant font-normal'}`}>
                      {notification.content}
                    </p>
                    
                    {notification.type === 'security' && (
                      <div className="mt-4">
                        <Link to="/voter/security" className="inline-block bg-white border border-outline-variant px-4 py-2 rounded-lg font-bold text-sm text-error hover:bg-[#f9f9fc] transition-colors shadow-sm active:scale-95">
                          Review Security
                        </Link>
                      </div>
                    )}
                  </div>
                  
                  {!notification.isRead && (
                    <div className="w-2.5 h-2.5 bg-secondary rounded-full mt-2 shrink-0 shadow-sm animate-pulse"></div>
                  )}
                </div>
              </div>
            ))
          )}

        </div>

      </main>

      {/* BottomNavBar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-16 px-4 bg-white border-t border-outline-variant shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] pb-safe">
        <a href="#" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors flex-1 h-full active:scale-95">
          <span className="material-symbols-outlined">dashboard</span>
          <span className="text-[10px] font-bold mt-1">Dashboard</span>
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors flex-1 h-full active:scale-95">
          <span className="material-symbols-outlined">ballot</span>
          <span className="text-[10px] font-bold mt-1">Elections</span>
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors flex-1 h-full active:scale-95">
          <span className="material-symbols-outlined">analytics</span>
          <span className="text-[10px] font-bold mt-1">Results</span>
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-on-surface-variant hover:text-primary transition-colors flex-1 h-full active:scale-95">
          <span className="material-symbols-outlined">verified_user</span>
          <span className="text-[10px] font-bold mt-1">Audit</span>
        </a>
        <a href="#" className="flex flex-col items-center justify-center text-secondary font-bold hover:text-secondary-dark transition-colors flex-1 h-full active:scale-95 relative">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>mail</span>
          <span className="text-[10px] font-bold mt-1">Inbox</span>
          {notifications.some((n: any) => n.unread) && (
            <span className="absolute top-2 right-1/4 w-2 h-2 bg-secondary rounded-full border border-white"></span>
          )}
        </a>
      </nav>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
};
