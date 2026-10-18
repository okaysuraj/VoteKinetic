import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';

import { ArrowLeft, Ban, AlertTriangle } from 'lucide-react';

export const BlockVoterConfirmation: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [reason, setReason] = useState('precinct_transfer');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const handleConfirmBlock = async () => {
    if (!user || !id) return;
    setIsProcessing(true);
    setError('');
    try {
      await adminApi.blockVoter(user, id, reason);
      navigate('/admin/voters');
    } catch (err: any) {
      setError(err?.error || err?.message || 'Failed to block voter.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-xl mx-auto px-4 md:px-8 py-12 w-full flex-grow flex items-center justify-center">
        <CivicCard
          headerPrefix="// IMMUTABLE REVOCATION PROTOCOL"
          title="DISQUALIFY ROSTER ACCREDITATION"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-wire-hairline pb-4">
              <div className="w-12 h-12 border-2 border-ink bg-red-600 text-paper flex items-center justify-center flex-shrink-0">
                <Ban size={24} />
              </div>
              <div>
                <h2 className="font-display font-extrabold text-xl text-ink uppercase">
                  Restrict Voter Credentials
                </h2>
                <p className="font-mono text-xs text-ink-secondary mt-0.5">
                  TARGET ELECTOR: <span className="font-bold text-ink">#{id || 'VK-4511-Y'}</span>
                </p>
              </div>
            </div>

            <div className="bg-red-50 border-2 border-red-600 p-4 space-y-2 text-xs text-red-950">
              <div className="flex items-center gap-2 font-mono font-bold uppercase text-red-900">
                <AlertTriangle size={15} />
                Cryptographic Revocation Finality
              </div>
              <p className="font-sans leading-relaxed">
                Revoking credentials will immediately invalidate active blinded session tokens, revoke cryptographic enclave signature authority, and publish a disqualification attestation to ledger validator nodes.
              </p>
            </div>

            {/* Reason Selection */}
            <div className="space-y-2">
              <label className="font-mono text-xs font-bold text-ink uppercase">
                Statutory Justification for Disqualification
              </label>
              <select
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
              >
                <option value="precinct_transfer">Precinct Jurisdiction Relocation</option>
                <option value="duplicate_credential">Duplicate Identity Record Detected</option>
                <option value="judicial_order">Judicial Invalidation Order</option>
                <option value="deceased_record">Official Vital Statistics Inscription</option>
                <option value="voluntary_purge">Citizen Voluntary Withdrawal</option>
              </select>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/voters')}
                icon={<ArrowLeft size={16} />}
              >
                ABORT & RETURN
              </BrutalistButton>
              <BrutalistButton
                type="button"
                variant="primary"
                disabled={isProcessing}
                onClick={handleConfirmBlock}
                icon={<Ban size={16} />}
              >
                {isProcessing ? 'REVOKING KEYPAIR...' : 'CONFIRM & REVOKE CREDENTIALS'}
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
