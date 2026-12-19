// Cryptographic Vote Receipt and Audit Proof View.

import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CivicHeader } from '../components/CivicHeader';
import { CivicFooter } from '../components/CivicFooter';
import { BrutalistButton } from '../components/ui/BrutalistButton';
import { StatusStamp } from '../components/ui/StatusStamp';
import { Printer, Copy, Check, ArrowRight, QrCode } from 'lucide-react';

/**
 * VoteReceipt component displaying cryptographic proof of ballot inclusion.
 */
export const VoteReceipt: React.FC = () => {

  const navigate = useNavigate();
  const location = useLocation();
  const [copied, setCopied] = useState(false);
  const receiptId: string | undefined = location.state?.receiptId;
  const electionTitle: string = location.state?.electionTitle || 'Election Ballot Receipt';
  const timestamp = new Date().toUTCString();

  const handleCopy = () => {
    if (!receiptId) return;
    navigator.clipboard.writeText(receiptId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  if (!receiptId) {
    return (
      <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
        <CivicHeader currentElectionTitle={electionTitle} />
        <main className="max-w-2xl mx-auto px-4 md:px-8 py-16 w-full flex-grow flex flex-col items-center justify-center gap-6">
          <div className="w-full bg-paper border-2 border-ink shadow-brutal p-8 text-center space-y-4">
            <StatusStamp status="pending" label="NO ACTIVE RECEIPT" size="sm" />
            <h1 className="font-display font-extrabold text-2xl uppercase">Receipt unavailable</h1>
            <p className="font-sans text-sm text-ink-secondary">
              Receipts are returned once when your ballot is submitted and are not stored on the server against your identity.
            </p>
            <BrutalistButton variant="primary" size="md" onClick={() => navigate('/dashboard')} iconRight={<ArrowRight size={16} />}>
              RETURN TO DASHBOARD
            </BrutalistButton>
          </div>
        </main>
        <CivicFooter />
      </div>
    );
  }

  return (
    <div className="bg-canvas text-ink min-h-screen flex flex-col font-sans selection:bg-ink selection:text-paper mobile-page">
      <CivicHeader currentElectionTitle={electionTitle} />

      <main className="max-w-2xl mx-auto px-4 md:px-8 py-10 w-full flex-grow flex flex-col items-center gap-6">
        {/* Step Indicator Header */}
        <div className="w-full flex items-center justify-between border-b-2 border-ink pb-3 no-print">
          <div className="flex items-center gap-2 font-mono text-xs">
            <span className="bg-civic-green text-paper px-2.5 py-1 font-bold">
              STEP 03 / 03
            </span>
            <span className="font-bold text-ink uppercase">
              OFFICIAL RECEIPT ISSUED
            </span>
          </div>
          <StatusStamp status="verified" label="BALLOT SEALED" size="sm" />
        </div>

        {/* Physical Cryptographic Paper Receipt Card */}
        <div className="w-full relative shadow-brutal-lg receipt-card">
          {/* Jagged Perforation Top */}
          <div className="receipt-tear-top" />

          {/* Receipt Body */}
          <div className="bg-paper border-x-2 border-ink px-6 md:px-10 py-8 space-y-6">
            {/* Header Voucher Brand */}
            <div className="border-b-2 border-dashed border-ink pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-ink text-paper font-display font-bold text-xs flex items-center justify-center">
                    VK
                  </div>
                  <span className="font-display font-extrabold text-lg uppercase tracking-tight text-ink">
                    VOTEKINETIC
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted block">
                  IMMUTABLE CIVIC BALLOT VOUCHER
                </span>
              </div>

              {/* Official Seal Stamp */}
              <div className="civic-stamp px-3 py-1.5 bg-canvas text-center text-xs text-ink shrink-0">
                [RECORDED]
              </div>
            </div>

            {/* Election & Timestamp Info */}
            <div className="space-y-3 text-xs font-mono">
              <div className="flex flex-col sm:flex-row sm:justify-between border-b border-wire-hairline pb-2 gap-1">
                <span className="text-ink-muted uppercase">ELECTION DOCKET:</span>
                <span className="font-bold text-ink uppercase">{electionTitle}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:justify-between border-b border-wire-hairline pb-2 gap-1">
                <span className="text-ink-muted uppercase">TIMESTAMP (UTC):</span>
                <span className="font-bold text-ink">{timestamp}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:justify-between border-b border-wire-hairline pb-2 gap-1">
                <span className="text-ink-muted uppercase">RECORDING PROTOCOL:</span>
                <span className="font-bold text-ink">ANONYMOUS SHA-256 COMMITMENT</span>
              </div>
            </div>

            {/* Primary Serial Voucher ID */}
            <div className="p-4 bg-canvas border-2 border-ink space-y-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted block">
                OFFICIAL CRYPTOGRAPHIC RECEIPT SERIAL:
              </span>
              <div className="flex items-center justify-between gap-2">
                <code className="font-mono font-bold text-sm sm:text-base text-ink break-all">
                  {receiptId}
                </code>
                <button
                  onClick={handleCopy}
                  className="p-1.5 border border-wire-subtle bg-paper hover:bg-canvas text-ink shrink-0 no-print"
                  title="Copy receipt ID"
                >
                  {copied ? <Check size={16} className="text-civic-green" /> : <Copy size={16} />}
                </button>
              </div>
            </div>

            {/* Commitment Hash Info */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center pt-2">
              <div className="sm:col-span-8 space-y-2">
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink-muted block">
                  SHA-256 BALLOT DIGEST:
                </span>
                <div className="p-2.5 bg-canvas border border-wire-subtle font-mono text-[11px] text-ink break-all leading-tight">
                  {receiptId}
                </div>
                <p className="font-sans text-[11px] text-ink-muted leading-relaxed">
                  Keep this voucher for your records. This SHA-256 digest is computed from your encrypted ballot ciphertext and is not linked to your account identity.
                </p>
              </div>

              {/* High Contrast Machine Readable Verification Matrix */}
              <div className="sm:col-span-4 flex flex-col items-center justify-center p-3 border-2 border-ink bg-canvas">
                <QrCode size={72} strokeWidth={1.5} className="text-ink" />
                <span className="font-mono text-[9px] uppercase tracking-wider text-ink-muted mt-1 text-center font-bold">
                  SCAN TO AUDIT
                </span>
              </div>
            </div>

            {/* Micro Legal Strip */}
            <div className="border-t-2 border-dashed border-ink pt-4 text-[10px] font-mono text-ink-muted text-center uppercase tracking-wider">
              END-TO-END VERIFIABLE (E2EV) PROTOCOL // DO NOT DISCARD
            </div>
          </div>

          {/* Jagged Perforation Bottom */}
          <div className="receipt-tear-bottom" />
        </div>

        {/* Action Controls */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 no-print">
          <div className="flex gap-2 w-full sm:w-auto">
            <BrutalistButton
              variant="secondary"
              size="md"
              onClick={handlePrint}
              iconLeft={<Printer size={16} />}
              className="flex-1 sm:flex-none"
            >
              PRINT VOUCHER
            </BrutalistButton>

            <BrutalistButton
              variant="secondary"
              size="md"
              onClick={handleCopy}
              iconLeft={copied ? <Check size={16} className="text-civic-green" /> : <Copy size={16} />}
              className="flex-1 sm:flex-none"
            >
              {copied ? "COPIED" : "COPY HASH"}
            </BrutalistButton>
          </div>

          <BrutalistButton
            variant="civic"
            size="md"
            onClick={() => navigate('/dashboard')}
            iconRight={<ArrowRight size={16} />}
            className="w-full sm:w-auto"
          >
            RETURN TO DASHBOARD
          </BrutalistButton>
        </div>
      </main>

      <CivicFooter />
    </div>
  );
};
