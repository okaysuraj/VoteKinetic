import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { electionApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, UserPlus, Key, Mail, MapPin, ShieldCheck } from 'lucide-react';

export const ManualAddVoter: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [district, setDistrict] = useState('');
  const [idHash, setIdHash] = useState('');
  const [elections, setElections] = useState<any[]>([]);
  const [selectedElectionId, setSelectedElectionId] = useState(searchParams.get('electionId') || '');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      electionApi.listAll(user)
        .then(res => {
          const list = res.elections || [];
          setElections(list);
          if (!selectedElectionId && list.length > 0) {
            setSelectedElectionId(list[0].id);
          }
        })
        .catch(err => console.error('Failed to load elections', err));
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!selectedElectionId) {
      setError('Please select an election for voter accreditation.');
      return;
    }
    setIsSubmitting(true);
    setError('');
    try {
      await adminApi.addVoter(user, selectedElectionId, email);
      navigate('/admin/voters');
    } catch (err: any) {
      setError(err?.error || err?.message || 'Failed to add voter.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/voters"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Voter Registry</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted">ENTRY:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">MANUAL CITIZEN PROVISIONING</span>
          </div>
        </div>

        {/* Form Card */}
        <CivicCard
          headerPrefix="// INDIVIDUAL ENROLLMENT"
          title="MANUAL VOTER ENROLLMENT"
          shadow="lg"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Citizen Accreditation
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Issue cryptographic credentials for an individual verified citizen into the municipal electorate roll.
                </p>
              </div>
              <StatusStamp status="active" label="PROVISIONING OPEN" />
            </div>

            {/* Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase">
                  Full Legal Citizen Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                  <Mail size={13} /> Official Elector Email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="s.jenkins@state.gov"
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                />
              </div>
            </div>

            {/* District & ID Hash */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                  <MapPin size={13} /> Assigned Voting Precinct / District *
                </label>
                <input
                  type="text"
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="e.g. District 04 - Metropolitan"
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                  <Key size={13} /> National ID / Passport Salted Digest
                </label>
                <input
                  type="text"
                  value={idHash}
                  onChange={(e) => setIdHash(e.target.value)}
                  placeholder="0x9f82...110a (Auto-generated if empty)"
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs text-ink focus:outline-none focus:bg-paper"
                />
              </div>
            </div>

            {/* Cryptographic Security Note */}
            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldCheck size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">Ed25519 Ephemeral Key Issuance</span>
                <p className="font-sans text-ink-secondary">
                  Upon clicking <strong>ENROLL & ISSUE CREDENTIALS</strong>, a temporary activation voucher containing the encrypted enrollment key will be dispatched to the verified email address.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/voters')}
                icon={<ArrowLeft size={16} />}
              >
                CANCEL
              </BrutalistButton>
              <BrutalistButton
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                icon={<UserPlus size={16} />}
              >
                {isSubmitting ? 'ISSUING CREDENTIALS...' : 'ENROLL & ISSUE CREDENTIALS'}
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
