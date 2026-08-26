import { useNavigate, useParams, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ElectionStatusHistory = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const historyEvents = [
    { step: '01', title: 'Smart Contract Deployed', date: 'Oct 20, 2024 · 09:14:02 UTC', hash: '0x8f2a...390e', status: 'SUCCESS' },
    { step: '02', title: 'Candidate Registry Sealed', date: 'Oct 22, 2024 · 18:00:00 UTC', hash: '0x1c4d...88b1', status: 'SUCCESS' },
    { step: '03', title: 'Polling Window Opened', date: 'Oct 24, 2024 · 08:00:00 UTC', hash: '0x992b...fa32', status: 'ACTIVE' },
    { step: '04', title: 'Cryptographic Tally Finalized', date: 'Pending Closure', hash: 'Awaiting block lock', status: 'PENDING' },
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
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-headline-md font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/admin/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-secondary mb-1 block">
            IMMUTABLE AUDIT TRAIL
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Status Lifecycle History</h1>
          <p className="text-xs md:text-sm text-on-surface-variant font-mono">
            Ballot ID: {id || 'VK-2024-GBL-001'}
          </p>
        </div>

        {/* Timeline Events List */}
        <div className="space-y-3">
          {historyEvents.map((evt) => (
            <div 
              key={evt.step}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm flex items-start gap-4"
            >
              <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center font-bold text-xs shrink-0">
                {evt.step}
              </div>
              <div className="flex-grow space-y-1">
                <div className="flex justify-between items-start">
                  <h3 className="font-bold text-xs md:text-sm text-primary">{evt.title}</h3>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    evt.status === 'SUCCESS' ? 'bg-[#dcfce7] text-[#166534]' : (evt.status === 'ACTIVE' ? 'bg-secondary-container text-on-secondary-container' : 'bg-surface-container text-on-surface-variant')
                  }`}>
                    {evt.status}
                  </span>
                </div>
                <p className="text-[11px] text-on-surface-variant">{evt.date}</p>
                <code className="font-mono text-[10px] text-secondary block pt-1">{evt.hash}</code>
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
