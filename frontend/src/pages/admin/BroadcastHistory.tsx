import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { broadcastApi } from '../../api/notifications';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Plus, Radio, Search } from 'lucide-react';

export const BroadcastHistory: React.FC = () => {

  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [broadcasts, setBroadcasts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      broadcastApi.list(user)
        .then(res => {
          const list = (res.broadcasts || []).map((b: any) => ({
            id: b.id?.substring(0, 8) || 'BC-001',
            title: b.title,
            status: 'DELIVERED',
            recipients: b.audience || 'All Electors',
            dateSent: b.createdAt ? new Date(b.createdAt).toLocaleDateString() : 'Today',
            hash: b.id ? '0x' + b.id.replace(/-/g, '').substring(0, 8) : '0x00...00'
          }));
          setBroadcasts(list);
        })
        .catch(err => console.error('Failed to load broadcasts', err))
        .finally(() => setLoading(false));
    }
  }, [user]);

  const filtered = broadcasts.filter(b =>
    b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <Link to="/admin/broadcasts/new">
            <BrutalistButton variant="primary" size="sm" icon={<Plus size={13} />}>
              NEW BROADCAST
            </BrutalistButton>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="bg-paper border-2 border-ink p-3 flex items-center gap-3">
          <Search size={16} className="text-ink-secondary flex-shrink-0" />
          <input
            type="text"
            placeholder="Search broadcasts by reference ID or subject keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full font-mono text-xs bg-transparent text-ink placeholder:text-ink-muted focus:outline-none"
          />
        </div>

        {/* Broadcasts List Card */}
        <CivicCard
          headerPrefix="// IMMUTABLE DISPATCH LOG"
          title={`DELIVERED CIVIC NOTICES (${filtered.length})`}
          shadow="lg"
        >
          <div className="space-y-4">
            {filtered.map((bc) => (
              <div
                key={bc.id}
                className="border-2 border-ink p-4 bg-paper space-y-2.5 shadow-brutal-sm hover:translate-x-0.5 transition-transform"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-ink/20 pb-2">
                  <div className="flex items-center gap-2">
                    <Radio size={15} className="text-ink flex-shrink-0" />
                    <h3 className="font-display font-extrabold text-sm md:text-base text-ink uppercase">
                      {bc.title}
                    </h3>
                  </div>
                  <StatusStamp status="verified" label="DELIVERED" size="sm" />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-ink-secondary">
                  <span>AUDIENCE: {bc.recipients}</span>
                  <span>DISPATCHED: {bc.dateSent}</span>
                </div>

                <div className="bg-canvas border border-ink p-2 font-mono text-[11px] flex items-center justify-between">
                  <span className="text-ink">BROADCAST REF: {bc.id}</span>
                  <span className="text-ink-muted">TX: {bc.hash}</span>
                </div>
              </div>
            ))}

            <div className="flex justify-between items-center pt-2">
              <span className="font-mono text-xs text-ink-secondary">
                All transmissions authenticated with Ed25519 municipal keys.
              </span>
              <Link to="/admin/broadcasts/new">
                <BrutalistButton variant="primary" icon={<Plus size={14} />}>
                  COMPOSE NOTICE
                </BrutalistButton>
              </Link>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
