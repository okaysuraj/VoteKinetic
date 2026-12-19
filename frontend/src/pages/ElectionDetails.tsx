// Electoral Measure Specification and Ballot Detail View.

import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useElection } from '../hooks/useElections';
import { CivicHeader } from '../components/CivicHeader';
import { CivicFooter } from '../components/CivicFooter';
import { MobileBottomNav } from '../components/MobileBottomNav';
import { BrutalistButton } from '../components/ui/BrutalistButton';
import { CivicCard } from '../components/ui/CivicCard';
import { StatusStamp } from '../components/ui/StatusStamp';
import { ArrowRight, ArrowLeft, Calendar, ShieldCheck, Scale, Lock, Clock, FileText, CheckCircle2, AlertTriangle } from 'lucide-react';

/**
 * ElectionDetails component rendering live election metadata, eligibility,
 * vote status, and links to Ballot, Countdown, Closed/Results, Rules, and Eligibility views.
 */
export const ElectionDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { election, isEligible, hasVoted, loading, error } = useElection(id || '');

  const status = election?.status || '';
  const isActive = status === 'ACTIVE';
  const isScheduled = status === 'SCHEDULED' || status === 'PENDING' || status === 'DRAFT';
  const isClosed = status === 'CLOSED' || status === 'ARCHIVED' || status === 'COMPLETED';

  const statusStampProps = isActive
    ? { status: 'live' as const, label: 'POLLS ACTIVE' }
    : isScheduled
    ? { status: 'pending' as const, label: status || 'SCHEDULED' }
    : isClosed
    ? { status: 'closed' as const, label: status || 'CLOSED' }
    : { status: 'neutral' as const, label: status || 'UNKNOWN' };

  const formatDate = (value?: string) => {
    if (!value) return 'TBD';
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleString('en-GB', { timeZone: 'UTC', hour12: false }) + ' UTC';
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader currentElectionTitle={election?.title} />

      <main className="max-w-4xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 font-mono text-xs text-ink-muted">
          <Link to="/voter/elections" className="hover:text-ink hover:underline">
            BALLOT REGISTRY
          </Link>
          <span>/</span>
          <span className="font-bold text-ink uppercase truncate">
            {election?.title || `ELECTION #${id || 'UNKNOWN'}`}
          </span>
        </div>

        {loading ? (
          <CivicCard headerPrefix="// LOADING" title="FETCHING ELECTION DOCKET" shadow="lg">
            <div className="py-12 text-center font-mono text-sm text-ink-secondary">
              LOADING ELECTION SPECIFICATIONS FROM DATABASE...
            </div>
          </CivicCard>
        ) : error || !election ? (
          <CivicCard headerPrefix="// ERROR" title="ELECTION UNAVAILABLE" shadow="lg">
            <div className="space-y-4">
              <div className="p-4 bg-red-50 border-2 border-civic-red flex items-start gap-3 font-mono text-xs text-civic-red font-bold">
                <AlertTriangle size={18} className="shrink-0 mt-0.5" />
                <span>{error || 'No election record matched this identifier.'}</span>
              </div>
              <BrutalistButton
                variant="secondary"
                size="md"
                onClick={() => navigate('/voter/elections')}
                iconLeft={<ArrowLeft size={16} />}
              >
                RETURN TO BALLOT REGISTRY
              </BrutalistButton>
            </div>
          </CivicCard>
        ) : (
          <CivicCard
            headerPrefix="// SPECIFICATION DOCKET"
            title={election.organization?.name || 'OFFICIAL ELECTION'}
            headerRight={<StatusStamp status={statusStampProps.status} label={statusStampProps.label} size="sm" />}
            shadow="lg"
          >
            <div className="space-y-6">
              <div className="border-b-2 border-ink pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-ink-muted uppercase">
                      ID: {election.id}
                    </span>
                    <span className="text-wire-subtle">•</span>
                    <span className="font-mono text-xs text-ink-secondary uppercase">
                      {election.type?.replace('_', ' ') || 'SINGLE CHOICE'}
                    </span>
                  </div>
                  <h1 className="font-display font-extrabold text-2xl md:text-4xl text-ink uppercase tracking-tight">
                    {election.title}
                  </h1>
                </div>

                <div className="p-3 bg-canvas border border-wire-subtle text-left sm:text-right shrink-0 space-y-1">
                  <span className="font-mono text-[10px] text-ink-muted uppercase tracking-widest block">
                    VOTER STATUS
                  </span>
                  {hasVoted ? (
                    <StatusStamp status="verified" label="BALLOT CAST" size="sm" />
                  ) : isEligible ? (
                    <StatusStamp status="active" label="ELIGIBLE" size="sm" />
                  ) : (
                    <StatusStamp status="danger" label="NOT ELIGIBLE" size="sm" />
                  )}
                </div>
              </div>

              <p className="font-sans text-sm md:text-base text-ink-secondary leading-relaxed">
                {election.description || 'No description provided for this election.'}
              </p>

              {/* Specifications Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
                <div className="p-4 bg-canvas border border-wire-subtle space-y-2">
                  <span className="font-bold uppercase text-ink flex items-center gap-2">
                    <Calendar size={14} />
                    Voting Window
                  </span>
                  <div className="text-ink-secondary space-y-1">
                    <div>OPENS: {formatDate(election.startDate)}</div>
                    <div>CLOSES: {formatDate(election.endDate)}</div>
                  </div>
                </div>

                <div className="p-4 bg-canvas border border-wire-subtle space-y-2">
                  <span className="font-bold uppercase text-ink flex items-center gap-2">
                    <Scale size={14} />
                    Ballot Format
                  </span>
                  <div className="text-ink-secondary space-y-1">
                    <div>TYPE: {election.type || 'SINGLE_CHOICE'}</div>
                    <div>CANDIDATES: {election.candidates?.length ?? 0} REGISTERED</div>
                  </div>
                </div>

                <div className="p-4 bg-canvas border border-wire-subtle space-y-2">
                  <span className="font-bold uppercase text-ink flex items-center gap-2">
                    <Lock size={14} />
                    Ballot Encryption
                  </span>
                  <div className="text-ink-secondary space-y-1">
                    <div>CIPHER: RSA-2048 (CLIENT-SIDE)</div>
                    <div>PUBLIC KEY: {election.publicKey ? 'AVAILABLE' : 'UNAVAILABLE'}</div>
                  </div>
                </div>

                <div className="p-4 bg-canvas border border-wire-subtle space-y-2">
                  <span className="font-bold uppercase text-ink flex items-center gap-2">
                    <ShieldCheck size={14} />
                    Turnout Summary
                  </span>
                  <div className="text-ink-secondary space-y-1">
                    <div>VOTES RECORDED: {election._count?.votes ?? 0}</div>
                    <div>ELIGIBLE VOTERS: {election._count?.eligibility ?? 0}</div>
                  </div>
                </div>
              </div>

              {/* Secondary Links */}
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to={`/voter/elections/${election.id}/rules`}>
                  <BrutalistButton variant="secondary" size="sm" iconLeft={<FileText size={14} />}>
                    RULES & INSTRUCTIONS
                  </BrutalistButton>
                </Link>
                <Link to={`/voter/elections/${election.id}/eligibility`}>
                  <BrutalistButton variant="secondary" size="sm" iconLeft={<CheckCircle2 size={14} />}>
                    ELIGIBILITY CHECK
                  </BrutalistButton>
                </Link>
              </div>

              {/* Primary Action Footer */}
              <div className="pt-6 border-t-2 border-ink flex flex-col sm:flex-row items-center justify-between gap-4">
                <BrutalistButton
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate('/voter/elections')}
                  iconLeft={<ArrowLeft size={16} />}
                  className="w-full sm:w-auto"
                >
                  ALL ELECTIONS
                </BrutalistButton>

                {isActive && isEligible && !hasVoted && (
                  <Link
                    to={election.type === 'RANKED' ? `/voter/ranked-choice/${election.id}` : `/voter/ballot/${election.id}`}
                    className="w-full sm:w-auto"
                  >
                    <BrutalistButton
                      variant="civic"
                      size="lg"
                      iconRight={<ArrowRight size={18} />}
                      className="w-full sm:w-auto"
                    >
                      OPEN OFFICIAL BALLOT
                    </BrutalistButton>
                  </Link>
                )}

                {isActive && hasVoted && (
                  <Link to="/voter/verification" className="w-full sm:w-auto">
                    <BrutalistButton
                      variant="primary"
                      size="lg"
                      iconRight={<CheckCircle2 size={18} />}
                      className="w-full sm:w-auto"
                    >
                      VERIFY RECEIPT HASH
                    </BrutalistButton>
                  </Link>
                )}

                {isActive && !isEligible && !hasVoted && (
                  <span className="font-mono text-xs text-civic-red font-bold uppercase">
                    Your account is not listed on the voter roll for this election.
                  </span>
                )}

                {isScheduled && (
                  <Link to={`/voter/countdown/${election.id}`} className="w-full sm:w-auto">
                    <BrutalistButton
                      variant="primary"
                      size="lg"
                      iconRight={<Clock size={18} />}
                      className="w-full sm:w-auto"
                    >
                      VIEW COUNTDOWN
                    </BrutalistButton>
                  </Link>
                )}

                {isClosed && (
                  <Link to={`/voter/election-closed/${election.id}`} className="w-full sm:w-auto">
                    <BrutalistButton
                      variant="primary"
                      size="lg"
                      iconRight={<ArrowRight size={18} />}
                      className="w-full sm:w-auto"
                    >
                      VIEW CLOSED SUMMARY & RESULTS
                    </BrutalistButton>
                  </Link>
                )}
              </div>
            </div>
          </CivicCard>
        )}
      </main>

      <CivicFooter />
      <MobileBottomNav role="voter" />
    </div>
  );
};
