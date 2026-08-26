import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const AbuseDetection = () => {
  const navigate = useNavigate();

  const events = [
    { time: '14:02:11', type: 'SQL Injection Probe', geo: '192.168.1.1', severity: 'CRITICAL', action: 'BLOCKED' },
    { time: '14:01:45', type: 'XSS Sanitization', geo: '45.22.12.9', severity: 'HIGH', action: 'DROPPED' },
    { time: '13:59:02', type: 'Rate Limit Burst', geo: '103.2.1.22', severity: 'MEDIUM', action: 'THROTTLED' }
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
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#16a34a] animate-pulse"></span>
            <span className="text-[10px] font-bold text-[#16a34a] uppercase tracking-wider">DEFENSE ACTIVE</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Abuse & Intrusion Console</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Real-time threat detection and automated edge rate limiting.
          </p>
        </div>

        {/* Threat Events */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 md:p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-xs md:text-sm text-primary">Intrusion Interceptions</h3>
          <div className="space-y-2.5 text-xs">
            {events.map((evt, idx) => (
              <div key={idx} className="flex justify-between items-center border-b border-outline-variant/30 pb-2">
                <div>
                  <h4 className="font-bold text-primary">{evt.type}</h4>
                  <p className="text-[10px] text-on-surface-variant font-mono">{evt.geo} • {evt.time}</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-[#fee2e2] text-[#991b1b]">
                  {evt.action}
                </span>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="super-admin" />
    </div>
  );
};
