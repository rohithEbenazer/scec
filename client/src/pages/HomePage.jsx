import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Upload,
  Search,
  ShieldCheck,
  Layers,
  Columns,
  ArrowRight,
  Sparkles,
  FileText,
  AlertCircle
} from 'lucide-react';
import GlobalSearchBar from '../components/GlobalSearchBar';
import TestCard from '../components/TestCard';
import CategoryCard from '../components/CategoryCard';
import { fetchJson } from '../api/client';

export default function HomePage() {
  const [popularTests, setPopularTests] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [testsRes, catRes] = await Promise.all([
          fetchJson('/tests?limit=6'),
          fetchJson('/tests/categories')
        ]);
        setPopularTests(testsRes.data || []);
        setCategories(catRes.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-12 rounded-3xl bg-gradient-to-b from-slate-900/90 via-slate-900/40 to-transparent border border-slate-800 p-8 sm:p-12 text-center">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            Educational Medical Research & Laboratory Decision Support
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Research, Compare & Analyze <br />
            <span className="bg-gradient-to-r from-sky-400 via-emerald-300 to-teal-400 bg-clip-text text-transparent">
              Medical Laboratory Tests
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Search 110+ diagnostic tests, understand lab reference ranges, compare test panels, upload patient report PDFs, and view grounded, source-verified clinical information.
          </p>

          {/* Search Bar */}
          <div className="pt-4">
            <GlobalSearchBar />
          </div>

          {/* Quick Action Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs">
            <Link to="/upload" className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 text-slate-950 font-bold flex items-center gap-1.5 hover:scale-105 transition-transform">
              <Upload className="w-4 h-4" /> Upload & Verify Patient Report
            </Link>
            <Link to="/compare" className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-colors">
              <Columns className="w-4 h-4 text-sky-400" /> Compare CBC vs CMP
            </Link>
          </div>
        </div>
      </section>

      {/* 14 Diagnostic Categories */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <Layers className="w-5 h-5 text-sky-400" /> Diagnostic Categories
            </h2>
            <p className="text-xs text-slate-400">Explore tests grouped by organ system and laboratory subspecialty</p>
          </div>
          <Link to="/categories" className="text-xs font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1">
            View All 14 Categories <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.slice(0, 8).map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* Popular Medical Tests */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-400" /> Commonly Researched Tests
            </h2>
            <p className="text-xs text-slate-400">Essential blood counts, metabolic panels, hormones, and cardiac markers</p>
          </div>
          <Link to="/tests" className="text-xs font-semibold text-sky-400 hover:text-sky-300 flex items-center gap-1">
            Browse 110+ Tests <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {popularTests.map((test) => (
            <TestCard key={test.slug} test={test} />
          ))}
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center">
            <Upload className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-100">Lab Report Reader & Verification</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Upload PDF or image lab reports. Our pipeline extracts test names, values, units, and laboratory reference intervals with interactive user verification.
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Activity className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-100">Longitudinal Trend Dashboard</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Track glucose, HbA1c, TSH, creatinine, hemoglobin, and cholesterol over time across multiple uploaded reports with dynamic multi-axis charts.
          </p>
        </div>

        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-100">Tier 1-3 Verified RAG Grounding</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            AI explanations are strictly grounded in database test definitions and authoritative health sources (CDC, NIH MedlinePlus, AACC, Mayo Clinic).
          </p>
        </div>
      </section>
    </div>
  );
}
