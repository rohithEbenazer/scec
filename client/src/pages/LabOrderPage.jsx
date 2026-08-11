import React, { useState, useEffect } from "react";
import { FlaskConical, CheckCircle, ChevronDown, ChevronUp, Send } from "lucide-react";
import { fetchJson } from "../api/client";

const CATEGORY_COLOR = { Endocrinology:"violet", Nephrology:"sky", Gastroenterology:"amber", Hematology:"rose", Surgery:"slate", Emergency:"red", Cardiology:"pink", General:"emerald" };

export default function LabOrderPage() {
  const [sets, setSets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [selected, setSelected] = useState(null);
  const [orderForm, setOrderForm] = useState({ patientMrn:"", doctorName:"", priority:"ROUTINE", notes:"" });
  const [ordering, setOrdering] = useState(false);
  const [orderResult, setOrderResult] = useState(null);

  useEffect(()=>{ fetchJson("/ordersets").then(r=>setSets(r.data||[])).catch(()=>{}).finally(()=>setLoading(false)); },[]);

  const placeOrder = async (e) => {
    e.preventDefault();
    if (!selected) return;
    setOrdering(true);
    try {
      const res = await fetchJson(`/ordersets/${selected._id}/order`, { method:"POST", body: JSON.stringify(orderForm) });
      setOrderResult(res.data);
    } catch (err) { alert(err.message); } finally { setOrdering(false); }
  };

  if (orderResult) return (
    <div className="py-6 max-w-md mx-auto text-center">
      <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4"><CheckCircle className="w-8 h-8 text-emerald-400"/></div>
      <h2 className="text-lg font-bold text-slate-100 mb-1">Order Placed</h2>
      <p className="text-xs text-slate-400 mb-4">Order ID: <span className="font-mono text-sky-400">{orderResult.orderId}</span></p>
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-left text-xs space-y-2">
        <div className="flex justify-between"><span className="text-slate-400">Panel</span><span className="text-slate-100 font-semibold">{orderResult.orderSet}</span></div>
        <div className="flex justify-between"><span className="text-slate-400">Patient MRN</span><span className="text-slate-100">{orderResult.patientMrn}</span></div>
        <div className="flex justify-between"><span className="text-slate-400">Priority</span><span className={`font-bold ${orderResult.priority==="STAT"?"text-rose-400":"text-sky-400"}`}>{orderResult.priority}</span></div>
        <div className="flex justify-between"><span className="text-slate-400">Tests</span><span className="text-slate-100">{orderResult.tests?.length}</span></div>
      </div>
      <button onClick={()=>{setOrderResult(null);setSelected(null);setOrderForm({patientMrn:"",doctorName:"",priority:"ROUTINE",notes:""});}} className="mt-4 px-4 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-xs font-bold cursor-pointer">New Order</button>
    </div>
  );

  return (
    <div className="py-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center"><FlaskConical className="w-5 h-5 text-emerald-400"/></div>
        <div><h1 className="text-xl font-bold text-slate-100">Smart Lab Order Sets</h1><p className="text-xs text-slate-400">Preset diagnostic panels · Select a panel to order for a patient</p></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Panel grid */}
        <div className="lg:col-span-2 space-y-3">
          {loading ? <p className="text-slate-400 text-sm">Loading panels...</p> : sets.map(set=>{
            const c = CATEGORY_COLOR[set.category] || "emerald";
            const isExp = expanded === set._id;
            return (
              <div key={set._id} className={`bg-slate-900 border rounded-xl overflow-hidden transition-colors ${selected?._id===set._id?"border-emerald-500/50":"border-slate-800 hover:border-slate-700"}`}>
                <div className="p-4 flex items-center gap-3 cursor-pointer" onClick={()=>setExpanded(isExp?null:set._id)}>
                  <div className={`w-8 h-8 rounded-lg bg-${c}-500/20 border border-${c}-500/30 flex items-center justify-center shrink-0`}><FlaskConical className={`w-4 h-4 text-${c}-400`}/></div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-100">{set.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">{set.description} · {set.tests?.length} tests</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={e=>{e.stopPropagation();setSelected(set);}} className={`px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer transition-colors ${selected?._id===set._id?"bg-emerald-500 text-white":"bg-slate-800 hover:bg-emerald-500/20 text-slate-400 hover:text-emerald-400 border border-slate-700"}`}>{selected?._id===set._id?"Selected":"Select"}</button>
                    {isExp ? <ChevronUp className="w-4 h-4 text-slate-500"/> : <ChevronDown className="w-4 h-4 text-slate-500"/>}
                  </div>
                </div>
                {isExp && <div className="px-4 pb-4 pt-0 border-t border-slate-800">
                  <div className="grid grid-cols-2 gap-1.5 mt-3">
                    {set.tests?.map((t,i)=><div key={i} className="flex items-center gap-1.5 text-[11px] text-slate-400"><div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"/>{t.testName}{t.priority==="STAT"&&<span className="text-rose-400 font-bold text-[9px]">STAT</span>}</div>)}
                  </div>
                </div>}
              </div>
            );
          })}
        </div>

        {/* Order form */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <h3 className="text-xs font-bold text-slate-300 mb-3">Place Order</h3>
          {selected ? (
            <div>
              <div className="mb-3 p-2.5 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
                <p className="text-[10px] text-emerald-400 font-bold">Selected Panel:</p>
                <p className="text-xs text-slate-100 font-semibold mt-0.5">{selected.name}</p>
                <p className="text-[10px] text-slate-400">{selected.tests?.length} tests</p>
              </div>
              <form onSubmit={placeOrder} className="space-y-3">
                {[["Patient MRN","patientMrn","text"],["Doctor Name","doctorName","text"]].map(([label,field,type])=>(
                  <div key={field}><label className="text-[10px] text-slate-400">{label}</label><input type={type} value={orderForm[field]} required onChange={e=>setOrderForm(f=>({...f,[field]:e.target.value}))} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"/></div>
                ))}
                <div><label className="text-[10px] text-slate-400">Priority</label><select value={orderForm.priority} onChange={e=>setOrderForm(f=>({...f,priority:e.target.value}))} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none"><option value="ROUTINE">Routine</option><option value="URGENT">Urgent</option><option value="STAT">STAT</option></select></div>
                <div><label className="text-[10px] text-slate-400">Clinical Notes</label><textarea value={orderForm.notes} onChange={e=>setOrderForm(f=>({...f,notes:e.target.value}))} rows={2} className="w-full mt-1 bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none resize-none"/></div>
                <button type="submit" disabled={ordering} className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"><Send className="w-3.5 h-3.5"/>{ordering?"Placing...":"Place Order"}</button>
              </form>
            </div>
          ) : <p className="text-slate-500 text-xs text-center py-8">Select a panel from the list to place an order.</p>}
        </div>
      </div>
    </div>
  );
}
