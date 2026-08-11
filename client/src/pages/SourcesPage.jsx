import React, { useState, useEffect } from 'react';
import { ShieldCheck, Award, ExternalLink, Filter, Lock } from 'lucide-react';
import { fetchJson } from '../api/client';

export default function SourcesPage() {
  const [sources, setSources] = useState([]);
  const [selectedTier, setSelectedTier] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSources() {
      setLoading(true);
      try {
        const url = selectedTier !== 'All' ? `/sources?tier=${selectedTier}` : '/sources';
        const res = await fetchJson(url);
        setSources(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadSources();
  }, [selectedTier]);

  return (
    <div className="space-y-8 py-6 max-w-5xl mx-auto">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-emerald-400" /> Verified Medical Sources & Reliability Hierarchy
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Transparent directory of Tier 1-5 health authorities, clinical reference standards, content hashes, and evidence levels grounding all platform statements.
        </p>
      </div>

      {/* Tier Filter Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Filter className="w-4 h-4 text-sky-400" />
          <span>Filter by Source Tier:</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {['All', '1', '2', '3'].map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTier(t)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedTier === t
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {t === 'All' ? 'All Tiers (1-3)' : `Tier ${t}`}
            </button>
          ))}
        </div>
      </div>

      {/* Sources Grid */}
      {loading ? (
        <div className="p-16 text-center text-xs text-slate-400">Loading verified source registry...</div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {sources.map((src) => (
            <div key={src.id} className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-800/80 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      Tier {src.tier} Authority (Weight: {src.authorityLevel})
                    </span>
                    <span className="text-xs text-slate-400 uppercase tracking-wider font-mono">{src.sourceType}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-100 mt-2">{src.title}</h3>
                  <p className="text-xs text-sky-400 font-semibold mt-0.5">{src.organization}</p>
                </div>

                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center gap-1.5 transition-colors"
                >
                  Visit Official Source <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
                </a>
              </div>

              <div className="text-xs text-slate-300 space-y-1">
                <strong className="text-slate-400 font-medium block">Key Claims Grounded by This Source:</strong>
                <ul className="list-disc list-inside space-y-1 text-slate-400">
                  {src.claimsSupported && src.claimsSupported.map((c, idx) => (
                    <li key={idx}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>Last Verified: {src.lastVerified}</span>
                <span>SHA-256 Hash: {src.contentHash}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
