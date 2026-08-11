import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ShieldAlert, ArrowUpRight, Activity } from 'lucide-react';

export default function TestCard({ test }) {
  const isCritical = test.emergencyRelevance === 'critical' || test.emergencyRelevance === 'high';

  return (
    <div className="glass-card p-5 rounded-2xl flex flex-col justify-between h-full group border border-slate-800 hover:border-sky-500/40 transition-all">
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <span className="text-[10px] uppercase font-mono tracking-wider font-semibold px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
            {test.category && test.category[0]}
          </span>
          {isCritical && (
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/30 flex items-center gap-1">
              <ShieldAlert className="w-3 h-3" /> STAT Relevance
            </span>
          )}
        </div>

        <h3 className="text-base font-bold text-slate-100 group-hover:text-sky-400 transition-colors flex items-center justify-between">
          {test.canonicalName}
          <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </h3>

        {test.abbreviations && test.abbreviations.length > 0 && (
          <div className="flex flex-wrap gap-1 my-1.5">
            {test.abbreviations.map((abbr) => (
              <span key={abbr} className="text-[10px] font-mono text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                {abbr}
              </span>
            ))}
          </div>
        )}

        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 my-2">
          {test.purpose}
        </p>
      </div>

      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400 mt-3">
        <div className="flex items-center gap-1">
          <Activity className="w-3.5 h-3.5 text-emerald-400" />
          <span>Specimen: {test.specimenType && test.specimenType[0]}</span>
        </div>
        <div className="flex items-center gap-1 text-slate-400">
          <Clock className="w-3.5 h-3.5 text-sky-400" />
          <span>{test.fastingRequired ? 'Fasting Required' : 'Non-Fasting'}</span>
        </div>
      </div>

      <Link to={`/tests/${test.slug}`} className="absolute inset-0 z-10">
        <span className="sr-only">View test details for {test.canonicalName}</span>
      </Link>
    </div>
  );
}
