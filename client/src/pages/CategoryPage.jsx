import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Layers, Activity, ArrowRight } from 'lucide-react';
import CategoryCard from '../components/CategoryCard';
import TestCard from '../components/TestCard';
import { fetchJson } from '../api/client';

export default function CategoryPage() {
  const { slug } = useParams();
  const [categories, setCategories] = useState([]);
  const [categoryTests, setCategoryTests] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const catRes = await fetchJson('/tests/categories');
        setCategories(catRes.data || []);

        if (slug) {
          const current = (catRes.data || []).find((c) => c.slug === slug);
          setSelectedCategory(current);
          if (current) {
            const testsRes = await fetchJson(`/tests/search?category=${encodeURIComponent(current.name)}&limit=50`);
            setCategoryTests(testsRes.data || []);
          }
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [slug]);

  if (loading) {
    return (
      <div className="p-16 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
        <Activity className="w-5 h-5 animate-spin text-sky-400" /> Loading category directory...
      </div>
    );
  }

  return (
    <div className="space-y-8 py-6">
      {slug && selectedCategory ? (
        <div className="space-y-6">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800 space-y-3">
            <Link to="/categories" className="text-xs text-sky-400 font-semibold hover:underline">
              &larr; Back to All Categories
            </Link>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-100">{selectedCategory.name}</h1>
            <p className="text-sm text-slate-300 max-w-3xl leading-relaxed">{selectedCategory.description}</p>
            <div className="flex flex-wrap gap-2 pt-2">
              {selectedCategory.subcategories && selectedCategory.subcategories.map((sub) => (
                <span key={sub} className="text-xs bg-slate-950 text-sky-400 px-3 py-1 rounded-full border border-slate-800 font-mono">
                  {sub}
                </span>
              ))}
            </div>
          </div>

          <h2 className="text-lg font-bold text-slate-200">Tests in {selectedCategory.name} ({categoryTests.length})</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categoryTests.map((test) => (
              <TestCard key={test.slug} test={test} />
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 flex items-center gap-2">
              <Layers className="w-6 h-6 text-sky-400" /> Diagnostic Test Categories
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Explore medical investigations across 14 organ systems and diagnostic subspecialties.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} category={cat} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
