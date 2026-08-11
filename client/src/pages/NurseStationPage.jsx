import React, { useState, useEffect } from "react";
import { Heart, CheckCircle, Clock, Plus, AlertTriangle, User } from "lucide-react";
import { fetchJson } from "../api/client";

const PRIORITY_COLOR = { LOW:"text-slate-400 bg-slate-800 border-slate-700", MEDIUM:"text-sky-400 bg-sky-500/10 border-sky-500/30", HIGH:"text-amber-400 bg-amber-500/10 border-amber-500/30", CRITICAL:"text-rose-400 bg-rose-500/10 border-rose-500/30" };

export default function NurseStationPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showVitals, setShowVitals] = useState(false);
  const [vitalMrn, setVitalMrn] = useState("");
  const [vitals, setVitals] = useState({ bloodPressure:"120/80", pulseRate:72, temperatureF:98.6, spO2:98, weightKg:"", respiratoryRate:16 });
  const [submitting, setSubmitting] = useState(false);
  const [filter, setFilter] = useState("PENDING");

  const load = async () => {
    setLoading(true);
    try { const res = await fetchJson(`/nurse/tasks?status=${filter}`); setTasks(res.data || []); } catch {} finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [filter]);

  const completeTask = async (id) => {
    try { await fetchJson(`/nurse/tasks/${id}/complete`, { method:"PATCH", body: JSON.stringify({ completedBy:"Nurse Station" }) }); await load(); } catch {}
  };

  const submitVitals = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try { await fetchJson(`/nurse/vitals/${vitalMrn}`, { method:"POST", body: JSON.stringify(vitals) }); setShowVitals(false); } catch {} finally { setSubmitting(false); }
  };

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center"><Heart className="w-5 h-5 text-emerald-400"/></div>
          <div><h1 className="text-xl font-bold text-slate-100">Nurse Station</h1><p className="text-xs text-slate-400">Task management, vitals, and patient care coordination</p></div>
        </div>
        <button onClick={()=>setShowVitals(true)} className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer"><Plus className="w-3.5 h-3.5"/>Record Vitals</button>
      </div>

      {/* Task filter */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {["PENDING","IN_PROGRESS","COMPLETED"].map(s=><button key={s} onClick={()=>setFilter(s)} className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${filter===s?"bg-emerald-500 text-white":"bg-slate-800 text-slate-400 hover:bg-slate-700"}`}>{s.replace("_"," ")}</button>)}
      </div>

      {/* Tasks */}
      <div className="space-y-3">
        {tasks.map(task=>{
          const pCls = PRIORITY_COLOR[task.priority] || PRIORITY_COLOR.MEDIUM;
          return (
            <div key={task._id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-slate-700 transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${pCls}`}>{task.priority}</span>
                    <span className="text-[10px] text-slate-500 bg-slate-800 px-2 py-0.5 rounded">{task.taskType}</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-100">{task.description}</p>
                  <div className="flex items-center gap-3 mt-1.5 text-[10px] text-slate-500">
                    <span className="flex items-center gap-1"><User className="w-3 h-3"/>MRN: {task.patientMrn}</span>
                    {task.dueAt && <span className="flex items-center gap-1"><Clock className="w-3 h-3"/>Due: {new Date(task.dueAt).toLocaleTimeString()}</span>}
                  </div>
                </div>
                {task.status !== "COMPLETED" && (
                  <button onClick={()=>completeTask(task._id)} className="px-3 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-400 rounded-lg text-[10px] font-bold flex items-center gap-1 cursor-pointer shrink-0"><CheckCircle className="w-3 h-3"/>Done</button>
                )}
                {task.status === "COMPLETED" && <span className="text-[10px] text-emerald-400 flex items-center gap-1 shrink-0"><CheckCircle className="w-3 h-3"/>Completed</span>}
              </div>
            </div>
          );
        })}
        {!loading && tasks.length === 0 && <div className="text-center py-10 text-slate-500 text-sm">No {filter.toLowerCase().replace("_"," ")} tasks.</div>}
      </div>

      {/* Vitals modal */}
      {showVitals && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={()=>setShowVitals(false)}>
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md" onClick={e=>e.stopPropagation()}>
            <h3 className="text-sm font-bold text-emerald-400 mb-4 flex items-center gap-2"><Heart className="w-4 h-4"/>Record Vitals</h3>
            <form onSubmit={submitVitals} className="space-y-3">
              <div><label className="text-[10px] text-slate-400">Patient MRN *</label><input value={vitalMrn} onChange={e=>setVitalMrn(e.target.value)} required className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"/></div>
              <div className="grid grid-cols-2 gap-3">
                {[["Blood Pressure","bloodPressure","text"],["Pulse Rate (bpm)","pulseRate","number"],["Temperature (°F)","temperatureF","number"],["SpO2 (%)","spO2","number"],["Weight (kg)","weightKg","number"],["Resp. Rate","respiratoryRate","number"]].map(([label,field,type])=>(
                  <div key={field}><label className="text-[10px] text-slate-400">{label}</label><input type={type} value={vitals[field]} onChange={e=>setVitals(v=>({...v,[field]:e.target.value}))} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"/></div>
                ))}
              </div>
              <button type="submit" disabled={submitting} className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl text-xs font-bold cursor-pointer disabled:opacity-50">{submitting?"Saving...":"Save Vitals"}</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
