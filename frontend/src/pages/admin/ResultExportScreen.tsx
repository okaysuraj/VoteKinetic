import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { electionApi, tallyApi } from '../../api/client';

export const ResultExportScreen = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();

  const [activeFormat, setActiveFormat] = useState('pdf');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isReady, setIsReady] = useState(false);
  
  const [election, setElection] = useState<any>(null);
  const [exportData, setExportData] = useState<any>(null);

  useEffect(() => {
    if (user && id) {
      electionApi.getById(user, id)
        .then(res => setElection(res.election))
        .catch(err => console.error(err));
    }
  }, [user, id]);

  const simulateGeneration = async () => {
    if (!user || !id) return;
    setIsGenerating(true);
    setIsReady(false);
    
    try {
      const res = await tallyApi.exportResults(user, id);
      setExportData(res.export);
      setIsReady(true);
    } catch (err: any) {
      alert(`Export failed: ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!exportData) return;
    
    let content = '';
    let mimeType = 'text/plain';
    let ext = activeFormat;
    
    if (activeFormat === 'json') {
      content = JSON.stringify(exportData, null, 2);
      mimeType = 'application/json';
    } else {
      // Fallback for demo
      content = JSON.stringify(exportData, null, 2);
      mimeType = 'application/json';
      ext = 'json';
    }
    
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Report_${election?.title || 'Election'}_V1.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#f9f9fc] text-[#1a1c1e] min-h-screen flex flex-col font-sans pb-16 md:pb-0">
      
      {/* TopAppBar */}
      <header className="w-full top-0 sticky z-50 bg-white border-b border-outline-variant shadow-sm">
        <div className="flex justify-between items-center px-4 md:px-10 py-4 max-w-[1200px] mx-auto">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[28px]" onClick={() => navigate(-1)} style={{ cursor: 'pointer' }}>arrow_back</span>
            <span className="text-xl font-bold tracking-tight text-primary ml-2">VOTEKINETIC</span>
          </div>
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-8 items-center">
              <a href="#" className="text-sm font-bold text-primary border-b-2 border-primary py-1 relative">
                Export
              </a>
            </nav>
            <div className="w-8 h-8 rounded-full bg-[#f0f0f3] flex items-center justify-center cursor-pointer">
              <span className="material-symbols-outlined text-on-surface-variant text-[20px]">account_circle</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow w-full max-w-[1000px] mx-auto px-4 py-8 md:py-12">
        
        {/* Header Section */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <span className="material-symbols-outlined text-primary text-[20px]">assignment_turned_in</span>
            <span className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">{election?.title || 'Loading...'}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-3 tracking-tight">Certified Export</h1>
          <p className="text-sm font-medium text-on-surface-variant max-w-2xl leading-relaxed">
            Generate cryptographically signed result records for institutional compliance. (Only available if election is CLOSED)
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Configuration Panel */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white border border-outline-variant p-6 rounded-xl shadow-sm flex flex-col gap-6">
              
              <div>
                <h3 className="text-sm font-bold text-[#1a1c1e] mb-4 uppercase tracking-widest">Select Format</h3>
                <div className="grid grid-cols-3 gap-3">
                  <button 
                    onClick={() => setActiveFormat('pdf')}
                    className={`flex flex-col items-center justify-center py-4 rounded-xl border transition-all ${activeFormat === 'pdf' ? 'bg-[#dbeafe] border-[#1d4ed8] text-[#1d4ed8] shadow-sm' : 'bg-white border-outline-variant text-on-surface-variant hover:bg-[#f9f9fc]'}`}
                  >
                    <span className="material-symbols-outlined text-[28px] mb-2">picture_as_pdf</span>
                    <span className="text-xs font-bold uppercase tracking-widest">PDF</span>
                  </button>
                  <button 
                    onClick={() => setActiveFormat('csv')}
                    className={`flex flex-col items-center justify-center py-4 rounded-xl border transition-all ${activeFormat === 'csv' ? 'bg-[#dbeafe] border-[#1d4ed8] text-[#1d4ed8] shadow-sm' : 'bg-white border-outline-variant text-on-surface-variant hover:bg-[#f9f9fc]'}`}
                  >
                    <span className="material-symbols-outlined text-[28px] mb-2">table_chart</span>
                    <span className="text-xs font-bold uppercase tracking-widest">CSV</span>
                  </button>
                  <button 
                    onClick={() => setActiveFormat('json')}
                    className={`flex flex-col items-center justify-center py-4 rounded-xl border transition-all ${activeFormat === 'json' ? 'bg-[#dbeafe] border-[#1d4ed8] text-[#1d4ed8] shadow-sm' : 'bg-white border-outline-variant text-on-surface-variant hover:bg-[#f9f9fc]'}`}
                  >
                    <span className="material-symbols-outlined text-[28px] mb-2">data_object</span>
                    <span className="text-xs font-bold uppercase tracking-widest">JSON</span>
                  </button>
                </div>
              </div>
              
              <hr className="border-outline-variant" />
              
              <div>
                <h3 className="text-sm font-bold text-[#1a1c1e] mb-4 uppercase tracking-widest">Inclusion Criteria</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-on-surface-variant">Detailed Candidate Breakdown</span>
                    <input type="checkbox" defaultChecked className="w-5 h-5 accent-primary border-outline-variant rounded" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-on-surface-variant">Checksum Verification Log</span>
                    <input type="checkbox" defaultChecked className="w-5 h-5 accent-primary border-outline-variant rounded" />
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Visual Preview Card */}
          <div className="lg:col-span-4">
            <div className="bg-white border border-outline-variant rounded-xl overflow-hidden flex flex-col h-full shadow-sm">
              <div className="relative h-40 bg-[#0f172a] flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] to-transparent"></div>
                <span className="material-symbols-outlined text-[#3b82f6] text-[64px] opacity-80 z-10">verified_user</span>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between bg-white">
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-primary mb-1 uppercase tracking-widest">Election Status</h4>
                  <p className="text-sm text-on-surface-variant font-mono p-2 rounded">{election?.status || 'Unknown'}</p>
                </div>
                <button 
                  onClick={simulateGeneration}
                  disabled={isGenerating || election?.status !== 'CLOSED'}
                  className={`w-full h-12 text-white font-bold text-sm rounded-lg flex items-center justify-center gap-2 transition-all shadow-sm active:scale-95 ${isGenerating || election?.status !== 'CLOSED' ? 'bg-primary/50 cursor-not-allowed' : isReady ? 'bg-[#16a34a] hover:bg-[#15803d]' : 'bg-primary hover:bg-primary/90'}`}
                >
                  {isGenerating ? (
                    <><span className="material-symbols-outlined animate-spin text-[20px]">progress_activity</span> Generating...</>
                  ) : isReady ? (
                    <><span className="material-symbols-outlined text-[20px]">check</span> Regenerate Report</>
                  ) : (
                    <><span className="material-symbols-outlined text-[20px]">auto_awesome</span> Generate Certified Report</>
                  )}
                </button>
              </div>
            </div>
          </div>
          
        </div>

        {/* Download Status Section */}
        {isReady && exportData && (
          <section className="mb-12 animate-[fade-in_0.5s_ease-out]">
            <div className="bg-white border border-outline-variant p-6 rounded-xl border-l-4 border-l-secondary shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#fef08a] text-[#a16207] flex items-center justify-center shrink-0 shadow-sm">
                    <span className="material-symbols-outlined text-[24px]">check_circle</span>
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#1a1c1e]">Report Ready for Archival</h3>
                    <p className="text-sm font-medium text-on-surface-variant">Report_{election?.title?.replace(/\s+/g, '_')}_V1.json</p>
                  </div>
                </div>
                <div className="flex gap-3 mt-4 md:mt-0">
                  <button onClick={handleDownload} className="flex-1 md:flex-none px-6 h-12 bg-secondary text-white rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-secondary-dark transition-all active:scale-95 shadow-sm">
                    <span className="material-symbols-outlined text-[20px]">download</span>
                    Download Now
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

      </main>

    </div>
  );
};
