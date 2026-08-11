import React, { useState } from 'react';
import { AlertCircle, CheckCircle, Save, Edit2, ShieldAlert } from 'lucide-react';

export default function VerificationModal({ results = [], onConfirm, onClose }) {
  const [items, setItems] = useState(results);

  const handleValueChange = (id, field, value) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="glass-panel w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-700 shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="p-5 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg border border-amber-500/20">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Verify Extracted Report Results</h2>
              <p className="text-xs text-amber-400 font-medium">
                Extracted from report — please verify these values before proceeding to analysis.
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-4">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs text-slate-400 flex items-center justify-between">
            <span>Review extracted test names, quantitative values, measurement units, and laboratory reference ranges.</span>
            <span className="text-sky-400 font-mono font-semibold">{items.length} Analytes Extracted</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-950/60">
                  <th className="p-3">Extracted Analyte</th>
                  <th className="p-3">Reported Value</th>
                  <th className="p-3">Unit</th>
                  <th className="p-3">Lab Reference Interval</th>
                  <th className="p-3">Lab Flag</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/40">
                    <td className="p-3">
                      <input
                        type="text"
                        value={item.canonicalTestName}
                        onChange={(e) => handleValueChange(item.id, 'canonicalTestName', e.target.value)}
                        className="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-slate-200 text-xs w-full focus:outline-none focus:border-sky-500"
                      />
                    </td>
                    <td className="p-3">
                      <input
                        type="number"
                        step="any"
                        value={item.numericValue || ''}
                        onChange={(e) => handleValueChange(item.id, 'numericValue', parseFloat(e.target.value))}
                        className="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-slate-200 text-xs w-24 font-mono focus:outline-none focus:border-sky-500"
                      />
                    </td>
                    <td className="p-3">
                      <input
                        type="text"
                        value={item.unit}
                        onChange={(e) => handleValueChange(item.id, 'unit', e.target.value)}
                        className="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-slate-200 text-xs w-20 font-mono focus:outline-none focus:border-sky-500"
                      />
                    </td>
                    <td className="p-3">
                      <input
                        type="text"
                        value={item.labReferenceRangeRaw}
                        onChange={(e) => handleValueChange(item.id, 'labReferenceRangeRaw', e.target.value)}
                        className="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-slate-200 text-xs w-36 font-mono focus:outline-none focus:border-sky-500"
                      />
                    </td>
                    <td className="p-3">
                      <select
                        value={item.flag}
                        onChange={(e) => handleValueChange(item.id, 'flag', e.target.value)}
                        className="bg-slate-950 border border-slate-700 rounded px-2 py-1 text-slate-200 text-xs focus:outline-none focus:border-sky-500"
                      >
                        <option value="normal">Normal</option>
                        <option value="low">Low</option>
                        <option value="high">High</option>
                        <option value="critical">Critical</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(items)}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-500/20 transition-all"
          >
            <CheckCircle className="w-4 h-4" /> Confirm & Analyze Report
          </button>
        </div>
      </div>
    </div>
  );
}
