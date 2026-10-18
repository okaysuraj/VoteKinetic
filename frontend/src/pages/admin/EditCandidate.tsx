import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Save, Image, FileText, Eye } from 'lucide-react';

export const EditCandidate: React.FC = () => {
  const navigate = useNavigate();
  const { id, candidateId } = useParams<{ id: string; candidateId: string }>();
  const { user } = useAuth();

  const [displayName, setDisplayName] = useState('Dr. Elena Sterling');
  const [party, setParty] = useState('Independent Civic Coalition');
  const [position, setPosition] = useState('City Council - District 4');
  const [bio, setBio] = useState('Promoting community investments, open municipal data, and transparent civic policies.');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleCommit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !id || !candidateId) return;
    setSubmitting(true);
    setError('');
    try {
      await electionApi.updateCandidate(user, id, candidateId, {
        name: displayName,
        bio: `${party ? `[${party}] ` : ''}${bio}`,
        imageUrl: imageUrl || undefined
      });
      navigate(-1);
    } catch (err: any) {
      setError(err?.error || err?.message || 'Failed to update candidate.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to={id ? `/admin/elections/${id}/edit` : '/admin/dashboard'}
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Election Slate</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted">CANDIDATE ID:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">#{candidateId || 'CAN-8492'}</span>
          </div>
        </div>

        {/* Edit Card */}
        <CivicCard
          headerPrefix="// DOSSIER REVISION"
          title="UPDATE CANDIDATE DOSSIER"
          shadow="lg"
        >
          <form onSubmit={handleCommit} className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Candidate Profile Details
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Revise certified information displayed on the official voter ranking interface.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <StatusStamp status="verified" label="ACCREDITED" />
                <BrutalistButton
                  type="button"
                  variant="outline"
                  onClick={() => navigate(`/admin/elections/${id || '1'}/candidates/${candidateId || '1'}/preview`)}
                  icon={<Eye size={13} />}
                >
                  PREVIEW
                </BrutalistButton>
              </div>
            </div>

            {/* Photo Preview & URL */}
            <div className="border-2 border-ink p-4 bg-paper flex flex-col sm:flex-row items-center gap-4">
              <img
                src={imageUrl}
                alt={displayName}
                className="w-20 h-20 border-2 border-ink object-cover flex-shrink-0"
              />
              <div className="space-y-1.5 flex-grow w-full">
                <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                  <Image size={13} /> Official Photo Portrait URI
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full bg-canvas border-2 border-ink p-2 font-mono text-xs text-ink focus:outline-none focus:bg-paper"
                />
              </div>
            </div>

            {/* Name and Party */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase">
                  Full Certified Name *
                </label>
                <input
                  type="text"
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase">
                  Party / Civic Affiliation *
                </label>
                <input
                  type="text"
                  required
                  value={party}
                  onChange={(e) => setParty(e.target.value)}
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                />
              </div>
            </div>

            {/* Position */}
            <div className="space-y-1.5">
              <label className="font-mono text-xs font-bold text-ink uppercase">
                Contested Office / Seat
              </label>
              <input
                type="text"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
              />
            </div>

            {/* Platform Manifesto */}
            <div className="space-y-1.5">
              <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                <FileText size={13} /> Official Platform Manifesto / Summary
              </label>
              <textarea
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full bg-canvas border-2 border-ink p-2.5 font-sans text-xs text-ink focus:outline-none focus:bg-paper resize-none"
              />
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
                icon={<ArrowLeft size={16} />}
              >
                DISCARD CHANGES
              </BrutalistButton>
              <BrutalistButton
                type="submit"
                variant="primary"
                icon={<Save size={16} />}
              >
                SAVE CANDIDATE PROFILE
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
