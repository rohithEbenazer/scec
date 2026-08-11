import React, { useState, useEffect } from "react";
import { Shield, CheckCircle, XCircle, Clock } from "lucide-react";
import { fetchJson } from "../api/client";

const CONSENT_TYPES = [
  { type:"TREATMENT", label:"Treatment Consent", desc:"Authorization for medical treatment and procedures.", color:"emerald" },
  { type:"DATA_SHARING", label:"Data Sharing", desc:"Permission to share health data with authorized providers.", color:"sky" },
  { type:"AI_PROCESSING", label:"AI Processing", desc:"Consent for AI-assisted analysis of your health records.", color:"violet" },
  { type:"RESEARCH", label:"Research Participation", desc:"Consent to use anonymized data for medical research.", color:"amber" },
  { type:"COMMUNICATION", label:"Communications", desc:"Permission to contact via email, SMS, or push notifications.", color:"rose" }
];

export default function ConsentPage() {
  const [mrn, setMrn] = useState("");
  const [activeMrn, setActiveMrn] = useState(null);
  const [consents, setConsents] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    if (!activeMrn) return;
    setLoading(true);
    try { const res = await fetchJson(`/consent/${activeMrn}`); setConsents(res.data||[]); } catch {} finally { setLoading(false); }
  };

  useEffect(()=>{ load(); },[activeMrn]);

  const updateConsent = async (type, status) => {
    try {
      await fetchJson(`/consent/${activeMrn}`, { method:"POST", body: JSON.stringify({ type, status, method:"DIGITAL", recordedBy:"System" }) });
      await load();
    } catch {}
  };

  const getStatus = (type) => consents.find(c=>c.type===type)?.status || "PENDING";

  return (
    <div className="py-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center"><Shield className="w-5 h-5 text-violet-400"/></div>
        <div><h1 className="text-xl font-bold text-slate-100">Consent Management</h1><p className="text-xs text-slate-400">GDPR/HIPAA compliant patient consent records</p></div>
      </div>

      <form onSubmit={e=>{e.preventDefault();setActiveMrn(mrn.trim());}} className="flex gap-2 mb-6">
        <input value={mrn} onChange={e=>setMrn(e.target.value)} placeholder="Enter Patient MRN..." className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500"/>
        <button type="submit" className="px-5 py-2.5 bg-violet-500 hover:bg-violet-400 text-white rounded-xl text-sm font-bold cursor-pointer">Load</button>
      </form>

      {activeMrn && (
        <div className="space-y-3">
          <p className="text-xs text-slate-500 mb-4">Patient: <span className="text-slate-300 font-mono">{activeMrn}</span> · All consent changes are audit-logged with timestamp and method.</p>
          {CONSENT_TYPES.map(ct=>{
            const status = getStatus(ct.type);
            return (
              <div key={ct.type} className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-bold text-slate-100">{ct.label}</p>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${status==="GRANTED"?"bg-emerald-500/10 text-emerald-400 border border-emerald-500/30":status==="WITHDRAWN"?"bg-rose-500/10 text-rose-400 border border-rose-500/30":"bg-amber-500/10 text-amber-400 border border-amber-500/30"}`}>
                        {status==="GRANTED"&&<CheckCircle className="w-3 h-3"/>}{status==="WITHDRAWN"&&<XCircle className="w-3 h-3"/>}{status==="PENDING"&&<Clock className="w-3 h-3"/>}{status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">{ct.desc}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button onClick={()=>updateConsent(ct.type,"GRANTED")} disabled={status==="GRANTED"} className="px-3 py-1.5 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/30 text-emerald-400 rounded-lg text-[10px] font-bold cursor-pointer disabled:opacity-40">Grant</button>
                    <button onClick={()=>updateConsent(ct.type,"WITHDRAWN")} disabled={status==="WITHDRAWN"} className="px-3 py-1.5 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 text-rose-400 rounded-lg text-[10px] font-bold cursor-pointer disabled:opacity-40">Withdraw</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
