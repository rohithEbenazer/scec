import React, { useState, useEffect } from "react";
import { Calendar, FlaskConical, Pill, Stethoscope, AlertTriangle, Search, User, Clock } from "lucide-react";
import { fetchJson } from "../api/client";

const EVENT_CONFIG = {
  APPOINTMENT: { icon: Calendar, color: "sky", label: "Appointment" },
  ENCOUNTER: { icon: Stethoscope, color: "violet", label: "Consultation" },
  LAB_REPORT: { icon: FlaskConical, color: "emerald", label: "Lab Report" },
  PRESCRIPTION: { icon: Pill, color: "amber", label: "Prescription" },
  CRITICAL: { icon: AlertTriangle, color: "rose", label: "Critical Alert" }
};

const colorMap = { sky: "bg-sky-500/20 text-sky-400 border-sky-500/30", violet: "bg-violet-500/20 text-violet-400 border-violet-500/30", emerald: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30", amber: "bg-amber-500/20 text-amber-400 border-amber-500/30", rose: "bg-rose-500/20 text-rose-400 border-rose-500/30" };

export default function PatientTimelinePage() {
  const [mrn, setMrn] = useState("");
  const [timeline, setTimeline] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadTimeline = async (e) => {
    e.preventDefault();
    if (!mrn.trim()) return;
    setLoading(true); setError(null); setTimeline(null);
    try {
      const res = await fetchJson(`/patients/${mrn.trim()}/timeline`);
      setTimeline(res.data);
    } catch (err) { setError(err.message); } finally { setLoading(false); }
  };

  const groupedByYear = timeline?.events?.reduce((acc, ev) => {
    const year = ev.date?.split("-")[0] || "Unknown";
    if (!acc[year]) acc[year] = [];
    acc[year].push(ev);
    return acc;
  }, {});

  return (
    <div className="py-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center"><Clock className="w-5 h-5 text-sky-400"/></div>
        <div><h1 className="text-xl font-bold text-slate-100">Longitudinal Patient Timeline</h1><p className="text-xs text-slate-400">Complete chronological view of patient history</p></div>
      </div>

      <form onSubmit={loadTimeline} className="flex gap-2 mb-6 max-w-md">
        <input value={mrn} onChange={e=>setMrn(e.target.value)} placeholder="Enter Patient MRN..." className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500"/>
        <button type="submit" disabled={loading} className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-sm font-bold cursor-pointer disabled:opacity-50">
          {loading ? "Loading..." : <><Search className="w-4 h-4 inline mr-1"/>Load</>}
        </button>
      </form>

      {error && <div className="p-4 bg-rose-950/50 border border-rose-500/30 rounded-xl text-rose-300 text-sm mb-4">{error}</div>}

      {timeline && (<>
        {/* Patient card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center"><User className="w-6 h-6 text-slate-400"/></div>
          <div>
            <h2 className="text-base font-bold text-slate-100">{timeline.patient?.firstName} {timeline.patient?.lastName}</h2>
            <p className="text-xs text-slate-400">{timeline.patient?.mrn} · {timeline.patient?.gender} · {timeline.patient?.bloodGroup}</p>
          </div>
          <div className="ml-auto flex gap-3 text-center">
            {[["Appointments", timeline.counts?.appointments],["Encounters", timeline.counts?.encounters],["Reports", timeline.counts?.reports]].map(([label,n])=>(
              <div key={label}><p className="text-lg font-bold text-sky-400">{n}</p><p className="text-[10px] text-slate-500">{label}</p></div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        {Object.keys(groupedByYear||{}).sort((a,b)=>b-a).map(year=>(
          <div key={year} className="mb-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-bold text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">{year}</span>
              <div className="flex-1 border-t border-slate-800"/>
            </div>
            <div className="space-y-3 pl-4 border-l-2 border-slate-800 ml-4">
              {(groupedByYear[year]||[]).map((ev,i)=>{
                const cfg = EVENT_CONFIG[ev.type] || EVENT_CONFIG.APPOINTMENT;
                const Icon = cfg.icon;
                const cls = colorMap[cfg.color];
                return (
                  <div key={i} className="relative">
                    <div className={`absolute -left-[21px] w-4 h-4 rounded-full border flex items-center justify-center ${cls}`}><Icon className="w-2.5 h-2.5"/></div>
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 hover:border-slate-700 transition-colors">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${cls}`}>{cfg.label}</span>
                            <span className="text-[10px] text-slate-500">{ev.date}</span>
                          </div>
                          <p className="text-xs font-semibold text-slate-100">{ev.title}</p>
                          {ev.subtitle && <p className="text-[10px] text-slate-400 mt-0.5">{ev.subtitle}</p>}
                          {ev.diagnosis && <p className="text-[10px] text-violet-300 mt-0.5">Dx: {ev.diagnosis}</p>}
                        </div>
                        {ev.status && <span className={`text-[10px] px-2 py-0.5 rounded-full shrink-0 ${ev.status==="COMPLETED"?"bg-emerald-500/10 text-emerald-400":"bg-slate-800 text-slate-400"}`}>{ev.status}</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {timeline.events?.length === 0 && <p className="text-slate-400 text-sm text-center py-8">No events found for this patient.</p>}
      </>)}
    </div>
  );
}
