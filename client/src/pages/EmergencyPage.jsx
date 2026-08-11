import React, { useState, useEffect } from "react";
import { AlertTriangle, Clock, User, Plus, RefreshCw, X, Stethoscope } from "lucide-react";
import { fetchJson } from "../api/client";

const TRIAGE = { RED:{label:"Critical",cls:"bg-rose-950/60 border-rose-500/50 text-rose-300",dot:"bg-rose-500"}, ORANGE:{label:"Urgent",cls:"bg-orange-950/60 border-orange-500/50 text-orange-300",dot:"bg-orange-500"}, YELLOW:{label:"Less Urgent",cls:"bg-amber-950/60 border-amber-500/50 text-amber-300",dot:"bg-amber-500"}, GREEN:{label:"Minor",cls:"bg-emerald-950/60 border-emerald-500/50 text-emerald-300",dot:"bg-emerald-500"} };

export default function EmergencyPage() {
  const [cases, setCases] = useState([]);
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);
  const [showRegister, setShowRegister] = useState(false);
  const [form, setForm] = useState({ patientName:"", age:"", gender:"Male", chiefComplaint:"", contactPhone:"" });
  const [submitting, setSubmitting] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchJson("/emergency/active");
      setCases(res.data || []);
      setSummary(res.summary || {});
    } catch { } finally { setLoading(false); }
  };

  useEffect(() => { load(); const iv = setInterval(load, 30000); return () => clearInterval(iv); }, []);

  const register = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetchJson("/emergency/register", { method:"POST", body: JSON.stringify(form) });
      setShowRegister(false); setForm({ patientName:"", age:"", gender:"Male", chiefComplaint:"", contactPhone:"" });
      await load();
    } catch { } finally { setSubmitting(false); }
  };

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center animate-pulse"><AlertTriangle className="w-5 h-5 text-rose-400"/></div>
          <div><h1 className="text-xl font-bold text-slate-100">Emergency Command Center</h1><p className="text-xs text-slate-400">Live emergency case management · Triage set by clinical staff only</p></div>
        </div>
        <div className="flex gap-2">
          <button onClick={load} className="p-2 rounded-xl bg-slate-800 border border-slate-700 cursor-pointer"><RefreshCw className={`w-4 h-4 text-slate-400 ${loading?"animate-spin":""}`}/></button>
          <button onClick={()=>setShowRegister(true)} className="px-4 py-2 bg-rose-500 hover:bg-rose-400 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer"><Plus className="w-3.5 h-3.5"/>Register Case</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {[["🔴 Critical", summary.critical, "rose"],["⏳ Waiting", summary.waiting, "amber"],["🩺 In Treatment", summary.inTreatment, "sky"],["📋 Total Active", summary.total, "slate"]].map(([label,n,c])=>(
          <div key={label} className={`bg-slate-900 border border-${c}-500/30 rounded-xl p-4 text-center`}>
            <p className={`text-3xl font-bold text-${c}-400`}>{n ?? 0}</p>
            <p className="text-[10px] text-slate-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Triage legend */}
      <div className="flex gap-3 flex-wrap mb-5">
        {Object.entries(TRIAGE).map(([k,v])=><span key={k} className={`text-[10px] px-2.5 py-1 rounded-full border flex items-center gap-1.5 ${v.cls}`}><span className={`w-2 h-2 rounded-full ${v.dot}`}/>{k} — {v.label}</span>)}
      </div>

      {/* Cases */}
      <div className="space-y-3">
        {cases.map(c=>{
          const triage = TRIAGE[c.triageLevel] || TRIAGE.GREEN;
          return (
            <div key={c._id} className={`border rounded-2xl p-4 ${triage.cls}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className={`w-3 h-3 rounded-full shrink-0 ${triage.dot}`}/>
                  <div>
                    <p className="text-sm font-bold text-slate-100">{c.patientName}</p>
                    <p className="text-xs text-slate-400">Case ID: {c.caseId} · {c.age ? `${c.age}y` : ""} {c.gender || ""}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900/80 text-slate-300">{c.status}</span>
                  <p className="text-[10px] text-slate-500 mt-1 flex items-center gap-1 justify-end"><Clock className="w-3 h-3"/>{new Date(c.arrivalTime).toLocaleTimeString()}</p>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-white/10">
                <p className="text-xs text-slate-300 font-medium mb-1">Chief Complaint:</p>
                <p className="text-xs text-slate-400">{c.chiefComplaint}</p>
                {c.assignedDoctor && <p className="text-[10px] text-sky-300 mt-2 flex items-center gap-1"><Stethoscope className="w-3 h-3"/>Dr. {c.assignedDoctor} {c.assignedBed ? `· Bed ${c.assignedBed}` : ""}</p>}
              </div>
            </div>
          );
        })}
        {!loading && cases.length === 0 && <div className="text-center py-12 text-slate-500 text-sm">No active emergency cases.</div>}
      </div>

      {/* Register modal */}
      {showRegister && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={()=>setShowRegister(false)}>
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md" onClick={e=>e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-rose-400 flex items-center gap-2"><AlertTriangle className="w-4 h-4"/>Register Emergency Case</h3>
              <button onClick={()=>setShowRegister(false)} className="cursor-pointer"><X className="w-4 h-4 text-slate-400"/></button>
            </div>
            <form onSubmit={register} className="space-y-3">
              {[["Patient Name","patientName","text",true],["Age","age","number",false],["Contact Phone","contactPhone","tel",false]].map(([label,field,type,req])=>(
                <div key={field}><label className="text-[10px] text-slate-400 uppercase tracking-wider">{label}</label>
                <input type={type} value={form[field]} onChange={e=>setForm(f=>({...f,[field]:e.target.value}))} required={req} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-rose-500"/></div>
              ))}
              <div><label className="text-[10px] text-slate-400 uppercase tracking-wider">Gender</label>
                <select value={form.gender} onChange={e=>setForm(f=>({...f,gender:e.target.value}))} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none"><option>Male</option><option>Female</option><option>Other</option></select></div>
              <div><label className="text-[10px] text-slate-400 uppercase tracking-wider">Chief Complaint *</label>
                <textarea value={form.chiefComplaint} onChange={e=>setForm(f=>({...f,chiefComplaint:e.target.value}))} required rows={2} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-rose-500 resize-none"/></div>
              <p className="text-[10px] text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-2">⚠️ Triage level must be set by qualified clinical staff after assessment.</p>
              <button type="submit" disabled={submitting} className="w-full py-2.5 bg-rose-500 hover:bg-rose-400 text-white rounded-xl text-xs font-bold cursor-pointer disabled:opacity-50">{submitting?"Registering...":"Register Case"}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
