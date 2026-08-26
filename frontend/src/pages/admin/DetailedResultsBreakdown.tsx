import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { tallyApi } from '../../api/client';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const DetailedResultsBreakdown = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { user } = useAuth();
  
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && id) {
      tallyApi.exportResults(user, id)
        .then(res => setData(res.export))
        .catch(err => console.error('Failed to load detailed results', err))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [user, id]);

  const regionalData = [
    { precinct: 'Precinct 01 - Metro North', vance: '62.4%', thorne: '37.6%', total: '14,200' },
    { precinct: 'Precinct 02 - East Sector', vance: '48.1%', thorne: '51.9%', total: '12,950' },
    { precinct: 'Precinct 03 - South Bay', vance: '59.8%', thorne: '40.2%', total: '16,800' }
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate(-1)} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Precinct Breakdown</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Cryptographically verified regional tabulation matrix.
          </p>
        </div>

        {/* Precinct Breakdown Cards */}
        <div className="space-y-3">
          {regionalData.map((reg, idx) => (
            <div key={idx} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm space-y-3">
              <div className="flex justify-between items-center border-b border-outline-variant/30 pb-2">
                <h3 className="font-bold text-xs md:text-sm text-primary">{reg.precinct}</h3>
                <span className="font-mono text-xs font-bold text-secondary">{reg.total} votes</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Dr. Helena Vance</span>
                  <span className="font-bold text-primary font-mono">{reg.vance}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Marcus Thorne</span>
                  <span className="font-bold text-primary font-mono">{reg.thorne}</span>
                </div>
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