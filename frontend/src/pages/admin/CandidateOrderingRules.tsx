import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const CandidateOrderingRules = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [selectedRule, setSelectedRule] = useState<'randomized' | 'alphabetical' | 'manual'>('randomized');

  const handleApply = () => {
    alert('Candidate ordering rules applied.');
    navigate(id ? `/admin/elections/${id}/candidates` : '/admin/candidates');
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'close', onClick: () => navigate(-1) },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate(-1)} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Candidate Ordering Rules</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Determine the presentation order of candidates on the digital ballot.
          </p>
        </div>

        {/* Rule Options */}
        <div className="space-y-3">
          <div 
            onClick={() => setSelectedRule('randomized')}
            className={`p-4 rounded-xl border cursor-pointer transition-all shadow-sm flex items-center justify-between ${
              selectedRule === 'randomized' ? 'border-2 border-primary bg-secondary-container/10' : 'border-outline-variant bg-surface-container-lowest'
            }`}
          >
            <div>
              <h3 className="font-bold text-xs md:text-sm text-primary mb-0.5">Randomized (Rotational Shuffle)</h3>
              <p className="text-xs text-on-surface-variant">Randomize candidate order uniquely per voter session to eliminate primacy bias.</p>
            </div>
            {selectedRule === 'randomized' && (
              <span className="material-symbols-outlined text-secondary text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            )}
          </div>

          <div 
            onClick={() => setSelectedRule('alphabetical')}
            className={`p-4 rounded-xl border cursor-pointer transition-all shadow-sm flex items-center justify-between ${
              selectedRule === 'alphabetical' ? 'border-2 border-primary bg-secondary-container/10' : 'border-outline-variant bg-surface-container-lowest'
            }`}
          >
            <div>
              <h3 className="font-bold text-xs md:text-sm text-primary mb-0.5">Alphabetical (A - Z)</h3>
              <p className="text-xs text-on-surface-variant">Sort by last name alphabetically.</p>
            </div>
            {selectedRule === 'alphabetical' && (
              <span className="material-symbols-outlined text-secondary text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            )}
          </div>

          <div 
            onClick={() => setSelectedRule('manual')}
            className={`p-4 rounded-xl border cursor-pointer transition-all shadow-sm flex items-center justify-between ${
              selectedRule === 'manual' ? 'border-2 border-primary bg-secondary-container/10' : 'border-outline-variant bg-surface-container-lowest'
            }`}
          >
            <div>
              <h3 className="font-bold text-xs md:text-sm text-primary mb-0.5">Manual Static Order</h3>
              <p className="text-xs text-on-surface-variant">Fixed order defined by the administrator in the registry.</p>
            </div>
            {selectedRule === 'manual' && (
              <span className="material-symbols-outlined text-secondary text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-between items-center pt-2">
          <button 
            type="button" 
            onClick={() => navigate(-1)}
            className="px-5 py-2.5 border border-outline-variant text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button 
            type="button" 
            onClick={handleApply}
            className="px-6 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary transition-all shadow-md"
          >
            Apply Ordering Rule
          </button>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
