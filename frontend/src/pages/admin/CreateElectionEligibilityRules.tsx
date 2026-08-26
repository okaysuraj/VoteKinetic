import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const CreateElectionEligibilityRules = () => {
  const navigate = useNavigate();
  const [mfaRequired, setMfaRequired] = useState(true);
  const [biometricRequired, setBiometricRequired] = useState(false);
  const [domains, setDomains] = useState(['@state.gov', '@agency.gov']);
  const [newDomain, setNewDomain] = useState('');

  const handleAddDomain = () => {
    if (newDomain.trim() && !domains.includes(newDomain.trim())) {
      const formatted = newDomain.startsWith('@') ? newDomain.trim() : `@${newDomain.trim()}`;
      setDomains([...domains, formatted]);
      setNewDomain('');
    }
  };

  const handleRemoveDomain = (d: string) => {
    setDomains(domains.filter(item => item !== d));
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'close', onClick: () => navigate('/admin/dashboard') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/admin/dashboard')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-10 flex flex-col gap-6 mobile-page">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-secondary mb-1 block">
            STEP 4 OF 6
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Eligibility Rules</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Configure who can participate in this election. All voter data is encrypted at rest.
          </p>
        </div>

        {/* Form Sections */}
        <div className="space-y-4">
          {/* Email Domain Restrictions */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
            <h3 className="font-bold text-xs md:text-sm text-primary">Allowed Email Domains</h3>
            
            <div className="flex gap-2">
              <input 
                type="text"
                placeholder="@organization.gov"
                value={newDomain}
                onChange={(e) => setNewDomain(e.target.value)}
                className="flex-grow px-3 py-2 bg-white border border-outline-variant rounded-lg text-xs"
              />
              <button 
                type="button"
                onClick={handleAddDomain}
                className="px-4 py-2 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary"
              >
                Add
              </button>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {domains.map((domain) => (
                <span key={domain} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-semibold">
                  {domain}
                  <button type="button" onClick={() => handleRemoveDomain(domain)} className="hover:text-error">
                    <span className="material-symbols-outlined text-[14px]">close</span>
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Authentication Requirements */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm space-y-3">
            <h3 className="font-bold text-xs md:text-sm text-primary">Voter Authentication Requirements</h3>
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-primary">Mandatory Two-Factor Auth</p>
                <p className="text-[10px] text-on-surface-variant">Require OTP on top of citizen credentials</p>
              </div>
              <input 
                type="checkbox"
                checked={mfaRequired}
                onChange={(e) => setMfaRequired(e.target.checked)}
                className="w-4 h-4 rounded text-primary focus:ring-primary"
              />
            </div>

            <div className="flex items-center justify-between border-t border-outline-variant/40 pt-2.5">
              <div>
                <p className="text-xs font-bold text-primary">Biometric Hardware Verification</p>
                <p className="text-[10px] text-on-surface-variant">Require device passkey or fingerprint sensor</p>
              </div>
              <input 
                type="checkbox"
                checked={biometricRequired}
                onChange={(e) => setBiometricRequired(e.target.checked)}
                className="w-4 h-4 rounded text-primary focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Bottom Buttons */}
        <div className="flex justify-between items-center pt-2">
          <button 
            type="button" 
            onClick={() => navigate('/admin/create-election/step-3')}
            className="px-5 py-2.5 border border-outline-variant bg-white text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low transition-colors"
          >
            Back
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/admin/create-election/step-5')}
            className="px-6 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary active:scale-95 transition-all flex items-center gap-1.5 shadow-sm"
          >
            <span>Next: Security</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </button>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
