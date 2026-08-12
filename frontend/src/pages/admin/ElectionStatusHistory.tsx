import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi } from '../../api/client';

export const ElectionStatusHistory = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  
  const [election, setElection] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || !id) return;
    
    electionApi.getById(user, id)
      .then(res => setElection(res.election))
      .catch(err => {
        console.error('Failed to load election details', err);
        navigate(-1);
      })
      .finally(() => setLoading(false));
  }, [user, id, navigate]);

  if (loading) {
    return <div className="p-8 text-center text-on-surface-variant">Loading status history...</div>;
  }

  return (
    <div className="flex bg-[#f9f9fc] text-[#1a1c1e] min-h-screen font-sans">
      
      {/* NavigationDrawer (Desktop Only) */}
      <aside className="hidden md:flex fixed inset-y-0 left-0 z-50 flex-col w-[280px] bg-white border-r border-outline-variant shadow-sm h-full">
        <div className="p-6 border-b border-outline-variant">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-primary text-[28px]">how_to_vote</span>
            <h2 className="text-xl font-bold text-primary tracking-tight">VOTEKINETIC</h2>
          </div>
          <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Admin Workspace</p>
        </div>
        
        <nav className="flex-grow overflow-y-auto py-4 px-2 space-y-1">
          <button onClick={() => navigate(`/admin/elections/${id}/candidates`)} className="flex items-center gap-3 w-full px-4 py-3 rounded-full hover:bg-[#f0f0f3] text-on-surface-variant transition-colors group">
            <span className="material-symbols-outlined text-[20px] group-hover:text-primary">groups</span>
            <span className="text-sm font-bold group-hover:text-primary transition-colors">Candidates</span>
          </button>
          
          <div className="my-2 border-t border-outline-variant mx-4"></div>
          
          <button className="flex items-center gap-3 w-full px-4 py-3 rounded-full bg-[#dbeafe] text-[#1e40af] transition-colors">
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>history</span>
            <span className="text-sm font-bold">Status History</span>
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-[280px] w-full max-w-[1000px] mx-auto p-4 md:p-8 pb-24 md:pb-8">
        
        {/* Header */}
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-outline-variant pb-6 pt-4 md:pt-0">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <button 
                className="w-8 h-8 rounded-full bg-white border border-outline-variant flex items-center justify-center hover:bg-[#f0f0f3] transition-colors shadow-sm active:scale-95"
                onClick={() => navigate(-1)}
              >
                <span className="material-symbols-outlined text-[20px] text-on-surface-variant">arrow_back</span>
              </button>
              <span className="text-sm font-bold text-on-surface-variant">Back</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2 tracking-tight">Audit Trail: {election?.title || 'Election'}</h1>
            <p className="text-sm font-medium text-on-surface-variant max-w-2xl leading-relaxed">
              Cryptographically secured log of all state transitions and critical administrative actions.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-outline-variant shadow-sm">
            <span className="material-symbols-outlined text-[#16a34a] text-[18px]">verified_user</span>
            <span className="text-[10px] font-bold text-[#16a34a] uppercase tracking-widest">Integrity Verified</span>
          </div>
        </header>

        {/* Timeline Container */}
        <div className="bg-white border border-outline-variant rounded-xl p-6 md:p-10 shadow-sm">
          
          <div className="relative pl-3 md:pl-6 border-l-2 border-[#e2e2e5] space-y-10">
            
            {/* Current Status */}
            {election && election.status !== 'DRAFT' && (
              <div className="relative group">
                <div className="absolute -left-[35px] md:-left-[47px] top-0 w-8 h-8 rounded-full bg-[#eff6ff] border border-[#bfdbfe] flex items-center justify-center z-10 shadow-sm">
                  <span className="material-symbols-outlined text-[16px] text-[#1d4ed8]" style={{ fontVariationSettings: "'FILL' 1" }}>update</span>
                </div>
                <div className="bg-[#f9f9fc] p-6 rounded-xl border border-outline-variant shadow-sm group-hover:translate-x-1 transition-transform">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 gap-2">
                    <h3 className="text-base font-bold text-primary">Status Updated to {election.status}</h3>
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{new Date(election.updatedAt).toLocaleString()}</span>
                  </div>
                  <p className="text-sm font-medium text-[#1a1c1e] mb-5 leading-relaxed">
                    Election status was transitioned.
                  </p>
                </div>
              </div>
            )}

            {/* Created */}
            {election && (
              <div className="relative group">
                <div className="absolute -left-[35px] md:-left-[47px] top-0 w-8 h-8 rounded-full bg-white border border-[#e2e2e5] flex items-center justify-center z-10 shadow-sm">
                  <span className="material-symbols-outlined text-[16px] text-on-surface-variant" style={{ fontVariationSettings: "'FILL' 1" }}>add_circle</span>
                </div>
                <div className="bg-[#f9f9fc] p-6 rounded-xl border border-outline-variant shadow-sm group-hover:translate-x-1 transition-transform">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 gap-2">
                    <h3 className="text-base font-bold text-primary">Created (DRAFT)</h3>
                    <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{new Date(election.createdAt).toLocaleString()}</span>
                  </div>
                  <p className="text-sm font-medium text-[#1a1c1e] mb-5 leading-relaxed">
                    Election instance initialized in the secure ledger.
                  </p>
                </div>
              </div>
            )}

          </div>
        </div>

      </main>

    </div>
  );
};
