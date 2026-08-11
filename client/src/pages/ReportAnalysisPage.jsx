import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Activity, ShieldAlert, FileText, CheckCircle, HelpCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import CitationBox from '../components/CitationBox';
import SafetyAlert from '../components/SafetyAlert';
import { fetchJson } from '../api/client';

export default function ReportAnalysisPage() {
  const { id } = useParams();
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function runAnalysis() {
      setLoading(true);
      try {
        const res = await fetchJson(`/reports/${id}/analyze`, { method: 'POST' });
        setAnalysis(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    runAnalysis();
  }, [id]);

  if (loading) {
    return (
      <div className="p-16 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
        <Activity className="w-5 h-5 animate-spin text-sky-400" /> Executing clinical decision-support interpretation...
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="glass-panel p-12 text-center rounded-2xl border border-slate-800 space-y-3 my-8">
        <AlertTriangle className="w-8 h-8 text-rose-400 mx-auto" />
        <h2 className="text-lg font-bold text-slate-100">Unable to Analyze Report</h2>
        <p className="text-xs text-slate-400">{error || 'Please upload a report first.'}</p>
        <Link to="/upload" className="inline-block px-4 py-2 bg-sky-500 text-slate-950 text-xs font-bold rounded-xl">
          Go to Upload Page
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-6 max-w-5xl mx-auto">
      {/* Disclaimer Top Box */}
      <div className="p-4 bg-amber-950/40 rounded-2xl border border-amber-500/30 text-xs text-amber-200 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong className="block text-amber-300 font-bold mb-0.5">Non-Diagnostic Educational Analysis Boundary</strong>
          {analysis.disclaimer}
        </div>
      </div>

      {/* Analysis Overview Header */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-mono font-bold text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
            Report ID: {analysis.reportId}
          </span>
          <span className="text-xs text-slate-400 font-mono">
            Analyzed: {new Date(analysis.analysisTimestamp).toLocaleString()}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">Laboratory Report Results Breakdown</h1>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{analysis.overallSummary}</p>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to={`/reports/${analysis.reportId}/trends`}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-bold rounded-xl border border-slate-700 flex items-center gap-1.5"
          >
            <Activity className="w-4 h-4" /> View Longitudinal Trends <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={async () => {
              try {
                const res = await fetchJson(`/reports/${analysis.reportId}/fhir`);
                const jsonStr = JSON.stringify(res.data, null, 2);
                const blob = new Blob([jsonStr], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `fhir_report_${analysis.reportId}.json`;
                a.click();
              } catch (err) {
                alert('Error generating FHIR R4 Bundle: ' + err.message);
              }
            }}
            className="px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-xl border border-emerald-500/30 flex items-center gap-1.5"
          >
            <FileText className="w-4 h-4" /> Export HL7 FHIR R4 Bundle
          </button>
        </div>
      </div>

      {/* Critical Alerts Banner */}
      {analysis.criticalAlerts && analysis.criticalAlerts.length > 0 && (
        <SafetyAlert message={analysis.criticalAlerts.join(' | ')} />
      )}

      {/* Extracted Analytes Breakdown Cards */}
      <div className="space-y-6">
        <h2 className="text-lg font-bold text-slate-200">Individual Analyte Interpretations ({analysis.analyteInterpretations.length})</h2>

        <div className="space-y-4">
          {analysis.analyteInterpretations.map((item, idx) => {
            const isAbnormal = item.status !== 'normal';
            const badgeClass = item.status === 'low' ? 'badge-low' : item.status === 'high' ? 'badge-high' : 'badge-normal';

            return (
              <div key={idx} className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800/80 pb-4">
                  <div>
                    <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                      {item.testName}
                      {item.canonicalSlug && (
                        <Link to={`/tests/${item.canonicalSlug}`} className="text-xs text-sky-400 hover:underline">
                          (View Canonical Test Profile)
                        </Link>
                      )}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">Laboratory Reference Interval: <strong className="text-slate-200 font-mono">{item.labReferenceRange}</strong></p>
                  </div>

                  <div className="text-right">
                    <div className="text-lg font-extrabold font-mono text-white">
                      {item.reportedValue} <span className="text-xs text-slate-400">{item.unit}</span>
                    </div>
                    <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wider inline-block mt-1 ${badgeClass}`}>
                      {item.statusLabel}
                    </span>
                  </div>
                </div>

                {/* Explanation */}
                <div className="space-y-2 text-xs text-slate-300">
                  <strong className="text-slate-200 font-semibold block">What this result means relative to the lab's range:</strong>
                  <p className="leading-relaxed bg-slate-950 p-3 rounded-xl border border-slate-800">{item.explanation}</p>
                </div>

                {/* Non-Disease Factors & Questions for Doctor */}
                {isAbnormal && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs pt-2">
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                      <strong className="text-amber-400 font-semibold block">Confounding / Non-Disease Factors to Consider:</strong>
                      <ul className="list-disc list-inside text-slate-400 space-y-1">
                        {item.possibleNonDiagnosticFactors.map((f, fIdx) => (
                          <li key={fIdx}>{f}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1">
                      <strong className="text-sky-400 font-semibold block">Suggested Questions for Your Healthcare Provider:</strong>
                      <ul className="list-disc list-inside text-slate-400 space-y-1">
                        {item.questionsForClinician.map((q, qIdx) => (
                          <li key={qIdx}>{q}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Source Citation */}
                <CitationBox sources={item.sources} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
