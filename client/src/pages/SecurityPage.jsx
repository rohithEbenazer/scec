import React, { useState, useEffect } from "react";
import { Shield, AlertTriangle, CheckCircle, RefreshCw } from "lucide-react";
import { fetchJson } from "../api/client";

const SEV = { LOW:"text-sky-400 bg-sky-500/10 border-sky-500/30", MEDIUM:"text-amber-400 bg-amber-500/10 border-amber-500/30", HIGH:"text-orange-400 bg-orange-500/10 border-orange-500/30", CRITICAL:"text-rose-400 bg-rose-500/10 border-rose-500/30" };

export default function SecurityPage() {
  const [anomalies, setAnomalies] = useState([]);
  const [filter, setFilter] = useState("false");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try { const res = await fetchJson(`/security/anomalies?resolved=${filter}`); setAnomalies(res.data||[]); } catch {} finally { setLoading(false); }
  };

  useEffect(()=>{ load(); },[filter]);

  const resolve = async (id) => {
    try { await fetchJson(`/security/anomalies/${id}/resolve`, { method:"PATCH", body: JSON.stringify({ resolvedBy:"Security Admin" }) }); await load(); } catch {}
  };

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center"><Shield className="w-5 h-5 text-rose-400"/></div>
          <div><h1 className="text-xl font-bold text-slate-100">Security Anomaly Monitor</h1><p className="text-xs text-slate-400">Rule-based detection of suspicious access patterns (Admin only)</p></div>
        </div>
        <button onClick={load} className="p-2 rounded-xl bg-slate-800 border border-slate-700 cursor-pointer"><RefreshCw className={`w-4 h-4 text-slate-400 ${loading?"animate-spin":""}`}/></button>
      </div>

      <div className="flex gap-2 mb-4">
        <button onClick={()=>setFilter("false")} className={`px-3 py-1.5 rounded-full text-xs cursor-pointer font-semibold transition-colors ${filter==="false"?"bg-rose-500 text-white":"bg-slate-800 text-slate-400"}`}>Active</button>
        <button onClick={()=>setFilter("true")} className={`px-3 py-1.5 rounded-full text-xs cursor-pointer font-semibold transition-colors ${filter==="true"?"bg-emerald-500 text-white":"bg-slate-800 text-slate-400"}`}>Resolved</button>
      </div>

      {anomalies.length === 0 && !loading && (
        <div className="text-center py-16">
          <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-3"/>
          <p className="text-slate-400 text-sm">No {filter==="false"?"active":"resolved"} anomalies found.</p>
          <p className="text-slate-500 text-xs mt-1">The system monitors access patterns continuously.</p>
        </div>
      )}

      <div className="space-y-3">
        {anomalies.map(a=>{
          const cls = SEV[a.severity] || SEV.MEDIUM;
          return (
            <div key={a._id} className={`border rounded-xl p-4 ${cls}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="w-4 h-4"/>
                    <span className="text-sm font-bold">{a.anomalyType.replace(/_/g," ")}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${cls}`}>{a.severity}</span>
                  </div>
                  <p className="text-xs opacity-80 mt-1">{a.description}</p>
                  <div className="flex gap-4 mt-2 text-[10px] opacity-60">
                    {a.userId && <span>User: {a.userId}</span>}
                    {a.ipAddress && <span>IP: {a.ipAddress}</span>}
                    <span>Detected: {new Date(a.detectedAt).toLocaleString()}</span>
                  </div>
                </div>
                {!a.resolved && (
                  <button onClick={()=>resolve(a._id)} className="px-3 py-1.5 bg-slate-900/80 hover:bg-slate-900 border border-slate-700 text-slate-300 rounded-lg text-[10px] font-bold cursor-pointer shrink-0">Resolve</button>
                )}
                {a.resolved && <span className="text-[10px] text-emerald-400 flex items-center gap-1 shrink-0"><CheckCircle className="w-3 h-3"/>Resolved</span>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
