import React, { useState, useEffect } from 'react';
import { Settings, ShieldCheck, FileText, Database, Lock, Activity, Plus } from 'lucide-react';
import { fetchJson } from '../api/client';

export default function AdminDashboardPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('audit'); // 'audit', 'content', 'sources'

  useEffect(() => {
    async function loadLogs() {
      setLoading(true);
      try {
        const res = await fetchJson('/admin/audit-logs');
        setLogs(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadLogs();
  }, []);

  return (
    <div className="space-y-8 py-6 max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 flex items-center gap-2">
            <Settings className="w-6 h-6 text-sky-400" /> Platform Admin & Compliance Console
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Content versioning, medical source verification status, and immutable HIPAA audit trail logging.
          </p>
        </div>

        <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-full text-xs font-mono font-bold flex items-center gap-1.5">
          <Lock className="w-3.5 h-3.5" /> HIPAA Audit Active
        </span>
      </div>

      {/* Admin Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'audit'
              ? 'bg-sky-500 text-slate-950'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          Immutable HIPAA Audit Trail
        </button>
        <button
          onClick={() => setActiveTab('content')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'content'
              ? 'bg-sky-500 text-slate-950'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          Test Content Versioning
        </button>
      </div>

      {/* Tab Contents */}
      {activeTab === 'audit' && (
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
            <Database className="w-4 h-4 text-sky-400" /> Immutable System Access & PHI Audit Logs
          </h2>

          {loading ? (
            <div className="p-8 text-center text-xs text-slate-400">Loading audit trail...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-950">
                    <th className="p-3">Log ID</th>
                    <th className="p-3">Timestamp</th>
                    <th className="p-3">Action</th>
                    <th className="p-3">Resource Target</th>
                    <th className="p-3">User ID</th>
                    <th className="p-3">IP Address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono text-slate-300">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-900/40">
                      <td className="p-3 text-sky-400">{log.id}</td>
                      <td className="p-3 text-slate-400">{new Date(log.timestamp).toLocaleString()}</td>
                      <td className="p-3 font-bold text-emerald-400">{log.action}</td>
                      <td className="p-3">{log.resource}: {log.resourceId}</td>
                      <td className="p-3 text-slate-400">{log.userId}</td>
                      <td className="p-3 text-slate-400">{log.ipAddress}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {activeTab === 'content' && (
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4 text-xs text-slate-300">
          <h2 className="text-base font-bold text-slate-100">Medical Content Management & Versioning</h2>
          <p>
            Admin accounts can manage alias mappings, merge duplicate tests, edit reference range metadata, and publish version updates.
          </p>
          <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
            <strong className="text-sky-400 block font-bold">Content Versioning Rule:</strong>
            <span>Never silently overwrite clinical explanations. Every edit creates an audited version increment in the database.</span>
          </div>
        </div>
      )}
    </div>
  );
}
