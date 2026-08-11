import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceArea
} from 'recharts';

export default function TrendChart({ data = [], analyteName = 'Analyte' }) {
  if (!data || data.length === 0) {
    return <div className="p-8 text-center text-xs text-slate-500">No trend data available for {analyteName}.</div>;
  }

  const unit = data[0]?.unit || '';
  const refMin = data[0]?.refMin || 0;
  const refMax = data[0]?.refMax || 100;

  return (
    <div className="w-full h-72 bg-slate-950 p-4 rounded-2xl border border-slate-800">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-sm font-bold text-slate-200">{analyteName} Longitudinal Trend</h4>
          <p className="text-[11px] text-slate-400">Target Reference Band: {refMin} – {refMax} {unit}</p>
        </div>
        <span className="text-[10px] font-mono bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2 py-0.5 rounded">
          {data.length} Observations
        </span>
      </div>

      <ResponsiveContainer width="100%" height="80%">
        <LineChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
          <YAxis stroke="#64748b" fontSize={11} domain={['auto', 'auto']} />
          <Tooltip
            contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem', fontSize: '12px' }}
            formatter={(val) => [`${val} ${unit}`, 'Result Value']}
          />
          {refMin !== undefined && refMax !== undefined && (
            <ReferenceArea y1={refMin} y2={refMax} fill="#10b981" fillOpacity={0.08} stroke="#10b981" strokeDasharray="2 2" />
          )}
          <Line type="monotone" dataKey="value" stroke="#38bdf8" strokeWidth={3} dot={{ r: 5, fill: '#38bdf8' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
