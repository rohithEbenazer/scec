import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, CheckCircle, AlertCircle, Shield, Activity } from 'lucide-react';
import VerificationModal from '../components/VerificationModal';
import { uploadFile, fetchJson } from '../api/client';

export default function ReportUploadPage() {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [extractedReport, setExtractedReport] = useState(null);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Please select a PDF or image lab report file first.');
      return;
    }

    setUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await uploadFile('/reports/upload', formData);
      setExtractedReport(res.data);
      setShowVerifyModal(true);
    } catch (err) {
      setError(err.message || 'Error processing report file.');
    } finally {
      setUploading(false);
    }
  };

  const handleConfirmVerification = async (verifiedResults) => {
    try {
      setShowVerifyModal(false);
      // Save verified results
      await fetchJson(`/reports/${extractedReport._id}/verify`, {
        method: 'POST',
        body: JSON.stringify({ results: verifiedResults })
      });
      // Navigate to detailed report analysis view
      navigate(`/reports/${extractedReport._id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="space-y-8 py-6 max-w-3xl mx-auto">
      <div className="text-center space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 flex items-center justify-center gap-2">
          <Upload className="w-6 h-6 text-sky-400" /> Patient Medical Report Extraction
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          Upload PDF or image lab reports (PNG, JPG). Our extraction engine parses test names, values, units, and laboratory reference intervals.
        </p>
      </div>

      {/* Upload Dropzone Form */}
      <form onSubmit={handleUpload} className="glass-panel p-8 rounded-3xl border border-slate-800 space-y-6 text-center">
        <div className="border-2 border-dashed border-slate-700 hover:border-sky-500/50 rounded-2xl p-8 bg-slate-950/60 transition-colors cursor-pointer relative">
          <input
            type="file"
            accept=".pdf,.png,.jpg,.jpeg"
            onChange={handleFileChange}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />
          <div className="space-y-3 pointer-events-none">
            <div className="w-14 h-14 rounded-2xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center mx-auto">
              <FileText className="w-7 h-7" />
            </div>
            {file ? (
              <div>
                <p className="text-sm font-bold text-sky-400">{file.name}</p>
                <p className="text-xs text-slate-400 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            ) : (
              <div>
                <p className="text-sm font-semibold text-slate-200">Drag & drop your lab report here, or click to browse</p>
                <p className="text-xs text-slate-500 mt-1">Supports PDF, PNG, JPG, JPEG (Max 15MB)</p>
              </div>
            )}
          </div>
        </div>

        {error && (
          <div className="p-3 bg-rose-950/50 border border-rose-500/30 rounded-xl text-xs text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={uploading}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-slate-950 font-bold text-sm shadow-xl shadow-sky-500/10 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
        >
          {uploading ? (
            <>
              <Activity className="w-4 h-4 animate-spin" /> Processing OCR & Table Detection...
            </>
          ) : (
            <>
              <Upload className="w-4 h-4" /> Process & Verify Extracted Report
            </>
          )}
        </button>

        <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-[11px] text-slate-400 flex items-center justify-center gap-2">
          <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>HIPAA Secure Upload: Uploaded files are processed with AES-256 encryption. Zero PHI in logs.</span>
        </div>
      </form>

      {/* Mandatory Verification Modal */}
      {showVerifyModal && extractedReport && (
        <VerificationModal
          results={extractedReport.results}
          onConfirm={handleConfirmVerification}
          onClose={() => setShowVerifyModal(false)}
        />
      )}
    </div>
  );
}
