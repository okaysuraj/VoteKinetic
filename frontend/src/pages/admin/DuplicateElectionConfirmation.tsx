import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Copy, Files, CheckCircle2, ShieldCheck } from 'lucide-react';

export const DuplicateElectionConfirmation: React.FC = () => {
  const navigate = useNavigate();
  const [newTitle, setNewTitle] = useState('Copy of 2026 Sovereign Municipal Assembly');
  const [isCopying, setIsCopying] = useState(false);

  const handleDuplicate = () => {
    setIsCopying(true);
    setTimeout(() => {
      setIsCopying(false);
      navigate('/admin/dashboard');
    }, 1000);
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-xl mx-auto px-4 md:px-8 py-12 w-full flex-grow flex items-center justify-center">
        <CivicCard
          headerPrefix="// TEMPLATE REPLICATION PROTOCOL"
          title="DUPLICATE ELECTORAL MEASURE"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-wire-hairline pb-4">
              <div className="w-12 h-12 border-2 border-ink bg-paper text-ink flex items-center justify-center flex-shrink-0">
                <Copy size={24} />
              </div>
              <div>
                <h2 className="font-display font-extrabold text-xl text-ink uppercase">
                  Clone Ballot Template
                </h2>
                <p className="font-sans text-xs text-ink-secondary mt-0.5">
                  Replicate candidates, eligibility matrices, and zero-knowledge cipher configurations.
                </p>
              </div>
            </div>

            {/* Input */}
            <div className="space-y-1.5">
              <label className="font-mono text-xs font-bold text-ink uppercase">
                Replicated Measure Title *
              </label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
              />
            </div>

            {/* Informational Callout */}
            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldCheck size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">Clean Cryptographic State</span>
                <p className="font-sans text-ink-secondary">
                  The newly cloned instance will have fresh zero-knowledge proof seeds, an uncommitted ledger state, and a blank voter participation roll.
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
                type="button"
                variant="primary"
                disabled={isCopying}
                onClick={handleDuplicate}
                icon={<Copy size={16} />}
              >
                {isCopying ? 'CLONING TEMPLATE...' : 'CONFIRM & CLONE TEMPLATE'}
              </BrutalistButton>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
