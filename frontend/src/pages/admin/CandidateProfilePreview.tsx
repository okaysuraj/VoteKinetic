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
import { ArrowLeft, AlertCircle, UserCheck } from 'lucide-react';

interface FoundCandidate {
  id: string;
  name: string;
  bio?: string;
  imageUrl?: string;
  electionId: string;
  electionTitle: string;
  electionStatus: string;
}

export const CandidateProfilePreview: React.FC = () => {
  const navigate = useNavigate();
  const { candidateId } = useParams<{ candidateId: string }>();
  const [searchParams] = useSearchParams();
  const electionIdParam = searchParams.get('electionId') || '';
  const { user } = useAuth();
  const [candidate, setCandidate] = useState<FoundCandidate | null>(null);
  const [loading, setLoading] = useState(true);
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
        if (electionIdParam) {
          const detail = await electionApi.getById(user, electionIdParam);
          const match = detail.election.candidates.find((c) => c.id === candidateId);
          if (match && active) {
            setCandidate({
              ...match,
              electionId: detail.election.id,
              electionTitle: detail.election.title,
              electionStatus: detail.election.status,
            });
            setLoading(false);
            return;
          }
        }

        const listRes = await electionApi.listAll(user);
        for (const el of listRes.elections || []) {
          const detail = await electionApi.getById(user, el.id);
          const match = detail.election.candidates.find((c) => c.id === candidateId);
          if (match) {
            if (active) {
              setCandidate({
                ...match,
                electionId: detail.election.id,
                electionTitle: detail.election.title,
                electionStatus: detail.election.status,
              });
            }
            return;
          }
        }

        if (active) setError('Candidate not found in any election.');
      } catch (err: any) {
        if (active) setError(err?.message || 'Failed to load candidate profile.');
      } finally {
        if (active) setLoading(false);
      }
    };
    loadCandidate();
    return () => {
      active = false;
    };
  }, [user, candidateId, electionIdParam]);

  const initials = (candidate?.name || '?')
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
            to={candidate ? `/admin/elections/${candidate.electionId}/candidates` : '/admin/candidates'}
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Candidate Registry</span>
          </Link>
          <span className="bg-ink text-paper px-2 py-0.5 font-mono text-xs font-bold">
            #{candidateId?.slice(0, 8) || 'N/A'}
          </span>
        </div>

        <CivicCard
          headerPrefix="// VOTER BALLOT PREVIEW"
          title="CERTIFIED CANDIDATE CARD"
          shadow="lg"
        >
          {loading ? (
            <div className="py-12 text-center font-mono text-xs text-ink-muted">Loading candidate profile...</div>
          ) : error || !candidate ? (
            <div className="bg-red-50 border-2 border-red-600 p-4 flex items-start gap-2 text-xs text-red-900">
              <AlertCircle size={16} className="text-red-600 shrink-0 mt-0.5" />
              <span className="font-mono font-bold">{error || 'Candidate not found.'}</span>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                    Ballot Card Rendering
                  </h2>
                  <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                    Preview of this candidate record from the live election database.
                  </p>
                </div>
                <StatusStamp status="verified" label={candidate.electionStatus} />
              </div>

              <div className="border-2 border-ink bg-paper p-5 space-y-5 shadow-brutal-sm">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
                  {candidate.imageUrl ? (
                    <img
                      src={candidate.imageUrl}
                      alt={candidate.name}
                      className="w-28 h-28 border-2 border-ink object-cover flex-shrink-0"
                    />
                  ) : (
                    <div className="w-28 h-28 border-2 border-ink bg-ink text-paper flex items-center justify-center font-display font-black text-3xl flex-shrink-0">
                      {initials}
                    </div>
                  )}
                  <div className="space-y-1.5 text-center sm:text-left flex-grow">
                    <div className="inline-block bg-ink text-paper font-mono text-[10px] font-bold px-2 py-0.5 uppercase">
                      {candidate.electionTitle}
                    </div>
                    <h3 className="font-display font-black text-2xl text-ink uppercase">
                      {candidate.name}
                    </h3>
                    <p className="font-mono text-[11px] text-ink-muted">
                      ID: {candidate.id}
                    </p>
                    <p className="font-sans text-xs text-ink-secondary leading-relaxed pt-1">
                      {candidate.bio || 'No biography provided for this candidate.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
                <BrutalistButton
                  type="button"
                  variant="outline"
                  onClick={() => navigate(-1)}
                  icon={<ArrowLeft size={16} />}
                >
                  BACK
                </BrutalistButton>
                <BrutalistButton
                  type="button"
                  variant="primary"
                  onClick={() => navigate(`/admin/candidates/${candidate.id}/edit?electionId=${encodeURIComponent(candidate.electionId)}`)}
                  icon={<UserCheck size={16} />}
                >
                  EDIT CANDIDATE
                </BrutalistButton>
              </div>
            </div>
          )}
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
