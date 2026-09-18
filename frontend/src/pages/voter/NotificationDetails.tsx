import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { notificationApi, NotificationItem } from '../../api/client';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { Bell, ArrowLeft, Calendar, ShieldCheck, Vote } from 'lucide-react';

export const NotificationDetails: React.FC = () => {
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
        title: 'Official Voter Guide: 2026 Sovereign Governance Election',
        content: 'The official digital voter pamphlet has been finalized. Review registered candidates, ballot propositions, and cryptographic quorum rules before entering the voting booth.',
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
        title: 'Official Voter Guide: 2026 Sovereign Governance Election',
        content: 'The official digital voter pamphlet has been finalized. Review registered candidates, ballot propositions, and cryptographic quorum rules before entering the voting booth.',
        type: 'ELECTION',
        isRead: true,
        createdAt: new Date().toISOString()
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="flex-grow max-w-3xl w-full mx-auto px-4 md:px-8 py-10 md:py-14 flex flex-col gap-6">
        {/* Step Indicator Header */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3 font-mono text-xs">
          <span className="font-bold text-ink uppercase">
            CIVIC BROADCAST ID #{id || 'DISP-01'}
          </span>
          <StatusStamp status="verified" label="OFFICIAL DISPATCH" size="sm" />
        </div>

        {/* Dispatch Detail Card */}
        <CivicCard
          headerPrefix="// TRANSMISSION RECORD"
          title={notification?.type || 'SYSTEM ALERT'}
          shadow="lg"
          className="w-full"
        >
          <div className="space-y-6">
            <div className="border-b-2 border-ink pb-4 space-y-2">
              <h1 className="font-display font-extrabold text-2xl md:text-3xl uppercase text-ink">
                {notification?.title}
              </h1>
              <div className="flex items-center gap-4 font-mono text-xs text-ink-muted">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  {notification?.createdAt ? new Date(notification.createdAt).toLocaleString() : 'OCT 14, 2026'}
                </span>
                <span>ORIGIN: MUNICIPAL ELECTION REGISTRAR</span>
              </div>
            </div>

            <div className="font-sans text-sm text-ink-secondary leading-relaxed space-y-4">
              <p>{notification?.content}</p>
              <div className="p-4 bg-canvas border-2 border-ink font-mono text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-ink-muted">RECIPIENT CLEARANCE:</span>
                  <span className="font-bold text-ink">ACCREDITED VOTER</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-muted">DISPATCH CHANNEL:</span>
                  <span className="font-bold text-emerald-700">ENCRYPTED PUSH (ED25519)</span>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
              <BrutalistButton
                variant="primary"
                size="md"
                fullWidth
                onClick={() => navigate('/voter/elections')}
                icon={<Vote size={16} />}
              >
                OPEN ACTIVE BALLOTS
              </BrutalistButton>
              <BrutalistButton
                variant="outline"
                size="md"
                fullWidth
                onClick={() => navigate('/voter/notifications')}
                icon={<ArrowLeft size={16} />}
              >
                RETURN TO INBOX
              </BrutalistButton>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
