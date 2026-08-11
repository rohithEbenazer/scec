import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Activity, FileText, Database } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-white font-bold text-base">
            <Activity className="w-5 h-5 text-sky-400" />
            Medical Research Platform
          </div>
          <p className="text-slate-400 leading-relaxed">
            Enterprise decision-support and educational system for organizing, researching, comparing, and interpreting laboratory diagnostics with source grounding.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Core Modules</h4>
          <ul className="space-y-2">
            <li><Link to="/tests" className="hover:text-sky-400 transition-colors">Test Catalog (110+ Tests)</Link></li>
            <li><Link to="/categories" className="hover:text-sky-400 transition-colors">14 Medical Categories</Link></li>
            <li><Link to="/compare" className="hover:text-sky-400 transition-colors">Side-by-Side Test Comparison</Link></li>
            <li><Link to="/panels" className="hover:text-sky-400 transition-colors">Diagnostic Panel Builder</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Patient & Clinician Tools</h4>
          <ul className="space-y-2">
            <li><Link to="/upload" className="hover:text-sky-400 transition-colors">Report OCR Extractor</Link></li>
            <li><Link to="/reports/rep_sample/trends" className="hover:text-sky-400 transition-colors">Longitudinal Trend Dashboard</Link></li>
            <li><Link to="/sources" className="hover:text-sky-400 transition-colors">5-Tier Source Directory</Link></li>
            <li><Link to="/admin" className="hover:text-sky-400 transition-colors">Audit & Content Management</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-3">Medical Reliability</h4>
          <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" /> Tier 1-3 Verified Sources Only
            </div>
            <p className="text-[11px] text-slate-400">
              Grounded on CDC, WHO, NIH MedlinePlus, AACC, Mayo Clinic, and peer-reviewed clinical guidelines.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-900 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          &copy; {new Date().getFullYear()} Medical Test Analysis & Research Platform. Educational Decision Support Tool.
        </div>
        <div className="flex gap-4">
          <Link to="/sources" className="hover:text-slate-200">Source Attributions</Link>
          <span>&bull;</span>
          <span className="text-amber-400">Non-Diagnostic Operational Guarantee</span>
        </div>
      </div>
    </footer>
  );
}
