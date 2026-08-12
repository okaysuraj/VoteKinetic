import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../context/AuthContext';
import { electionApi, tallyApi } from '../../api/client';

export const ObserverResultsView = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const electionId = searchParams.get('id');
  const [showLabel, setShowLabel] = useState(false);

  const { data: electionData } = useQuery({
    queryKey: ['election', electionId],
    queryFn: () => electionApi.getById(user!, electionId!),
    enabled: !!user && !!electionId,
  });

  const { data: tallyData, isLoading: isTallyLoading } = useQuery({
    queryKey: ['tally-export', electionId],
    queryFn: () => tallyApi.exportResults(user!, electionId!),
    enabled: !!user && !!electionId,
  });

  const election = electionData?.election;
  const results = tallyData?.export?.data?.candidates || [];

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowLabel(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background pb-20 md:pb-0">
      <header className="bg-surface border-b border-outline-variant sticky top-0 z-50">
        <div className="max-w-[1440px] mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/observer')}>
            <span className="material-symbols-outlined text-primary">visibility</span>
            <span className="font-headline-md text-primary font-bold tracking-tight">VOTEKINETIC</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-on-surface-variant uppercase tracking-widest hidden md:block">Observer Portal</span>
            <div className="w-8 h-8 rounded-full bg-surface-container-high border border-outline-variant flex items-center justify-center">
              <span className="material-symbols-outlined text-sm">person</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1000px] mx-auto w-full px-4 md:px-8 py-8 space-y-8 flex-grow">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>analytics</span>
              <h1 className="text-3xl font-bold text-on-surface tracking-tight">Finalized Results</h1>
            </div>
            <p className="text-on-surface-variant max-w-2xl">
              Cryptographically verified election outcome. All data has been committed to the immutable ledger and audited by independent nodes.
            </p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 border border-outline-variant rounded-lg font-bold text-on-surface-variant hover:bg-surface-container-low transition-colors shadow-sm">
            <span className="material-symbols-outlined">download</span>
            Export Audit Bundle
          </button>
        </header>

        <section className="bg-primary text-white rounded-xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-md relative overflow-hidden">
          <div className="absolute right-0 top-0 opacity-10 pointer-events-none">
            <span className="material-symbols-outlined text-[120px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
          </div>
          <div className="z-10 text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2">{election?.title || 'Loading Election...'}</h2>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-sm font-medium">
              <span className="flex items-center gap-1 opacity-90"><span className="material-symbols-outlined text-sm">calendar_today</span> {election ? new Date(election.endDate).toLocaleDateString() : 'N/A'}</span>
              <span className="flex items-center gap-1 opacity-90"><span className="material-symbols-outlined text-sm">how_to_vote</span> {election?._count?.votes?.toLocaleString() || 0} Turnout</span>
              <span className="flex items-center gap-1 text-secondary font-bold bg-white/20 px-3 py-1 rounded-full"><span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span> Ledger Secured</span>
            </div>
          </div>
        </section>

        <section className="bg-surface border border-outline-variant rounded-xl p-6 md:p-8 shadow-sm">
          <h3 className="font-bold text-on-surface uppercase tracking-wider mb-8">Official Tally</h3>
          
          <div className="space-y-8">
            {isTallyLoading ? (
              <div className="p-8 text-center text-on-surface-variant">Reconciling ledger data...</div>
            ) : results.length > 0 ? (
              results.map((c: any, idx: number) => {
                const colors = ['bg-primary', 'bg-secondary', 'bg-tertiary', 'bg-outline-variant'];
                const bgClass = colors[idx % colors.length];
                
                return (
                  <div key={idx} className="flex flex-col gap-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 overflow-hidden border border-outline-variant rounded-full shrink-0 bg-surface-container flex items-center justify-center text-on-surface-variant font-bold text-xl">
                          {c.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-bold text-primary text-lg">{c.name}</h4>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-3xl font-bold text-on-surface tracking-tight">{c.percentage}%</span>
                        <p className="text-sm text-on-surface-variant font-medium">{c.votes.toLocaleString()} Votes</p>
                      </div>
                    </div>
                    <div className="w-full bg-surface-container-low h-8 relative rounded-full overflow-hidden">
                      <div className={`${bgClass} h-full transition-all duration-1000 ease-out`} style={{ width: `${c.percentage}%` }}></div>
                      {idx === 0 && (
                        <div className="absolute inset-0 flex items-center px-3 pointer-events-none">
                          <span className={`text-white text-xs font-bold transition-opacity duration-1000 ${showLabel ? 'opacity-100' : 'opacity-0'}`}>LEAD</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="p-8 text-center text-on-surface-variant">No results available.</div>
            )}
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-primary uppercase tracking-wider">Regional Distribution</h3>
              <span className="material-symbols-outlined text-on-surface-variant">map</span>
            </div>
            <div className="space-y-5">
              <div>
                <div className="flex justify-between items-center text-sm mb-1">
                  <span className="font-medium text-on-surface-variant">Northern Sector</span>
                  <span className="font-bold text-on-surface">248,102</span>
                </div>
                <div className="w-full bg-surface-container-low h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[70%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center text-sm mb-1">
                  <span className="font-medium text-on-surface-variant">Central District</span>
                  <span className="font-bold text-on-surface">312,449</span>
                </div>
                <div className="w-full bg-surface-container-low h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[85%]"></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center text-sm mb-1">
                  <span className="font-medium text-on-surface-variant">Southern Provinces</span>
                  <span className="font-bold text-on-surface">282,360</span>
                </div>
                <div className="w-full bg-surface-container-low h-1.5 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[78%]"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest border border-outline-variant p-6 rounded-xl shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-primary uppercase tracking-wider">Live Audit Log</h3>
              <span className="material-symbols-outlined text-on-surface-variant">history</span>
            </div>
            <div className="space-y-4">
              <div className="flex gap-4 items-start p-3 bg-surface rounded-lg border border-outline-variant">
                <span className="material-symbols-outlined text-secondary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                <div>
                  <p className="font-bold text-sm text-on-surface">Ledger Finalized</p>
                  <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">Block height 1,429,081 confirmed by all nodes.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start p-3 bg-surface rounded-lg border border-outline-variant">
                <span className="material-symbols-outlined text-secondary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                <div>
                  <p className="font-bold text-sm text-on-surface">Observer Sign-off</p>
                  <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">3rd party auditors (Group B) verified cryptographic proof.</p>
                </div>
              </div>
              <div className="flex gap-4 items-start p-3 bg-surface rounded-lg border border-outline-variant">
                <span className="material-symbols-outlined text-secondary text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                <div>
                  <p className="font-bold text-sm text-on-surface">Public Key Released</p>
                  <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">Audit key now public for individual voter verification.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
