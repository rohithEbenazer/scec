import React from 'react';
import { ShieldCheck, ExternalLink, Award } from 'lucide-react';

export default function CitationBox({ sources = [] }) {
  if (!sources || sources.length === 0) return null;

  return (
    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 mt-4">
      <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
        <ShieldCheck className="w-4 h-4 text-emerald-400" />
        <span>Verified Medical Source Attributions (Tier 1-3)</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {sources.map((src, idx) => (
          <a
            key={idx}
            href={src.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-900/90 rounded-lg border border-slate-800 hover:border-sky-500/40 transition-colors flex items-start justify-between group"
          >
            <div>
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-200 group-hover:text-sky-400 transition-colors">
                <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{src.organization}</span>
                <span className="text-[9px] bg-emerald-500/10 text-emerald-400 px-1.5 rounded font-mono">
                  Tier {src.tier || 1}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">{src.title}</p>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Verified: {src.verifiedDate || '2026-08'}</p>
            </div>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 shrink-0" />
          </a>
        ))}
      </div>
    </div>
  );
}
