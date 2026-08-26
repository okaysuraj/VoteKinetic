import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileTopBar } from '../../components/MobileTopBar';
import { MobileBottomNav } from '../../components/MobileBottomNav';

export const ImportVotersUpload = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleImport = () => {
    if (!file) {
      alert('Please select a CSV file first.');
      return;
    }
    alert(`File "${file.name}" imported.`);
    navigate('/admin/voters');
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col font-sans">
      {/* Mobile TopBar */}
      <MobileTopBar
        actions={[
          { icon: 'close', onClick: () => navigate('/admin/voters') },
        ]}
      />

      {/* Desktop TopNavBar */}
      <header className="bg-surface border-b border-outline-variant w-full sticky top-0 z-50 hidden md:block">
        <div className="flex justify-between items-center px-6 md:px-10 py-4 w-full max-w-[1440px] mx-auto">
          <div className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => navigate('/admin/dashboard')}>
            VOTEKINETIC
          </div>
          <button onClick={() => navigate('/admin/voters')} className="material-symbols-outlined text-on-surface-variant">close</button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-[800px] w-full mx-auto px-4 py-6 md:py-8 flex flex-col gap-6 mobile-page">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-1">Batch Import Voters</h1>
          <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed">
            Upload CSV roster to batch-enroll verified citizen credentials.
          </p>
        </div>

        {/* Upload Card */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 md:p-8 shadow-sm space-y-4">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept=".csv,.xlsx" 
            className="hidden" 
          />
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-outline-variant rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary hover:bg-secondary-container/10 transition-all"
          >
            <span className="material-symbols-outlined text-[44px] text-primary mb-2">cloud_upload</span>
            <p className="font-bold text-xs md:text-sm text-primary mb-1">
              {file ? file.name : 'Tap to select CSV voter roll file'}
            </p>
            <p className="text-[11px] text-on-surface-variant">Supported formats: CSV, XLSX (Max 50MB)</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-between items-center pt-2">
          <button 
            type="button" 
            onClick={() => navigate('/admin/voters')}
            className="px-5 py-2.5 border border-outline-variant text-on-surface font-bold text-xs rounded-lg hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button 
            type="button" 
            onClick={handleImport}
            disabled={!file}
            className="px-6 py-2.5 bg-primary text-white font-bold text-xs rounded-lg hover:bg-secondary transition-all shadow-md disabled:opacity-50"
          >
            Process Voter Roll
          </button>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav role="admin" />
    </div>
  );
};
