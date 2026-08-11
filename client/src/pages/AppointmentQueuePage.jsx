import React, { useState, useEffect } from "react";
import { Calendar, Clock, User, Plus, ChevronRight, CheckCircle, Phone } from "lucide-react";
import { fetchJson } from "../api/client";

const STATUS_COLOR = { SCHEDULED:"text-sky-400 bg-sky-500/10 border-sky-500/30", CHECKED_IN:"text-amber-400 bg-amber-500/10 border-amber-500/30", IN_CONSULTATION:"text-violet-400 bg-violet-500/10 border-violet-500/30", COMPLETED:"text-emerald-400 bg-emerald-500/10 border-emerald-500/30", CANCELLED:"text-rose-400 bg-rose-500/10 border-rose-500/30" };
const DEPARTMENTS = ["Cardiology","General Medicine","Orthopedics","Pediatrics","Gynecology","Neurology","Dermatology","ENT","Ophthalmology","Laboratory"];

export default function AppointmentQueuePage() {
  const today = new Date().toISOString().split("T")[0];
  const [date, setDate] = useState(today);
  const [dept, setDept] = useState("General Medicine");
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showBook, setShowBook] = useState(false);
  const [form, setForm] = useState({ patientMrn:"", patientName:"", department:"General Medicine", doctorName:"", appointmentDate:today, slotTime:"09:00", type:"OPD" });

  const load = async () => {
    setLoading(true);
    try { const res = await fetchJson(`/appointments/queue/${date}/${dept}`); setQueue(res.data || []); } catch {} finally { setLoading(false); }
  };

  useEffect(() => { load(); }, [date, dept]);

  const updateStatus = async (id, status) => {
    try { await fetchJson(`/appointments/${id}/status`, { method:"PATCH", body: JSON.stringify({ status }) }); await load(); } catch {}
  };

  const bookAppt = async (e) => {
    e.preventDefault();
    try { await fetchJson("/appointments", { method:"POST", body: JSON.stringify(form) }); setShowBook(false); setDept(form.department); setDate(form.appointmentDate); } catch {}
  };

  const inQueue = queue.filter(a=>a.status!=="CANCELLED"&&a.status!=="COMPLETED");
  const done = queue.filter(a=>a.status==="COMPLETED");

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center"><Calendar className="w-5 h-5 text-sky-400"/></div>
          <div><h1 className="text-xl font-bold text-slate-100">Appointment & Queue</h1><p className="text-xs text-slate-400">Live OPD queue management</p></div>
        </div>
        <button onClick={()=>setShowBook(true)} className="px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer"><Plus className="w-3.5 h-3.5"/>Book Appointment</button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap mb-5">
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-sky-500"/>
        <select value={dept} onChange={e=>setDept(e.target.value)} className="bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-sky-500">
          {DEPARTMENTS.map(d=><option key={d}>{d}</option>)}
        </select>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        {[["Total",queue.length,"sky"],["In Queue",inQueue.length,"amber"],["Completed",done.length,"emerald"]].map(([l,n,c])=>(
          <div key={l} className={`bg-slate-900 border border-${c}-500/30 rounded-xl p-3 text-center`}><p className={`text-2xl font-bold text-${c}-400`}>{n}</p><p className="text-[10px] text-slate-500 mt-1">{l}</p></div>
        ))}
      </div>

      {/* Queue */}
      <div className="space-y-2">
        {queue.map(appt=>{
          const cls = STATUS_COLOR[appt.status] || STATUS_COLOR.SCHEDULED;
          return (
            <div key={appt._id} className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex items-center gap-4 hover:border-slate-700 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0"><span className="text-sm font-bold text-sky-400">#{appt.tokenNumber}</span></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-100 truncate">{appt.patientName}</p>
                <p className="text-[10px] text-slate-500 flex items-center gap-2"><span>{appt.patientMrn}</span><span className="flex items-center gap-0.5"><Clock className="w-3 h-3"/>{appt.slotTime}</span></p>
              </div>
              <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full border shrink-0 ${cls}`}>{appt.status.replace("_"," ")}</span>
              {appt.status === "SCHEDULED" && <button onClick={()=>updateStatus(appt._id,"CHECKED_IN")} className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/30 text-amber-400 rounded-lg text-[10px] font-bold cursor-pointer shrink-0">Check In</button>}
              {appt.status === "CHECKED_IN" && <button onClick={()=>updateStatus(appt._id,"IN_CONSULTATION")} className="px-2.5 py-1 bg-violet-500/20 hover:bg-violet-500/30 border border-violet-500/30 text-violet-400 rounded-lg text-[10px] font-bold cursor-pointer shrink-0">Call In</button>}
              {appt.status === "IN_CONSULTATION" && <button onClick={()=>updateStatus(appt._id,"COMPLETED")} className="px-2.5 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-400 rounded-lg text-[10px] font-bold cursor-pointer shrink-0"><CheckCircle className="w-3 h-3 inline mr-0.5"/>Done</button>}
            </div>
          );
        })}
        {!loading && queue.length === 0 && <div className="text-center py-10 text-slate-500 text-sm">No appointments for {date} in {dept}.</div>}
      </div>

      {/* Book modal */}
      {showBook && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={()=>setShowBook(false)}>
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md" onClick={e=>e.stopPropagation()}>
            <h3 className="text-sm font-bold text-sky-400 mb-4 flex items-center gap-2"><Calendar className="w-4 h-4"/>Book Appointment</h3>
            <form onSubmit={bookAppt} className="space-y-3">
              {[["Patient MRN","patientMrn","text"],["Patient Name","patientName","text"],["Doctor Name","doctorName","text"]].map(([label,field,type])=>(
                <div key={field}><label className="text-[10px] text-slate-400">{label}</label><input type={type} value={form[field]} required onChange={e=>setForm(f=>({...f,[field]:e.target.value}))} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-sky-500"/></div>
              ))}
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-[10px] text-slate-400">Department</label><select value={form.department} onChange={e=>setForm(f=>({...f,department:e.target.value}))} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none">{DEPARTMENTS.map(d=><option key={d}>{d}</option>)}</select></div>
                <div><label className="text-[10px] text-slate-400">Slot Time</label><input type="time" value={form.slotTime} onChange={e=>setForm(f=>({...f,slotTime:e.target.value}))} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none"/></div>
              </div>
              <div><label className="text-[10px] text-slate-400">Date</label><input type="date" value={form.appointmentDate} onChange={e=>setForm(f=>({...f,appointmentDate:e.target.value}))} required className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none"/></div>
              <button type="submit" className="w-full py-2.5 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-xs font-bold cursor-pointer">Book Appointment</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
