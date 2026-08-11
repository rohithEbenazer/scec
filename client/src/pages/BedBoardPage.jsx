import React, { useState, useEffect } from "react";
import { Bed, RefreshCw, X } from "lucide-react";
import { fetchJson } from "../api/client";

const STATUS_CONFIG = {
  AVAILABLE:   { label: "Available",    dot: "bg-emerald-400", card: "border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/10", text: "text-emerald-400" },
  OCCUPIED:    { label: "Occupied",     dot: "bg-rose-400",    card: "border-rose-500/30 bg-rose-500/5 hover:bg-rose-500/10",    text: "text-rose-400" },
  CLEANING:    { label: "Cleaning",     dot: "bg-amber-400",   card: "border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10",  text: "text-amber-400" },
  RESERVED:    { label: "Reserved",     dot: "bg-sky-400",     card: "border-sky-500/30 bg-sky-500/5 hover:bg-sky-500/10",      text: "text-sky-400" },
  MAINTENANCE: { label: "Maintenance",  dot: "bg-slate-500",   card: "border-slate-600 bg-slate-800/50",                          text: "text-slate-500" }
};

const WARDS = ["ICU", "GENERAL", "MATERNITY", "PEDIATRIC", "EMERGENCY"];

export default function BedBoardPage() {
  const [beds, setBeds] = useState([]);
  const [summary, setSummary] = useState({});
  const [selectedWard, setSelectedWard] = useState("ALL");
  const [selectedBed, setSelectedBed] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchJson("/beds");
      setBeds(res.data || []);
      setSummary(res.summary || {});
    } catch { } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const filtered = selectedWard === "ALL" ? beds : beds.filter(b => b.ward === selectedWard);
  const byWard = filtered.reduce((acc, b) => { if (!acc[b.ward]) acc[b.ward] = []; acc[b.ward].push(b); return acc; }, {});

  const occupancyPct = summary.total ? Math.round((summary.occupied / summary.total) * 100) : 0;

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center"><Bed className="w-5 h-5 text-sky-400"/></div>
          <div><h1 className="text-xl font-bold text-slate-100">Live Bed Board</h1><p className="text-xs text-slate-400">Real-time hospital bed availability</p></div>
        </div>
        <button onClick={load} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 cursor-pointer"><RefreshCw className={`w-4 h-4 text-slate-400 ${loading?"animate-spin":""}`}/></button>
      </div>

      {/* Summary bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
        {[["Total Beds", summary.total, "text-slate-300"],["Available", summary.available, "text-emerald-400"],["Occupied", summary.occupied, "text-rose-400"],["Cleaning", summary.cleaning, "text-amber-400"],["Reserved/Maint.", (summary.reserved||0)+(summary.maintenance||0), "text-sky-400"]].map(([label,n,cls])=>(
          <div key={label} className="bg-slate-900 border border-slate-800 rounded-xl p-3 text-center">
            <p className={`text-2xl font-bold ${cls}`}>{n ?? "-"}</p>
            <p className="text-[10px] text-slate-500 mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Occupancy bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 mb-6">
        <div className="flex justify-between text-xs text-slate-400 mb-2"><span>Occupancy</span><span className="font-bold text-slate-200">{occupancyPct}%</span></div>
        <div className="w-full bg-slate-800 rounded-full h-2.5"><div className="bg-gradient-to-r from-emerald-500 to-rose-500 h-2.5 rounded-full transition-all" style={{width:`${occupancyPct}%`}}/></div>
      </div>

      {/* Ward filter */}
      <div className="flex gap-2 flex-wrap mb-6">
        {["ALL",...WARDS].map(w=>(
          <button key={w} onClick={()=>setSelectedWard(w)} className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${selectedWard===w?"bg-sky-500 text-white":"bg-slate-800 text-slate-400 hover:bg-slate-700"}`}>{w}</button>
        ))}
      </div>

      {/* Legend */}
      <div className="flex gap-4 flex-wrap mb-5 text-[10px]">
        {Object.entries(STATUS_CONFIG).map(([k,v])=>(
          <div key={k} className="flex items-center gap-1.5"><span className={`w-2.5 h-2.5 rounded-full ${v.dot}`}/><span className="text-slate-400">{v.label}</span></div>
        ))}
      </div>

      {/* Bed grid per ward */}
      {Object.keys(byWard).map(ward=>(
        <div key={ward} className="mb-8">
          <h2 className="text-sm font-bold text-slate-300 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0"/>
            {ward} Ward
            <span className="text-slate-500 font-normal">({byWard[ward].length} beds)</span>
          </h2>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
            {byWard[ward].map(bed=>{
              const cfg = STATUS_CONFIG[bed.status] || STATUS_CONFIG.AVAILABLE;
              return (
                <button key={bed._id} onClick={()=>setSelectedBed(bed)} className={`p-2 rounded-xl border text-center cursor-pointer transition-all ${cfg.card}`}>
                  <span className={`text-[10px] font-bold block ${cfg.text}`}>{bed.bedNumber}</span>
                  <span className={`text-[9px] ${cfg.text} opacity-70`}>{cfg.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Bed detail drawer */}
      {selectedBed && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4" onClick={()=>setSelectedBed(null)}>
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 w-full max-w-sm" onClick={e=>e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-sm font-bold text-slate-100">Bed {selectedBed.bedNumber}</h3>
              <button onClick={()=>setSelectedBed(null)} className="p-1 rounded-lg hover:bg-slate-800 cursor-pointer"><X className="w-4 h-4 text-slate-400"/></button>
            </div>
            <div className="space-y-2 text-xs">
              {[["Ward", selectedBed.ward],["Room", selectedBed.roomNumber],["Status", selectedBed.status],["Patient MRN", selectedBed.currentPatientMrn||"—"],["Patient Name", selectedBed.currentPatientName||"—"],["Admitted At", selectedBed.admittedAt ? new Date(selectedBed.admittedAt).toLocaleString() : "—"]].map(([k,v])=>(
                <div key={k} className="flex justify-between"><span className="text-slate-500">{k}</span><span className="text-slate-200 font-semibold">{v}</span></div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
