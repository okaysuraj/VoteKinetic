import { useNavigate, useParams } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const CandidateDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  return (
    <div className="bg-background text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'account_circle', onClick: () => navigate('/voter/profile') },
        ]}
      />

      {/* Desktop TopAppBar */}
      <header className="w-full top-0 sticky border-b border-outline-variant bg-surface z-50 hidden md:block">
        <div className="flex justify-between items-center px-margin-desktop py-4 max-w-[800px] mx-auto">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/dashboard')}>
            <span className="material-symbols-outlined text-primary">verified_user</span>
            <span className="font-headline-md text-headline-md font-bold tracking-tight text-primary">VOTEKINETIC</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/voter/profile')} className="material-symbols-outlined text-on-surface-variant">account_circle</button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[800px] mx-auto min-h-screen px-4 md:px-margin-desktop py-6 md:py-stack-lg mobile-page w-full">
        {/* Breadcrumb */}
        <nav className="mb-4 flex items-center gap-2 text-on-surface-variant text-xs font-bold uppercase tracking-wider">
          <span>ELECTION 2024</span>
          <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          <span className="text-primary">CANDIDATE PROFILE</span>
        </nav>

        {/* Candidate Detail Container */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden flex flex-col shadow-sm relative">
          {/* Close Action */}
          <button 
            onClick={() => navigate(-1)}
            className="absolute right-3 top-3 z-10 bg-surface-container-high/90 p-2 rounded-full hover:bg-surface-container-highest transition-colors flex items-center justify-center shadow"
          >
            <span className="material-symbols-outlined text-on-surface text-[18px]">close</span>
          </button>

          {/* Hero Section */}
          <div className="flex flex-col md:flex-row border-b border-outline-variant">
            {/* Portrait */}
            <div className="w-full md:w-1/3 aspect-[3/4] bg-surface-container-high">
              <img 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOkU0Narv568KH78RaXjwU6-UmtnNxXofUX3UymoBbGujBGlLhO2y4RuV_ap9ZThsen1CXgUyILhJclLgefSgpQSnRr50kdM6MkPTGTZyQ6miZ_mSMpBXkGV3MlzusnPigRhs4PtROkq6DuXm_Hfiic2CKQ303IgbjjCpPKLrbxV_I7JnUVHsZNVzgzYbtaV4poNPD5DZ55ONwzccdVs_8QwlSQna6qGrTVSSeyF-Ry_CdEGml-F97Fg"
                alt="Elena Vance"
              />
            </div>
            {/* Quick Info */}
            <div className="p-5 md:p-6 flex-1 flex flex-col justify-center">
              <div className="mb-2">
                <span className="bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Independent Party
                </span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Elena Vance</h1>
              <p className="text-xs md:text-sm text-on-surface-variant mb-4">Strategic Governance & Public Policy</p>
              
              <div className="flex gap-4 text-xs text-on-surface-variant">
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                  <span>Age: 44</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]">location_on</span>
                  <span>District 04</span>
                </div>
              </div>
            </div>
          </div>

          {/* Key Policies & Manifesto */}
          <div className="p-5 md:p-6 space-y-4 text-xs md:text-sm">
            <div>
              <h3 className="font-bold text-primary text-sm uppercase tracking-wider mb-1.5">Platform & Vision</h3>
              <p className="text-on-surface-variant leading-relaxed">
                Dedicated to institutional transparency, distributed energy initiatives, and modernizing municipal infrastructure through state-grade digital technologies.
              </p>
            </div>

            <div className="border-t border-outline-variant/50 pt-4">
              <h3 className="font-bold text-primary text-sm uppercase tracking-wider mb-2">Key Policy Pillars</h3>
              <ul className="space-y-2 text-on-surface-variant list-disc pl-4 leading-relaxed">
                <li>Zero-emission public transport transition by 2028.</li>
                <li>Digital civic engagement and transparent budget allocation.</li>
                <li>Expansion of sovereign educational infrastructure.</li>
              </ul>
            </div>
          </div>

          {/* Bottom Action */}
          <div className="p-4 md:p-6 bg-surface-container-low border-t border-outline-variant flex gap-3">
            <button 
              onClick={() => navigate(-1)}
              className="w-full py-3 bg-primary text-white font-bold text-xs md:text-sm rounded-lg hover:bg-secondary transition-all shadow-sm"
            >
              Select & Return to Ballot
            </button>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="voter" />
    </div>
  );
};
