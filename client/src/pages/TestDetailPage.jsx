import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Activity,
  Clock,
  TestTube,
  ShieldAlert,
  HelpCircle,
  FileText,
  CheckCircle,
  AlertCircle,
  BookOpen,
  UserCheck,
  Stethoscope,
  Layers
} from 'lucide-react';
import CitationBox from '../components/CitationBox';
import SafetyAlert from '../components/SafetyAlert';
import { fetchJson } from '../api/client';

export default function TestDetailPage() {
  const { slug } = useParams();
  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('patient'); // 'patient' or 'clinician'

  useEffect(() => {
    async function loadTest() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetchJson(`/tests/${slug}`);
        setTest(res.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadTest();
  }, [slug]);

  if (loading) {
    return (
      <div className="p-16 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
        <Activity className="w-5 h-5 animate-spin text-sky-400" /> Retrieving verified test profile...
      </div>
    );
  }

  if (error || !test) {
    return (
      <div className="glass-panel p-12 text-center rounded-2xl border border-slate-800 space-y-3 my-8">
        <AlertCircle className="w-8 h-8 text-rose-400 mx-auto" />
        <h2 className="text-lg font-bold text-slate-100">Medical Test Profile Not Found</h2>
        <p className="text-xs text-slate-400">{error || 'The requested test could not be located in our verified database.'}</p>
        <Link to="/tests" className="inline-block px-4 py-2 bg-sky-500 text-slate-950 text-xs font-bold rounded-xl">
          Back to Test Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 py-6 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
            {test.category && test.category.join(' • ')}
          </span>
          <span className="text-xs text-slate-400 font-mono">
            LOINC: <strong className="text-slate-200">{test.loincCode || 'N/A'}</strong> | Verified: {test.lastVerified}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          {test.canonicalName}
        </h1>

        {test.abbreviations && test.abbreviations.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold">Common Abbreviations:</span>
            {test.abbreviations.map((a) => (
              <span key={a} className="bg-slate-900 px-2 py-0.5 rounded border border-slate-800 font-mono text-sky-300">
                {a}
              </span>
            ))}
          </div>
        )}

        <p className="text-sm text-slate-300 leading-relaxed pt-2">
          {test.purpose}
        </p>

        {/* View Perspective Toggle */}
        <div className="flex items-center gap-3 pt-4 border-t border-slate-800/80">
          <button
            onClick={() => setActiveTab('patient')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              activeTab === 'patient'
                ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <UserCheck className="w-4 h-4" /> Patient-Friendly View
          </button>
          <button
            onClick={() => setActiveTab('clinician')}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
              activeTab === 'clinician'
                ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            <Stethoscope className="w-4 h-4" /> Clinician Detailed View
          </button>
        </div>
      </div>

      {/* perspective Explanation Box */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800">
        <h3 className="text-sm font-bold text-slate-200 mb-2 flex items-center gap-2">
          {activeTab === 'patient' ? <UserCheck className="w-4 h-4 text-sky-400" /> : <Stethoscope className="w-4 h-4 text-emerald-400" />}
          {activeTab === 'patient' ? 'Patient Explanation' : 'Detailed Pathophysiological Explanation'}
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line">
          {activeTab === 'patient' ? test.patientExplanation : test.clinicianExplanation}
        </p>
      </div>

      {/* Critical STAT Warning if applicable */}
      {test.emergencyRelevance === 'critical' && (
        <SafetyAlert message="This test is classified under STAT emergency relevance. Significantly abnormal results require immediate clinical triage." />
      )}

      {/* 23-Section Key Specifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Specimen & Collection */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2 border-b border-slate-800 pb-3">
            <TestTube className="w-4 h-4 text-sky-400" /> Sample Collection & Preparation
          </h3>
          
          <div className="space-y-3 text-xs">
            <div>
              <span className="text-slate-400 font-medium">Specimen Required:</span>
              <p className="text-slate-200 font-semibold mt-0.5">{test.specimenType.join(', ')}</p>
            </div>
            <div>
              <span className="text-slate-400 font-medium">Collection Method & Tube:</span>
              <p className="text-slate-200 mt-0.5">{test.collectionMethod} ({test.collectionTube || 'Standard'})</p>
            </div>
            <div>
              <span className="text-slate-400 font-medium">Fasting Requirement:</span>
              <p className="text-slate-200 mt-0.5">
                {test.fastingRequired
                  ? `Yes, strict water-only fast required for ${test.fastingDurationHours || 8} hours.`
                  : 'No special fasting required.'}
              </p>
            </div>
            <div>
              <span className="text-slate-400 font-medium">Patient Preparation:</span>
              <p className="text-slate-200 mt-0.5">{test.preparation}</p>
            </div>
            <div>
              <span className="text-slate-400 font-medium">Turnaround Time:</span>
              <p className="text-slate-200 font-mono mt-0.5">{test.turnaroundTime}</p>
            </div>
          </div>
        </div>

        {/* Clinical Uses */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2 border-b border-slate-800 pb-3">
            <Stethoscope className="w-4 h-4 text-emerald-400" /> Typical Clinical Indications
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <span className="text-emerald-400 font-semibold">Screening Use:</span>
              <p className="text-slate-300 mt-0.5">{test.clinicalUses?.screeningUse}</p>
            </div>
            <div>
              <span className="text-sky-400 font-semibold">Diagnostic Use:</span>
              <p className="text-slate-300 mt-0.5">{test.clinicalUses?.diagnosticUse}</p>
            </div>
            <div>
              <span className="text-purple-400 font-semibold">Monitoring Use:</span>
              <p className="text-slate-300 mt-0.5">{test.clinicalUses?.monitoringUse}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Baseline Reference Ranges */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
          <Activity className="w-4 h-4 text-sky-400" /> Typical Baseline Reference Ranges
        </h3>
        <p className="text-xs text-amber-400">
          Note: Reference ranges vary according to laboratory, analytical method, age, and sex. Always use the reference interval printed on your actual lab report.
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-950">
                <th className="p-3">Parameter / Unit</th>
                <th className="p-3">Male Range</th>
                <th className="p-3">Female Range</th>
                <th className="p-3">Qualitative Threshold</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {test.defaultReferenceRanges && test.defaultReferenceRanges.map((r, i) => (
                <tr key={i} className="hover:bg-slate-900/50">
                  <td className="p-3 font-semibold text-slate-200">{r.unit}</td>
                  <td className="p-3 font-mono text-sky-300">{r.maleMin !== undefined ? `${r.maleMin} – ${r.maleMax}` : '—'}</td>
                  <td className="p-3 font-mono text-emerald-300">{r.femaleMin !== undefined ? `${r.femaleMin} – ${r.femaleMax}` : '—'}</td>
                  <td className="p-3 text-slate-400 font-mono">{r.qualitative || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {test.criticalValues && (
          <div className="p-3 bg-rose-950/40 rounded-xl border border-rose-500/30 text-xs text-rose-200">
            <strong>Critical Alert Action Threshold:</strong> {test.criticalValues.actionInstruction}
          </div>
        )}
      </div>

      {/* Result Interpretation Meaning */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-rose-900/30 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" /> What High Results May Indicate
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">{test.highResultMeaning}</p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-amber-900/30 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" /> What Low Results May Indicate
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">{test.lowResultMeaning}</p>
        </div>
      </div>

      {/* False Positives & False Negatives */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-slate-200">Confounding Factors, False Positives & False Negatives</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="font-semibold text-amber-400 block mb-1">False Positive Drivers:</span>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              {test.falsePositiveFactors && test.falsePositiveFactors.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </div>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800">
            <span className="font-semibold text-rose-400 block mb-1">False Negative Drivers:</span>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              {test.falseNegativeFactors && test.falseNegativeFactors.map((f, i) => <li key={i}>{f}</li>)}
            </ul>
          </div>
        </div>
      </div>

      {/* Analyte Unit Converter Tool */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
          <Activity className="w-4 h-4 text-sky-400" /> Analyte-Aware Unit Conversion Calculator
        </h3>
        <p className="text-xs text-slate-400">
          Convert values for this test between US Conventional and SI Metric units using analyte-specific molecular weight stoichiometry.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end pt-2">
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">Value to Convert</label>
            <input
              type="number"
              defaultValue={100}
              id="converterValueInput"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">From Unit</label>
            <input
              type="text"
              defaultValue={test.defaultReferenceRanges && test.defaultReferenceRanges[0] ? test.defaultReferenceRanges[0].unit : 'mg/dL'}
              id="converterFromUnit"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">To Target Unit</label>
            <input
              type="text"
              defaultValue="mmol/L"
              id="converterToUnit"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
            />
          </div>

          <button
            onClick={async () => {
              const val = document.getElementById('converterValueInput').value;
              const fromU = document.getElementById('converterFromUnit').value;
              const toU = document.getElementById('converterToUnit').value;
              const resultEl = document.getElementById('converterResultDisplay');
              try {
                const res = await fetchJson('/tests/convert-unit', {
                  method: 'POST',
                  body: JSON.stringify({
                    analyteKey: test.slug.split('-')[0],
                    value: Number(val),
                    fromUnit: fromU,
                    toUnit: toU
                  })
                });
                if (res.data && res.data.supported) {
                  resultEl.innerHTML = `<span class="text-emerald-400 font-bold font-mono">${val} ${fromU} = ${res.data.convertedValue} ${toU}</span> <span class="text-slate-400 block text-[10px] mt-1">Formula: ${res.data.formula}</span>`;
                } else {
                  resultEl.innerHTML = `<span class="text-amber-400">${res.data.message || 'Conversion not available.'}</span>`;
                }
              } catch (err) {
                resultEl.innerHTML = `<span class="text-rose-400">Error: ${err.message}</span>`;
              }
            }}
            className="w-full py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all"
          >
            Convert Units
          </button>
        </div>

        <div id="converterResultDisplay" className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300 min-h-[42px] flex items-center">
          <span className="text-slate-500 italic">Enter value and click 'Convert Units' above...</span>
        </div>
      </div>

      {/* Source Attributions */}
      <CitationBox sources={test.sourceReferences} />
    </div>
  );
}
