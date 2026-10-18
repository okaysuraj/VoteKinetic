import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { broadcastApi } from '../../api/notifications';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Send, Radio, Users, History, ShieldAlert } from 'lucide-react';

export const AdminBroadcastCreation: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [recipientType, setRecipientType] = useState('All Accredited Electors');
  const [urgency, setUrgency] = useState<'standard' | 'high'>('standard');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');

  const handleDispatch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim() || !user) return;
    setIsSending(true);
    setError('');
    try {
      await broadcastApi.create(user, {
        title: subject,
        content: body,
        type: urgency === 'high' ? 'ALERT' : 'ANNOUNCEMENT',
        audience: recipientType,
        channels: ['in-app', 'email']
      });
      navigate('/admin/broadcasts');
    } catch (err: any) {
      setError(err?.error || err?.message || 'Failed to dispatch broadcast notice.');
      setIsSending(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/dashboard"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Admin Console</span>
          </Link>
          <Link
            to="/admin/broadcasts"
            className="font-mono text-xs font-bold text-ink hover:underline flex items-center gap-1 uppercase"
          >
            <History size={13} />
            <span>[DISPATCH ARCHIVE]</span>
          </Link>
        </div>

        {/* Form Card */}
        <CivicCard
          headerPrefix="// CIVIC DISPATCH TRANSMISSION"
          title="COMPOSE ELECTORATE BROADCAST"
          shadow="lg"
        >
          <form onSubmit={handleDispatch} className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Official Public Notice
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Transmit a cryptographically signed broadcast notice to accredited citizens and observers.
                </p>
              </div>
              <StatusStamp status="active" label="TRANSMITTER READY" />
            </div>

            {/* Target Audience & Urgency */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                  <Users size={13} /> Target Recipient Audience *
                </label>
                <select
                  value={recipientType}
                  onChange={(e) => setRecipientType(e.target.value)}
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                >
                  <option>All Accredited Electors (Entire Jurisdiction)</option>
                  <option>District 04 Electors (Metropolitan Precinct)</option>
                  <option>Accredited Observers & Judicial Auditors</option>
                  <option>Electoral Board Trustees Only</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                  <Radio size={13} /> Dispatch Urgency Level *
                </label>
                <select
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value as any)}
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                >
                  <option value="standard">Standard Civic Dispatch</option>
                  <option value="high">High Urgency Bulletin (SMS + In-App Banner)</option>
                </select>
              </div>
            </div>

            {/* Subject */}
            <div className="space-y-1.5">
              <label className="font-mono text-xs font-bold text-ink uppercase">
                Official Broadcast Subject Line *
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Genesis Polling Window Activation Notice"
                className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
              />
            </div>

            {/* Body */}
            <div className="space-y-1.5">
              <label className="font-mono text-xs font-bold text-ink uppercase">
                Statutory Notice Body Text *
              </label>
              <textarea
                rows={5}
                required
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Official message text to be displayed across citizen voter consoles..."
                className="w-full bg-canvas border-2 border-ink p-2.5 font-sans text-xs text-ink focus:outline-none focus:bg-paper resize-none"
              />
            </div>

            {/* Signature Safeguard */}
            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldAlert size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">Administrative Key Stamping</span>
                <p className="font-sans text-ink-secondary">
                  This broadcast will be timestamped and signed with your active administrative session credentials. Dispatches are logged to the permanent audit ledger.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/dashboard')}
                icon={<ArrowLeft size={16} />}
              >
                CANCEL
              </BrutalistButton>
              <BrutalistButton
                type="submit"
                variant="primary"
                disabled={isSending}
                icon={<Send size={16} />}
              >
                {isSending ? 'SIGNING & DISPATCHING...' : 'DISPATCH OFFICIAL BROADCAST'}
              </BrutalistButton>
            </div>
          </form>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
