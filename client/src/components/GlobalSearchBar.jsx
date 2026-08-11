import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Activity, Tag } from 'lucide-react';
import { fetchJson } from '../api/client';

export default function GlobalSearchBar({ placeholder = "Search medical tests (e.g. TSH, CBC, blood sugar, creatinine, liver test)..." }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await fetchJson(`/tests/search?q=${encodeURIComponent(query)}&limit=6`);
        setResults(data.data || []);
        setIsOpen(true);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSelect = (slug) => {
    setIsOpen(false);
    setQuery('');
    navigate(`/tests/${slug}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setIsOpen(false);
      navigate(`/tests?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-12 pr-28 py-4 bg-slate-900/90 border border-slate-700/80 focus:border-sky-500 rounded-2xl text-slate-100 placeholder-slate-400 text-sm shadow-xl focus:outline-none focus:ring-2 focus:ring-sky-500/20 transition-all"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
        >
          Search <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </form>

      {/* Auto-suggest dropdown */}
      {isOpen && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden divide-y divide-slate-800/60">
          {loading ? (
            <div className="p-4 text-xs text-slate-400 text-center flex items-center justify-center gap-2">
              <Activity className="w-4 h-4 animate-spin text-sky-400" /> Searching verified medical database...
            </div>
          ) : results.length > 0 ? (
            results.map((item) => (
              <button
                key={item.slug}
                onClick={() => handleSelect(item.slug)}
                className="w-full text-left p-3.5 hover:bg-slate-800/80 transition-colors flex items-center justify-between group"
              >
                <div>
                  <div className="flex items-center gap-2 font-semibold text-slate-200 text-sm group-hover:text-sky-400 transition-colors">
                    {item.canonicalName}
                    {item.abbreviations && item.abbreviations.length > 0 && (
                      <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded font-mono">
                        {item.abbreviations.join(', ')}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">{item.purpose}</p>
                </div>
                <div className="text-[10px] text-slate-400 bg-slate-950 px-2 py-1 rounded-full border border-slate-800 flex items-center gap-1">
                  <Tag className="w-3 h-3 text-sky-400" />
                  {item.category && item.category[0]}
                </div>
              </button>
            ))
          ) : (
            <div className="p-4 text-xs text-slate-400 text-center">
              No matching canonical test found for "{query}". Try searching for synonyms like "CBC", "TSH", or "Blood Sugar".
            </div>
          )}
        </div>
      )}
    </div>
  );
}
