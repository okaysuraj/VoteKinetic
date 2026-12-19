import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, Save, Image, FileText, Eye, AlertCircle } from 'lucide-react';

export const EditCandidate: React.FC = () => {
  const navigate = useNavigate();
  const { id, candidateId } = useParams<{ id?: string; candidateId: string }>();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const [electionId, setElectionId] = useState(id || searchParams.get('electionId') || '');
  const [displayName, setDisplayName] = useState('');
  const [bio, setBio] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    const loadCandidate = async () => {
      if (!user || !candidateId) {
        setLoading(false);
        return;
      }
      setLoading(true);
      setError('');
      try {
        if (electionId) {
          const detail = await electionApi.getById(user, electionId);
          const match = detail.election.candidates.find((c) => c.id === candidateId);
          if (match && active) {
            setDisplayName(match.name || '');
            setBio(match.bio || '');
            setImageUrl(match.imageUrl || '');
            setLoading(false);
            return;
          }
        }
        const all = await electionApi.listAll(user);
        for (const el of all.elections || []) {
          const detail = await electionApi.getById(user, el.id);
          const match = detail.election.candidates.find((c) => c.id === candidateId);
          if (match) {
            if (active) {
              setElectionId(el.id);
              setDisplayName(match.name || '');
              setBio(match.bio || '');
              setImageUrl(match.imageUrl || '');
            }
            return;
          }
        }
        if (active) setError('Candidate not found.');
      } catch (err: any) {
        if (active) setError(err?.message || 'Failed to load candidate.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadCandidate();
    return () => {
      active = false;
    };
  }, [user, candidateId]);

  const handleCommit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !electionId || !candidateId) {
      setError('Missing election or candidate identifier.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      await electionApi.updateCandidate(user, electionId, candidateId, {
        name: displayName.trim(),
        bio: bio.trim(),
        imageUrl: imageUrl.trim() || undefined,
      });
      navigate(`/admin/elections/${electionId}/candidates`);
    } catch (err: any) {
      setError(err?.error || err?.message || 'Failed to update candidate.');
    } finally {
      setSubmitting(false);
    }
  };

  const initials = (displayName.trim() || '?')
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to={electionId ? `/admin/elections/${electionId}/candidates` : '/admin/candidates'}
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Election Slate</span>
          </Link>
          <span className="bg-ink text-paper px-2 py-0.5 font-mono text-xs font-bold">
            #{candidateId ? candidateId.slice(0, 8) : 'N/A'}
          </span>
        </div>

        <CivicCard
          headerPrefix="// DOSSIER REVISION"
          title="UPDATE CANDIDATE DOSSIER"
          shadow="lg"
        >
          {loading ? (
            <div className="py-10 text-center font-mono text-xs text-ink-muted">Loading candidate record...</div>
          ) : (
            <form onSubmit={handleCommit} className="space-y-6">
              <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                    Candidate Profile Details
                  </h2>
                  <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                    Update candidate metadata stored in the database.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <StatusStamp status="verified" label="LIVE RECORD" />
                  {candidateId && (
                    <BrutalistButton
                      type="button"
                      variant="outline"
                      onClick={() =>
                        navigate(
                          `/admin/candidates/${candidateId}/preview${electionId ? `?electionId=${encodeURIComponent(electionId)}` : ''}`
                        )
                      }
                      icon={<Eye size={13} />}
                    >
                      PREVIEW
                    </BrutalistButton>
                  )}
                </div>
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
                    alt={displayName}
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
                <label className="font-mono text-xs font-bold text-ink uppercase flex items-center gap-1">
                  <FileText size={13} /> Official Platform Manifesto / Bio
                </label>
                <textarea
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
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
                  DISCARD CHANGES
                </BrutalistButton>
                <BrutalistButton
                  type="submit"
                  variant="primary"
                  disabled={submitting || !electionId}
                  icon={<Save size={16} />}
                >
                  {submitting ? 'SAVING...' : 'SAVE CANDIDATE PROFILE'}
                </BrutalistButton>
              </div>
            </form>
          )}
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
