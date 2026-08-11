import React, { useState, useEffect } from 'react';
import { Columns, Plus, X, Check, Activity, Clock } from 'lucide-react';
import { fetchJson } from '../api/client';

export default function TestComparePage() {
  const [selectedSlugs, setSelectedSlugs] = useState(['complete-blood-count', 'prothrombin-time-inr']);
  const [availableTests, setAvailableTests] = useState([]);
  const [comparedData, setComparedData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAll() {
      try {
        const res = await fetchJson('/tests?limit=100');
        setAvailableTests(res.data || []);
      } catch (err) {
        console.error(err);
      }
    }
    loadAll();
  }, []);

  useEffect(() => {
    async function fetchComparison() {
      if (selectedSlugs.length < 2) {
        setComparedData([]);
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const res = await fetchJson('/tests/compare', {
          method: 'POST',
          body: JSON.stringify({ slugs: selectedSlugs })
        });
        setComparedData(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchComparison();
  }, [selectedSlugs]);

  const addSlug = (slug) => {
    if (!selectedSlugs.includes(slug) && selectedSlugs.length < 4) {
      setSelectedSlugs([...selectedSlugs, slug]);
    }
  };

  const removeSlug = (slug) => {
    if (selectedSlugs.length > 2) {
      setSelectedSlugs(selectedSlugs.filter((s) => s !== slug));
    }
  };

  return (
    <div className="space-y-8 py-6">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 flex items-center gap-2">
          <Columns className="w-6 h-6 text-sky-400" /> Test-by-Test Comparison Engine
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Compare indications, specimen collection requirements, fasting rules, analytical methodology, and follow-up paths side by side.
        </p>
      </div>

      {/* Test Selector Chips */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-3">
        <span className="text-xs font-semibold text-slate-300">Selected Tests to Compare (2 to 4):</span>
        <div className="flex flex-wrap gap-2">
          {selectedSlugs.map((slug) => {
            const match = availableTests.find((t) => t.slug === slug);
            return (
              <span key={slug} className="px-3 py-1.5 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-bold flex items-center gap-2">
                {match ? match.canonicalName : slug}
                {selectedSlugs.length > 2 && (
                  <button onClick={() => removeSlug(slug)} className="hover:text-rose-400">
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </span>
            );
          })}

          {selectedSlugs.length < 4 && (
            <select
              onChange={(e) => {
                if (e.target.value) addSlug(e.target.value);
                e.target.value = '';
              }}
              className="bg-slate-950 border border-slate-700 text-slate-300 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:border-sky-500"
            >
              <option value="">+ Add Test to Compare...</option>
              {availableTests
                .filter((t) => !selectedSlugs.includes(t.slug))
                .map((t) => (
                  <option key={t.slug} value={t.slug}>
                    {t.canonicalName}
                  </option>
                ))}
            </select>
          )}
        </div>
      </div>

      {/* Comparison Grid Table */}
      {loading ? (
        <div className="p-16 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <Activity className="w-5 h-5 animate-spin text-sky-400" /> Generating side-by-side comparative analysis...
        </div>
      ) : comparedData.length >= 2 ? (
        <div className="glass-panel rounded-2xl border border-slate-800 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950">
                <th className="p-4 font-bold text-slate-400 w-48">Feature / Metric</th>
                {comparedData.map((t) => (
                  <th key={t.slug} className="p-4 font-extrabold text-sky-400 text-sm border-l border-slate-800/80">
                    {t.canonicalName}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              <tr>
                <td className="p-4 font-bold text-slate-300 bg-slate-950/40">Category</td>
                {comparedData.map((t) => (
                  <td key={t.slug} className="p-4 border-l border-slate-800/80 font-mono text-slate-300">
                    {t.category && t.category.join(', ')}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-slate-300 bg-slate-950/40">Primary Purpose</td>
                {comparedData.map((t) => (
                  <td key={t.slug} className="p-4 border-l border-slate-800/80 leading-relaxed text-slate-300">
                    {t.purpose}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-slate-300 bg-slate-950/40">Specimen Required</td>
                {comparedData.map((t) => (
                  <td key={t.slug} className="p-4 border-l border-slate-800/80 font-semibold text-emerald-400">
                    {t.specimenType && t.specimenType.join(', ')}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-slate-300 bg-slate-950/40">Fasting Requirement</td>
                {comparedData.map((t) => (
                  <td key={t.slug} className="p-4 border-l border-slate-800/80">
                    {t.fastingRequired ? (
                      <span className="text-amber-400 font-semibold">Yes ({t.fastingDurationHours || 8}h fast)</span>
                    ) : (
                      <span className="text-slate-400">No Fasting Needed</span>
                    )}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-slate-300 bg-slate-950/40">Diagnostic Use</td>
                {comparedData.map((t) => (
                  <td key={t.slug} className="p-4 border-l border-slate-800/80 leading-relaxed text-slate-300">
                    {t.clinicalUses?.diagnosticUse}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-slate-300 bg-slate-950/40">Limitations</td>
                {comparedData.map((t) => (
                  <td key={t.slug} className="p-4 border-l border-slate-800/80 text-rose-300 leading-relaxed">
                    {t.limitations}
                  </td>
                ))}
              </tr>

              <tr>
                <td className="p-4 font-bold text-slate-300 bg-slate-950/40">STAT Emergency Level</td>
                {comparedData.map((t) => (
                  <td key={t.slug} className="p-4 border-l border-slate-800/80 uppercase font-mono font-bold text-amber-400">
                    {t.emergencyRelevance}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}
