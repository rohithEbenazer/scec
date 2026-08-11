import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, Layers, Activity } from 'lucide-react';
import TestCard from '../components/TestCard';
import { fetchJson } from '../api/client';

export default function TestCatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialCategory = searchParams.get('category') || 'All';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSpecimen, setSelectedSpecimen] = useState('All');
  const [tests, setTests] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [testsRes, catRes] = await Promise.all([
          fetchJson(`/tests/search?q=${encodeURIComponent(query)}&category=${encodeURIComponent(selectedCategory)}&specimen=${encodeURIComponent(selectedSpecimen)}&limit=100`),
          fetchJson('/tests/categories')
        ]);
        setTests(testsRes.data || []);
        setCategories(catRes.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [query, selectedCategory, selectedSpecimen]);

  return (
    <div className="space-y-8 py-6">
      {/* Catalog Header */}
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 flex items-center gap-2">
          <Activity className="w-6 h-6 text-sky-400" /> Complete Medical Test Catalog
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Research canonical test definitions, specimen collection tubes, fasting guidelines, reference ranges, and pathophysiological meanings.
        </p>
      </div>

      {/* Filter Controls Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by test name, abbreviation (CBC, TSH), analyte, or disease..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-700/80 rounded-xl text-slate-100 placeholder-slate-400 text-xs focus:outline-none focus:border-sky-500"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <Filter className="w-4 h-4 text-sky-400" />
            <span>Category:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-sky-500"
            >
              <option value="All">All Categories ({categories.length})</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-400">
            <span>Specimen:</span>
            <select
              value={selectedSpecimen}
              onChange={(e) => setSelectedSpecimen(e.target.value)}
              className="bg-slate-950 border border-slate-700 text-slate-200 text-xs rounded-xl px-3 py-2 focus:outline-none focus:border-sky-500"
            >
              <option value="All">All Specimen Types</option>
              <option value="Venous">Venous Blood / Plasma</option>
              <option value="Urine">Urine</option>
              <option value="Stool">Stool</option>
              <option value="Swab">Microbiology Swabs</option>
              <option value="Procedure">Procedure / Imaging</option>
            </select>
          </div>
        </div>
      </div>

      {/* Catalog Grid */}
      {loading ? (
        <div className="p-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <Activity className="w-5 h-5 animate-spin text-sky-400" /> Loading diagnostic test database...
        </div>
      ) : tests.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tests.map((test) => (
            <TestCard key={test.slug} test={test} />
          ))}
        </div>
      ) : (
        <div className="glass-panel p-12 text-center rounded-2xl border border-slate-800 space-y-3">
          <p className="text-sm font-semibold text-slate-300">No diagnostic tests match your filter criteria.</p>
          <p className="text-xs text-slate-500">Try broadening your search term or selecting "All Categories".</p>
          <button
            onClick={() => {
              setQuery('');
              setSelectedCategory('All');
              setSelectedSpecimen('All');
            }}
            className="px-4 py-2 bg-slate-800 text-sky-400 text-xs rounded-xl font-semibold border border-slate-700 hover:bg-slate-700"
          >
            Reset Catalog Filters
          </button>
        </div>
      )}
    </div>
  );
}
