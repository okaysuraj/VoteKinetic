import { useNavigate, Link } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const AdminActionLogs = () => {
  const navigate = useNavigate();

  const actionLogs = [
    {
      id: '1',
      timestamp: '2024-11-20 09:42:15',
      action: 'Candidate Added',
      adminName: 'Sarah Chen',
      ipAddress: '192.168.1.104',
      status: 'Verified'
    },
    {
      id: '2',
      timestamp: '2024-11-20 09:38:02',
      action: 'Rule Modified',
      adminName: 'Marcus Thorne',
      ipAddress: '213.45.12.98',
      status: 'Flagged'
    },
    {
      id: '3',
      timestamp: '2024-11-20 09:35:12',
      action: 'Key Rotation',
      adminName: 'Lena Schmidt',
      ipAddress: '104.22.88.13',
      status: 'Verified'
    }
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
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/super-admin')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/super-admin')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Administrative Actions</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Record of operator configuration modifications and state transitions.
          </p>
        </div>

        {/* Action List */}
        <div className="space-y-3">
          {actionLogs.map((log) => (
            <div key={log.id} className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 shadow-sm space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-xs md:text-sm text-primary">{log.action}</h3>
                  <p className="text-[11px] text-on-surface-variant">By {log.adminName} • IP: {log.ipAddress}</p>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  log.status === 'Verified' ? 'bg-[#dcfce7] text-[#166534]' : 'bg-[#fee2e2] text-[#991b1b]'
                }`}>
                  {log.status}
                </span>
              </div>
              <p className="text-[10px] text-on-surface-variant font-mono">{log.timestamp}</p>
            </div>
          ))}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="super-admin" />
    </div>
  );
};
