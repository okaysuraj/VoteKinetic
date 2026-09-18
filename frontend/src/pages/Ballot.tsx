import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { electionApi } from '../api/client';
import { CivicHeader } from '../components/CivicHeader';
import { CivicFooter } from '../components/CivicFooter';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { BrutalistButton } from '../components/ui/BrutalistButton';
import { StatusStamp } from '../components/ui/StatusStamp';
import { 
  CheckSquare, 
  Square, 
  ArrowRight, 
  ArrowLeft, 
  ShieldAlert, 
  Info, 
  FileText, 
  Check,
  Building2
} from 'lucide-react';

export const Ballot: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  const [selectedCandidate, setSelectedCandidate] = useState<any>(null);
  const [election, setElection] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && id) {
      electionApi.getById(user, id)
        .then(res => setElection(res.election))
        .catch(err => console.error('Failed to fetch election', err))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [id, user]);

  const defaultCandidates = [
    {
      id: 'c1',
      name: 'Dr. Julian Thorne',
      party: 'Constitutional Coalition',
      manifesto: 'Decentralized civic governance, zero-knowledge voter privacy, and transparent municipal budget allocation.',
      registrationNumber: 'REG-THORNE-01'
    },
    {
      id: 'c2',
      name: 'Helena Vane',
      party: 'Public Digital Alliance',
      manifesto: 'Civic infrastructure modernization, universal digital accreditation, and high-speed institutional consensus.',
      registrationNumber: 'REG-VANE-02'
    },
    {
      id: 'c3',
      name: 'Marcus Sterling',
      party: 'Institutional Integrity Front',
      manifesto: 'Strict multi-party cryptographic audits, threshold key management, and biometric key safeguards.',
      registrationNumber: 'REG-STERLING-03'
    },
    {
      id: 'c4',
      name: 'Aisha Okafor',
      party: 'Democracy Tech Union',
      manifesto: 'Open-source civic software, verifiable vote receipts, and community-led algorithmic governance.',
      registrationNumber: 'REG-OKAFOR-04'
    }
  ];

  const candidates = (election?.candidates && election.candidates.length > 0) ? election.candidates : defaultCandidates;

  const handleContinue = () => {
    if (selectedCandidate) {
      navigate(`/voter/review/${id || 'election-1'}`, { 
        state: { 
          candidate: selectedCandidate, 
          election: election || { title: '2026 Institutional General Assembly' } 
        } 
      });
    }
  };

  const handleCancel = () => {
    navigate('/voter/elections');
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader currentElectionTitle={election?.title} />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Step Indicator Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b-2 border-ink pb-4">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-ink text-paper px-2.5 py-1 font-bold">
              STEP 01 / 03
            </span>
            <span className="font-bold text-ink uppercase">
              BALLOT SELECTION
            </span>
          </div>
          <div className="font-mono text-xs text-ink-muted flex items-center gap-3">
            <span>METHOD: DIRECT PLURALITY</span>
            <span>•</span>
            <span className="text-civic-blue font-bold">[SECRET BALLOT]</span>
          </div>
        </div>

        {/* Physical Digital Ballot Paper Container */}
        <div className="bg-paper border-2 border-ink shadow-brutal p-6 md:p-10 relative">
          {/* Official Ballot Watermark / Header Ribbon */}
          <div className="border-b-2 border-ink pb-6 mb-8 flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-canvas border border-wire/40 font-mono text-[10px] uppercase font-bold text-ink">
                  OFFICIAL STATE BALLOT
                </span>
                <span className="font-mono text-[10px] text-ink-muted uppercase">
                  PRECINCT #04 // SERIAL: #{id || 'VK-89201'}
                </span>
              </div>
              <h1 className="font-display font-extrabold text-2xl md:text-3xl text-ink uppercase tracking-tight">
                {election?.title || '2026 Institutional General Assembly'}
              </h1>
              <p className="font-sans text-xs md:text-sm text-ink-secondary max-w-xl leading-relaxed">
                Instructions: Mark exactly one box below corresponding to your chosen candidate. Your ballot is cryptographically blinded before casting.
              </p>
            </div>

            <div className="w-16 h-16 border-2 border-dashed border-ink bg-canvas flex flex-col items-center justify-center font-mono text-[9px] uppercase font-bold text-center leading-tight shrink-0">
              <span>OFFICIAL</span>
              <span>SEAL</span>
              <span>2026</span>
            </div>
          </div>

          {/* Candidate Ballot Rows */}
          <div className="space-y-4">
            {candidates.map((candidate: any, index: number) => {
              const isSelected = selectedCandidate?.id === candidate.id;
              return (
                <div
                  key={candidate.id || index}
                  onClick={() => setSelectedCandidate(candidate)}
                  className={`border-2 p-5 transition-all cursor-pointer select-none ${
                    isSelected
                      ? 'border-ink bg-zinc-100 shadow-brutal-sm -translate-x-0.5 -translate-y-0.5'
                      : 'border-wire-hairline bg-paper hover:border-ink hover:bg-canvas'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Mechanical Square Punch Checkbox */}
                    <div 
                      className={`w-7 h-7 border-2 border-ink flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isSelected ? 'bg-ink text-paper' : 'bg-paper'
                      }`}
                    >
                      {isSelected && <Check size={18} strokeWidth={3} />}
                    </div>

                    <div className="flex-grow flex flex-col gap-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <div className="flex items-center gap-2">
                          <span className="font-display font-bold text-lg md:text-xl text-ink uppercase">
                            {candidate.name}
                          </span>
                        </div>
                        <span className="font-mono text-xs font-bold text-civic-blue uppercase">
                          {candidate.party || 'Independent'}
                        </span>
                      </div>

                      {candidate.manifesto && (
                        <p className="font-sans text-xs md:text-sm text-ink-secondary leading-relaxed mt-1">
                          {candidate.manifesto}
                        </p>
                      )}

                      <div className="mt-2 pt-2 border-t border-wire-hairline/60 flex items-center justify-between font-mono text-[11px] text-ink-muted">
                        <span>CANDIDATE SLATE ID: {candidate.registrationNumber || `SLATE-${index + 1}`}</span>
                        {isSelected && (
                          <span className="text-ink font-bold">[BALLOT MARKED]</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Security Solemn Notice */}
          <div className="mt-8 p-4 bg-canvas border border-wire-subtle flex items-start gap-3 text-xs font-mono text-ink-secondary">
            <ShieldAlert size={18} className="text-civic-amber shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>VOTER PRIVACY ASSURANCE:</strong> Once cast, your ballot cannot be linked to your identity. The system calculates a zero-knowledge membership proof confirming your eligibility without recording your voter ID on the tally docket.
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <BrutalistButton
            variant="secondary"
            size="lg"
            onClick={handleCancel}
            iconLeft={<ArrowLeft size={16} />}
          >
            RETURN TO REGISTRY
          </BrutalistButton>

          <BrutalistButton
            variant={selectedCandidate ? "civic" : "secondary"}
            size="lg"
            disabled={!selectedCandidate}
            onClick={handleContinue}
            iconRight={<ArrowRight size={16} />}
          >
            {selectedCandidate ? "REVIEW OFFICIAL BALLOT" : "SELECT A CANDIDATE FIRST"}
          </BrutalistButton>
        </div>
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
