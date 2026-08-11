import React from 'react';
import { Link } from 'react-router-dom';
import { Layers, ArrowRight } from 'lucide-react';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/categories/${category.slug}`}
      className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-sky-500/40 hover:bg-slate-800/50 transition-all group flex flex-col justify-between"
    >
      <div>
        <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 mb-4 group-hover:scale-110 transition-transform">
          <Layers className="w-5 h-5" />
        </div>
        <h3 className="text-base font-bold text-slate-100 group-hover:text-sky-400 transition-colors mb-1">
          {category.name}
        </h3>
        <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
          {category.description}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
        <span className="font-mono text-sky-400 font-semibold">{category.testCount || 10}+ Tests</span>
        <span className="flex items-center gap-1 text-slate-300 group-hover:text-white font-medium">
          Explore <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  );
}
