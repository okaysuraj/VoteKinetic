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
import { ArrowLeft, UserPlus, Image, FileText, AlertCircle } from 'lucide-react';

export const AddCandidate: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [fullName, setFullName] = useState('');
  const [party, setParty] = useState('');
  const [position, setPosition] = useState('');
  const [bio, setBio] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const initials = (fullName.trim() || '?')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    if (!id) {
      setError('Please open this page from a specific election to add a candidate.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const bioParts = [party ? `[${party.trim()}]` : '', position ? `${position.trim()} —` : '', bio.trim()]
        .filter(Boolean)
        .join(' ');
      await electionApi.addCandidate(user, id, {
        name: fullName.trim(),
        bio: bioParts,
        imageUrl: imageUrl.trim() || undefined,
      });
      navigate(`/admin/elections/${id}/candidates`);
    } catch (err: any) {
      setError(err?.error || err?.message || 'Failed to register candidate.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to={id ? `/admin/elections/${id}/candidates` : '/admin/candidates'}
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Election Slate</span>
          </Link>
          <span className="bg-ink text-paper px-2 py-0.5 font-mono text-xs font-bold">
            #{id ? id.slice(0, 8) : 'SELECT ELECTION'}
          </span>
        </div>

        <CivicCard
          headerPrefix="// NOMINATION ENROLLMENT"
          title="REGISTER OFFICIAL CANDIDATE"
          shadow="lg"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  Candidate Dossier Registration
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Inscribe a new candidate onto the official electoral ballot slate.
                </p>
              </div>
              <StatusStamp status="active" label="ENROLLMENT OPEN" />
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-600 p-3 flex items-start gap-2 text-xs text-red-900">
                <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
                <span className="font-mono font-bold">{error}</span>
              </div>
            )}

            <div className="border-2 border-ink p-4 bg-paper flex flex-col sm:flex-row items-center gap-4">
              {imageUrl.trim() ? (
                <img
                  src={imageUrl}
                  alt="Portrait Preview"
                  className="w-20 h-20 border-2 border-ink object-cover flex-shrink-0"
                />
              ) : (
                <div className="w-20 h-20 border-2 border-ink bg-ink text-paper flex items-center justify-center font-display font-black text-2xl flex-shrink-0">
                  {initials}
                </div>
              )}
              <div className="space-y-1.5 flex-grow w-full">
                <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                  <Image size={13} /> Official Photo Portrait URI (Optional)
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://example.org/portrait.png"
                  className="w-full bg-canvas border-2 border-ink p-2 font-mono text-xs text-ink focus:outline-none focus:bg-paper"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase">
                  Full Certified Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Candidate Name"
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-mono text-xs font-bold text-ink uppercase">
                  Party / Civic Affiliation
                </label>
                <input
                  type="text"
                  value={party}
                  onChange={(e) => setParty(e.target.value)}
                  placeholder="e.g. Independent"
                  className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-xs font-bold text-ink uppercase">
                Contested Office / Seat
              </label>
              <input
                type="text"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                placeholder="e.g. Board Representative"
                className="w-full bg-canvas border-2 border-ink p-2.5 font-mono text-xs font-bold text-ink focus:outline-none focus:bg-paper"
              />
            </div>

            <div className="space-y-1.5">
              <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                <FileText size={13} /> Official Platform Manifesto / Summary
              </label>
              <textarea
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Key priorities and biographical summary..."
                className="w-full bg-canvas border-2 border-ink p-2.5 font-sans text-xs text-ink focus:outline-none focus:bg-paper resize-none"
              />
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
                icon={<ArrowLeft size={16} />}
                disabled={submitting}
              >
                CANCEL
              </BrutalistButton>
              <BrutalistButton
                type="submit"
                variant="primary"
                disabled={submitting || !id}
                icon={<UserPlus size={16} />}
              >
                {submitting ? 'ENROLLING...' : 'ENROLL CANDIDATE TO BALLOT'}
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
