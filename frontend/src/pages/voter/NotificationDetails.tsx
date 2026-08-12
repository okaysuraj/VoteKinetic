import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { notificationApi, NotificationItem } from '../../api/client';

export const NotificationDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [notification, setNotification] = useState<NotificationItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && id) {
      fetchNotification();
    }
  }, [user, id]);

  const fetchNotification = async () => {
    try {
      const data = await notificationApi.getById(user!, id!);
      setNotification(data.notification);
      if (!data.notification.isRead) {
        await notificationApi.markRead(user!, id!);
      }
    } catch (err) {
      console.error('Failed to load notification details', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-background flex items-center justify-center font-label-md text-on-surface-variant">Loading details...</div>;
  }

  if (!notification) {
    return <div className="min-h-screen bg-background flex items-center justify-center font-label-md text-error">Notification not found.</div>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="bg-surface border-b border-outline-variant sticky top-0 z-50">
        <div className="max-w-[1440px] mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/voter/notifications')}>
            <span className="material-symbols-outlined text-on-surface-variant">arrow_back</span>
            <span className="font-label-md text-on-surface font-bold hidden md:block">Back to Inbox</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">shield</span>
            <span className="font-headline-md text-primary font-bold tracking-tight">VOTEKINETIC</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-surface-container transition-colors" onClick={() => navigate('/voter/profile')}>
              <span className="material-symbols-outlined text-on-surface-variant">account_circle</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[800px] mx-auto w-full px-4 md:px-8 py-8 flex-grow pb-24 md:pb-8">
        <article className="bg-surface border border-outline-variant rounded-xl p-6 md:p-10 shadow-sm relative">
          
          <div className="absolute right-6 top-6 opacity-5 hidden md:block pointer-events-none">
            <span className="material-symbols-outlined text-[120px]">{notification.type === 'security' ? 'security' : 'notifications'}</span>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${notification.type === 'security' ? 'bg-error-container text-error' : 'bg-primary-container text-on-primary-container'}`}>
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{notification.type === 'security' ? 'security' : 'gavel'}</span>
              </div>
              <div>
                <p className="font-bold text-sm text-on-surface">System Message</p>
                <div className="flex items-center gap-1 text-secondary">
                  <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider">Official Comm</span>
                </div>
              </div>
            </div>
            <div className="text-left sm:text-right">
              <time className="text-sm font-bold text-on-surface block">{new Date(notification.createdAt).toLocaleDateString()}</time>
              <p className="text-xs text-on-surface-variant">{new Date(notification.createdAt).toLocaleTimeString()}</p>
            </div>
          </div>

          <div className="border-b border-outline-variant pb-6 mb-6">
            <h1 className="text-2xl md:text-3xl font-bold text-on-surface leading-tight">
              {notification.title}
            </h1>
          </div>

          <div className="space-y-6 text-on-surface-variant">
            <p className="leading-relaxed whitespace-pre-wrap">
              {notification.content}
            </p>

            {notification.type === 'security' && (
              <div className="bg-error-container/20 border-l-4 border-error p-6 my-8 rounded-r-lg">
                <p className="text-sm font-bold text-error mb-2 uppercase tracking-wider">Security Notice</p>
                <p className="text-on-surface italic font-medium">
                  "If this was not you, please secure your account immediately."
                </p>
                <button className="mt-4 h-10 px-6 bg-error text-white font-bold rounded-lg hover:opacity-90 transition-all shadow-sm" onClick={() => navigate('/voter/security')}>
                  Review Security Settings
                </button>
              </div>
            )}
            
            <p className="pt-6 border-t border-outline-variant mt-6 text-on-surface">
              Institutional Oversight Board,<br/>
              <strong className="text-primary">VOTEKINETIC Administration</strong>
            </p>
          </div>
        </article>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface border border-outline-variant rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer group">
            <div className="flex justify-between items-start mb-3">
              <span className="material-symbols-outlined text-primary bg-primary-container p-2 rounded-lg">security</span>
              <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">open_in_new</span>
            </div>
            <h4 className="font-bold text-on-surface mb-1">Security Whitepaper</h4>
            <p className="text-sm text-on-surface-variant">Review our end-to-end verifiable voting architecture.</p>
          </div>
          <div className="bg-surface border border-outline-variant rounded-xl p-6 hover:shadow-md transition-shadow cursor-pointer group">
            <div className="flex justify-between items-start mb-3">
              <span className="material-symbols-outlined text-secondary bg-secondary-container p-2 rounded-lg">support_agent</span>
              <span className="material-symbols-outlined text-outline-variant group-hover:text-primary transition-colors">open_in_new</span>
            </div>
            <h4 className="font-bold text-on-surface mb-1">Help Center</h4>
            <p className="text-sm text-on-surface-variant">Need assistance with your ballot? Contact a verification officer.</p>
          </div>
        </div>
      </main>
    </div>
  );
};
