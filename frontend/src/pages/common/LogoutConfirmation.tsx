import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const LogoutConfirmation = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-3.5 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/')}>
            VOTEKINETIC
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow flex items-center justify-center px-4 py-8 md:py-12 mobile-page">
        <div className="max-w-md w-full bg-surface-container-lowest border border-outline-variant rounded-xl p-6 md:p-8 shadow-sm text-center space-y-5">
          <div className="w-14 h-14 bg-surface-container text-primary rounded-2xl flex items-center justify-center mx-auto">
            <span className="material-symbols-outlined text-[28px]">logout</span>
          </div>

          <div className="space-y-1">
            <h1 className="text-xl md:text-2xl font-bold text-primary">Confirm Sign Out</h1>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Are you sure you want to end your active session? Any unsubmitted ballot selections will be discarded.
            </p>
          </div>

          <div className="space-y-2 pt-2">
            <button 
              onClick={handleLogout}
              className="w-full h-11 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Sign Out Securely</span>
              <span className="material-symbols-outlined text-[16px]">logout</span>
            </button>
            <button 
              onClick={() => navigate(-1)}
              className="w-full h-10 bg-white border border-outline-variant text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low"
            >
              Cancel
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
