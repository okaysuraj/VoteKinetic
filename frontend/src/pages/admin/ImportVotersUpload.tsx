import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { adminApi } from '../../api/admin';
import { electionApi } from '../../api/elections';
import { CivicHeader } from '../../components/CivicHeader';
import { CivicFooter } from '../../components/CivicFooter';
import { MobileBottomNav } from '../../components/MobileBottomNav';
import { BrutalistButton } from '../../components/ui/BrutalistButton';
import { CivicCard } from '../../components/ui/CivicCard';
import { StatusStamp } from '../../components/ui/StatusStamp';
import { ArrowLeft, UploadCloud, FileSpreadsheet, Download, CheckCircle2, ShieldCheck } from 'lucide-react';

export const ImportVotersUpload: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [elections, setElections] = useState<any[]>([]);
  const [selectedElectionId, setSelectedElectionId] = useState(searchParams.get('electionId') || '');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (user) {
      electionApi.listAll(user)
        .then(res => {
          const list = res.elections || [];
          setElections(list);
          if (!selectedElectionId && list.length > 0) {
            setSelectedElectionId(list[0].id);
          }
        })
        .catch(err => console.error('Failed to load elections', err));
    }
  }, [user]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleImport = async () => {
    if (!file || !user) return;
    if (!selectedElectionId) {
      setError('Please select an election docket for enrollment.');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      const reader = new FileReader();
      reader.onload = async (event) => {
        const csvContent = event.target?.result as string;
        try {
          await adminApi.importVoters(user, selectedElectionId, csvContent);
          setSuccessMsg('Voters successfully registered.');
          setTimeout(() => navigate('/admin/voters'), 1000);
        } catch (apiErr: any) {
          setError(apiErr?.error || apiErr?.message || 'Failed to import voters.');
          setIsProcessing(false);
        }
      };
      reader.readAsText(file);
    } catch (err: any) {
      setError(err?.message || 'Failed to read CSV file.');
      setIsProcessing(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader />

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8 w-full flex-grow flex flex-col gap-6">
        {/* Navigation Bar */}
        <div className="flex items-center justify-between border-b-2 border-ink pb-3">
          <Link
            to="/admin/voters"
            className="font-mono text-xs font-bold text-ink hover:text-ink-secondary flex items-center gap-1.5 uppercase transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Voter Registry</span>
          </Link>
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="text-ink-muted">BATCH ENGINE:</span>
            <span className="bg-ink text-paper px-2 py-0.5 font-bold">SHA-256 CSV PARSER</span>
          </div>
        </div>

        {/* Upload Card */}
        <CivicCard
          headerPrefix="// ELECTORATE ROLL INGESTION"
          title="BATCH IMPORT VOTER REGISTRY"
          shadow="lg"
        >
          <div className="space-y-6">
            <div className="border-b border-wire-hairline pb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-ink uppercase">
                  CSV Roster Ingestion
                </h2>
                <p className="font-sans text-xs md:text-sm text-ink-secondary mt-1">
                  Upload an accredited citizen roster file to generate blinded public key credentials.
                </p>
              </div>
              <StatusStamp status="active" label="PARSER READY" />
            </div>

            {/* Template Download Card */}
            <div className="bg-canvas border-2 border-ink p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <FileSpreadsheet size={24} className="text-ink flex-shrink-0" />
                <div>
                  <span className="font-mono text-xs font-bold uppercase text-ink block">
                    Official Precinct Schema Specification (.CSV)
                  </span>
                  <p className="font-sans text-xs text-ink-secondary">
                    Requires columns: `citizen_id`, `legal_name`, `email`, `precinct_code`, `enclave_pubkey`
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => alert('Downloading official template voter_manifest_template.csv')}
                className="font-mono text-xs font-bold border-2 border-ink bg-paper px-3 py-1.5 hover:bg-ink hover:text-paper transition-colors flex items-center gap-1.5 self-start sm:self-auto flex-shrink-0"
              >
                <Download size={13} />
                <span>TEMPLATE CSV</span>
              </button>
            </div>

            {/* Drag & Drop File Container */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept=".csv,.xlsx"
              className="hidden"
            />
            <div
              onClick={() => fileInputRef.current?.click()}
              className={`border-4 border-dashed border-ink p-8 text-center cursor-pointer transition-all ${
                file ? 'bg-paper shadow-brutal-sm' : 'bg-canvas hover:bg-bone'
              }`}
            >
              <div className="w-16 h-16 border-2 border-ink bg-paper mx-auto mb-3 flex items-center justify-center">
                <UploadCloud size={32} className="text-ink" />
              </div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-ink mb-1">
                {file ? `Selected: ${file.name}` : 'CLICK TO SELECT CSV VOTER ROSTER FILE'}
              </p>
              <p className="font-sans text-xs text-ink-secondary">
                Supported formats: RFC-4180 CSV, XLSX (Maximum batch size: 250,000 electors)
              </p>
            </div>

            {file && (
              <div className="border-2 border-ink p-3 bg-paper font-mono text-xs flex justify-between items-center">
                <span className="font-bold text-ink">
                  FILE SIZE: {(file.size / 1024).toFixed(1)} KB
                </span>
                <span className="text-ink-secondary">
                  READY FOR PARSING & CRYPTOGRAPHIC INGESTION
                </span>
              </div>
            )}

            {/* Cryptographic Compliance Warning */}
            <div className="bg-canvas border-2 border-ink p-4 flex items-start gap-3 text-xs">
              <ShieldCheck size={18} className="text-ink flex-shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono font-bold uppercase text-ink">Privacy & Blind Ingestion Safeguard</span>
                <p className="font-sans text-ink-secondary">
                  Each enrolled citizen record generates a zero-knowledge credential challenge. Raw identity records are never exposed to validator nodes.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-4 border-t-2 border-ink">
              <BrutalistButton
                type="button"
                variant="outline"
                onClick={() => navigate('/admin/voters')}
                icon={<ArrowLeft size={16} />}
              >
                CANCEL
              </BrutalistButton>
              <BrutalistButton
                type="button"
                variant="primary"
                disabled={!file || isProcessing}
                onClick={handleImport}
                icon={<CheckCircle2 size={16} />}
              >
                {isProcessing ? 'PARSING & COMMITTING TO LEDGER...' : 'PROCESS VOTER ROLL'}
              </BrutalistButton>
            </div>
          </div>
        </CivicCard>
      </main>

      <CivicFooter />
      <MobileBottomNav role="admin" />
    </div>
  );
};
