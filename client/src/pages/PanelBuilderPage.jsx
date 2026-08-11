import React, { useState, useEffect } from 'react';
import { Layers, Activity, Check, Plus, ArrowRight, ShieldCheck } from 'lucide-react';
import { fetchJson } from '../api/client';
import TestCard from '../components/TestCard';

export default function PanelBuilderPage() {
  const [panels, setPanels] = useState([]);
  const [selectedPanel, setSelectedPanel] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPanels() {
      setLoading(true);
      try {
        const res = await fetchJson('/panels');
        setPanels(res.data || []);
        if (res.data && res.data.length > 0) {
          fetchPanelDetail(res.data[0].slug);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadPanels();
  }, []);

  const fetchPanelDetail = async (slug) => {
    try {
      const res = await fetchJson(`/panels/${slug}`);
      setSelectedPanel(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="p-16 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
        <Activity className="w-5 h-5 animate-spin text-sky-400" /> Loading diagnostic test panels...
      </div>
    );
  }

  return (
    <div className="space-y-8 py-6">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 flex items-center gap-2">
          <Layers className="w-6 h-6 text-sky-400" /> Diagnostic Test Panel Builder
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Explore evidence-based diagnostic panels, understand why each test is included, and review multi-organ system rationale.
        </p>
      </div>

      {/* Panels Selection Tabs */}
      <div className="flex overflow-x-auto gap-2 pb-2 scrollbar-none">
        {panels.map((p) => {
          const isActive = selectedPanel?.slug === p.slug;
          return (
            <button
              key={p.slug}
              onClick={() => fetchPanelDetail(p.slug)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {p.name}
            </button>
          );
        })}
      </div>

      {/* Selected Panel Detail Header */}
      {selectedPanel && (
        <div className="space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-3">
            <span className="text-xs font-mono font-bold text-sky-400 bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/20">
              {selectedPanel.category}
            </span>
            <h2 className="text-2xl font-extrabold text-white">{selectedPanel.name}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{selectedPanel.description}</p>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-300">
              <strong className="text-emerald-400 block mb-1">Clinical Rationale:</strong>
              {selectedPanel.clinicalRationale}
            </div>
          </div>

          {/* Included Tests Grid */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-200 flex items-center justify-between">
              <span>Tests Included in this Panel ({selectedPanel.includedTests?.length || 0})</span>
              <span className="text-xs text-slate-400 font-mono">Source Verified</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {selectedPanel.includedTests && selectedPanel.includedTests.map((test) => (
                <TestCard key={test.slug} test={test} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
