import React, { useState, useEffect } from 'react';
import { Activity, Calendar, ArrowUpRight, Filter } from 'lucide-react';
import TrendChart from '../components/TrendChart';
import { fetchJson } from '../api/client';

export default function TrendDashboardPage() {
  const [trends, setTrends] = useState([]);
  const [selectedAnalyte, setSelectedAnalyte] = useState('Hemoglobin');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadTrends() {
      setLoading(true);
      try {
        const res = await fetchJson('/reports/trends');
        setTrends(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadTrends();
  }, []);

  const analytesList = Array.from(new Set(trends.map((t) => t.analyte)));
  const filteredData = trends.filter((t) => t.analyte === selectedAnalyte);

  return (
    <div className="space-y-8 py-6">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 flex items-center gap-2">
          <Activity className="w-6 h-6 text-sky-400" /> Longitudinal Analyte Trend Dashboard
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Track quantitative changes in hemoglobin, blood glucose, TSH, creatinine, and cholesterol across multiple historical report dates.
        </p>
      </div>

      {/* Analyte Selector Tabs */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Filter className="w-4 h-4 text-sky-400" />
          <span>Select Analyte to Track:</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {analytesList.map((an) => (
            <button
              key={an}
              onClick={() => setSelectedAnalyte(an)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedAnalyte === an
                  ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {an}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Component */}
      {loading ? (
        <div className="p-16 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <Activity className="w-5 h-5 animate-spin text-sky-400" /> Loading time-series trend data...
        </div>
      ) : (
        <div className="space-y-6">
          <TrendChart data={filteredData} analyteName={selectedAnalyte} />

          {/* Historical Values Table */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-slate-200">Historical Observation Log: {selectedAnalyte}</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-950">
                    <th className="p-3">Report Date</th>
                    <th className="p-3">Result Value</th>
                    <th className="p-3">Target Reference Band</th>
                    <th className="p-3">Directional Delta</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {filteredData.map((item, idx) => {
                    const prev = filteredData[idx - 1];
                    const delta = prev ? (item.value - prev.value).toFixed(2) : null;
                    return (
                      <tr key={idx} className="hover:bg-slate-900/40">
                        <td className="p-3 font-mono text-slate-300">{item.date}</td>
                        <td className="p-3 font-mono font-bold text-sky-400">{item.value} {item.unit}</td>
                        <td className="p-3 font-mono text-slate-400">{item.refMin} – {item.refMax} {item.unit}</td>
                        <td className="p-3 font-mono">
                          {delta !== null ? (
                            <span className={delta > 0 ? 'text-amber-400' : 'text-emerald-400'}>
                              {delta > 0 ? `+${delta}` : delta} {item.unit}
                            </span>
                          ) : (
                            <span className="text-slate-500">Baseline</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
