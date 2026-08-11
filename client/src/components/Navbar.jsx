import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Activity, Upload, Search, Layers, Columns, ShieldCheck, UserCheck, Settings, Building2 } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: 'Research Catalog', path: '/tests', icon: Search },
    { name: 'Categories', path: '/categories', icon: Layers },
    { name: 'Compare Tests', path: '/compare', icon: Columns },
    { name: 'Panels', path: '/panels', icon: Activity },
    { name: 'Hospital HIS', path: '/his', icon: Building2 },
    { name: 'Upload Report', path: '/upload', icon: Upload },
    { name: 'Trusted Sources', path: '/sources', icon: ShieldCheck },
    { name: 'Admin Console', path: '/admin', icon: Settings }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-emerald-400 p-0.5 shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Activity className="w-5 h-5 text-sky-400" />
            </div>
          </div>
          <div>
            <span className="text-lg font-bold bg-gradient-to-r from-white via-slate-200 to-sky-400 bg-clip-text text-transparent">
              MedTest Platform
            </span>
            <span className="block text-[10px] text-sky-400 font-mono tracking-wider">CLINICAL RESEARCH & RAG</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-sky-500/10 text-sky-400 border border-sky-500/30'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                {link.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/upload"
            className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-slate-950 font-semibold text-xs shadow-md shadow-sky-500/10 transition-all hover:scale-105"
          >
            <Upload className="w-4 h-4" />
            Analyze Report
          </Link>
          <Link
            to="/login"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Account Login"
          >
            <UserCheck className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </header>
  );
}
