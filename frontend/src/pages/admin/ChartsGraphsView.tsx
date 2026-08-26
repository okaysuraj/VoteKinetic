import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ChartsGraphsView = () => {
  const navigate = useNavigate();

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
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Visual Analytics</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Real-time telemetry and graphical election distribution metrics.
          </p>
        </div>

        {/* Chart Bento 1 */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-xs md:text-sm text-primary">Hourly Ballot Velocity</h3>
          <div className="h-36 flex items-end gap-1.5 pt-4">
            {[30, 45, 60, 80, 65, 90, 100, 85, 70, 95, 110, 120].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div 
                  className="w-full bg-primary hover:bg-secondary rounded-t transition-all"
                  style={{ height: `${(h / 120) * 100}%` }}
                ></div>
                <span className="text-[9px] text-on-surface-variant font-mono">{i * 2}h</span>
              </div>
            ))}
          </div>
        </div>

        {/* Chart Bento 2 */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
          <h3 className="font-bold text-xs md:text-sm text-primary">Demographic Voter Turnout</h3>
          <div className="space-y-2 text-xs">
            <div>
              <div className="flex justify-between text-on-surface-variant mb-1">
                <span>Age 18 - 29</span>
                <span className="font-bold text-primary">68.4%</span>
              </div>
              <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[68.4%]"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-on-surface-variant mb-1">
                <span>Age 30 - 49</span>
                <span className="font-bold text-primary">76.2%</span>
              </div>
              <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[76.2%]"></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-on-surface-variant mb-1">
                <span>Age 50+</span>
                <span className="font-bold text-primary">82.9%</span>
              </div>
              <div className="w-full bg-surface-container-high h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[82.9%]"></div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
