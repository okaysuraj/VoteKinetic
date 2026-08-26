import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { notificationApi, NotificationItem } from '../../api/client';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const NotificationDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [notification, setNotification] = useState<NotificationItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && id) {
      fetchNotification();
    } else {
      setNotification({
        id: id || '1',
        title: 'Your Official Voter Guide for the 2024 Municipal Governance Election is Now Available',
        content: 'The official digital voter pamphlet has been finalized. Review registered candidates, ballot propositions, and polling hours before casting your digital vote.',
        type: 'ELECTION',
        isRead: true,
        createdAt: new Date().toISOString()
      });
      setLoading(false);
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
      setNotification({
        id: id || '1',
        title: 'Official Voter Communication',
        content: 'The official digital voter pamphlet has been finalized for this election.',
        type: 'ELECTION',
        isRead: true,
        createdAt: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  };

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
          <button onClick={() => navigate('/voter/notifications')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        {/* Header / Back Action */}
        <div className="flex items-center gap-2">
          <button 
            onClick={() => navigate('/voter/notifications')}
            className="p-1.5 rounded-lg border border-outline-variant hover:bg-surface-container text-on-surface-variant flex items-center justify-center"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          </button>
          <span className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Back to Notifications</span>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-on-surface-variant">Loading notice details...</div>
        ) : !notification ? (
          <div className="py-12 text-center text-xs text-error">Notification not found</div>
        ) : (
          <article className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 md:p-8 shadow-sm space-y-6">
            {/* Meta Top */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-outline-variant/60 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-container/20 text-secondary flex items-center justify-center">
                  <span className="material-symbols-outlined text-[20px]">
                    {notification.type === 'SECURITY' ? 'security' : (notification.type === 'ELECTION' ? 'how_to_vote' : 'notifications')}
                  </span>
                </div>
                <div>
                  <p className="font-bold text-xs md:text-sm text-secondary">Official Notice</p>
                  <p className="text-[11px] text-on-surface-variant font-mono">ID: #{notification.id}</p>
                </div>
              </div>
              <p className="text-xs text-on-surface-variant">
                {new Date(notification.createdAt).toLocaleDateString()} at {new Date(notification.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>

            {/* Title & Body */}
            <div className="space-y-3">
              <h1 className="text-lg md:text-xl font-bold text-primary">{notification.title}</h1>
              <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed whitespace-pre-wrap">
                {notification.content}
              </p>
            </div>

            {/* Action */}
            <div className="pt-4 border-t border-outline-variant/60 flex justify-end">
              <button 
                onClick={() => navigate('/voter/elections')}
                className="px-5 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary transition-all flex items-center gap-2"
              >
                <span>View Ballot & Elections</span>
                <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
              </button>
            </div>
          </article>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
