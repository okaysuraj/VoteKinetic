import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { tallyApi, electionApi } from '../../api/client';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ElectionResultsOverview = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [election, setElection] = useState<any>(null);
  const [candidates, setCandidates] = useState<any[]>([]);

  useEffect(() => {
    const fetchResults = async () => {
      if (!user || !id) {
        // Mock fallback for direct preview
        setCandidates([
          { id: '1', name: 'Dr. Helena Vance', party: 'Infrastructure & Digital Rights', votes: 14200, percentage: 54.2 },
          { id: '2', name: 'Marcus Thorne', party: 'Liberty Front', votes: 12000, percentage: 45.8 }
        ]);
        setLoading(false);
        return;
      }
      try {
        const [electionRes, tallyRes] = await Promise.all([
          electionApi.getById(user, id),
          tallyApi.computeTally(user, id)
        ]);
        
        setElection(electionRes.election);
        const candidatesWithTally = electionRes.election.candidates.map((c: any) => ({
          ...c,
          votes: tallyRes.tally[c.id] || 0,
          percentage: tallyRes.validVotes > 0 
            ? ((tallyRes.tally[c.id] || 0) / tallyRes.validVotes) * 100 
            : 0
        })).sort((a: any, b: any) => b.votes - a.votes);

        setCandidates(candidatesWithTally);
      } catch (error) {
        console.error('Failed to load results', error);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [user, id]);

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'file_download', onClick: () => navigate(`/admin/elections/${id || '1'}/export`) },
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/admin/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-secondary mb-1 block">
              OFFICIAL LEDGER TALLY
            </span>
            <h1 className="text-2xl md:text-3xl font-bold text-primary">Election Results</h1>
          </div>
          <button 
            onClick={() => navigate(`/admin/elections/${id || '1'}/export`)}
            className="px-3.5 py-2 border border-outline-variant rounded-lg text-xs font-bold text-primary hover:bg-surface-container flex items-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[16px]">download</span>
            <span>Export</span>
          </button>
        </div>

        {/* Candidate Results */}
        <div className="space-y-3">
          {candidates.map((c, idx) => (
            <div 
              key={c.id}
              className={`bg-surface-container-lowest border rounded-xl p-4 md:p-5 shadow-sm space-y-2 ${
                idx === 0 ? 'border-2 border-primary' : 'border-outline-variant'
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm md:text-base text-primary">{c.name}</h3>
                    {idx === 0 && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#dcfce7] text-[#166534]">
                        WINNER
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-on-surface-variant">{c.party}</p>
                </div>
                <div className="text-right">
                  <span className="text-base md:text-lg font-black text-primary font-mono">{c.percentage?.toFixed(1)}%</span>
                  <p className="text-[11px] text-on-surface-variant font-mono">{c.votes?.toLocaleString()} votes</p>
                </div>
              </div>

              <div className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${idx === 0 ? 'bg-primary' : 'bg-secondary'}`}
                  style={{ width: `${c.percentage}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
