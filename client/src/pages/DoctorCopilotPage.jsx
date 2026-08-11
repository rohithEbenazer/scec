import React, { useState, useRef, useEffect } from "react";
import { Bot, User, Search, Brain, AlertTriangle, CheckCircle, Clock, FlaskConical, Stethoscope, ChevronRight, Sparkles, BookOpen, Shield } from "lucide-react";
import { fetchJson } from "../api/client";

function MsgBubble({ msg }) {
  const isUser = msg.sender === "user";
  return (
    <div className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && <div className="w-7 h-7 rounded-lg bg-violet-500/20 border border-violet-500/30 flex items-center justify-center shrink-0 mt-1"><Brain className="w-4 h-4 text-violet-400"/></div>}
      <div className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${isUser ? "bg-sky-500 text-white rounded-tr-none" : "bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-none"}`}>
        <p style={{whiteSpace:"pre-wrap"}}>{msg.text}</p>
        {msg.aiEngine && <div className="mt-2 pt-2 border-t border-slate-700 flex items-center gap-2 flex-wrap">
          <span className="text-[10px] font-mono text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded border border-violet-500/20">Engine: {msg.aiEngine}</span>
          {msg.requiresDoctorApproval && <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 flex items-center gap-1"><Shield className="w-3 h-3"/> Doctor Approval Required</span>}
        </div>}
      </div>
      {isUser && <div className="w-7 h-7 rounded-lg bg-sky-500/20 border border-sky-500/30 flex items-center justify-center shrink-0 mt-1"><User className="w-4 h-4 text-sky-400"/></div>}
    </div>
  );
}

export default function DoctorCopilotPage() {
  const [mrnInput, setMrnInput] = useState("");
  const [activeMrn, setActiveMrn] = useState(null);
  const [patients, setPatients] = useState([]);
  const [messages, setMessages] = useState([{sender:"ai", text:"Hello Doctor! I am your AI Clinical Copilot.\n\nSearch for a patient by MRN or name, then ask me anything about their record.\n\n⚠️ All AI responses require your review and approval before any clinical action.", aiEngine: null}]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [summarizing, setSummarizing] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const searchPatients = async (e) => {
    e.preventDefault();
    if (!mrnInput.trim()) return;
    setSearching(true);
    try {
      const res = await fetchJson(`/patients?search=${encodeURIComponent(mrnInput)}&limit=5`);
      setPatients(res.data || []);
    } catch { setPatients([]); } finally { setSearching(false); }
  };

  const selectPatient = (patient) => {
    setActiveMrn(patient.mrn);
    setMessages(prev => [...prev, {sender:"ai", text:`Patient selected: ${patient.firstName} ${patient.lastName} (${patient.mrn})\nGender: ${patient.gender} | Blood Group: ${patient.bloodGroup}\nConditions: ${(patient.chronicConditions||[]).join(", ")||"None"}\n\nYou can now ask questions about this patient or click "Generate Summary".`, aiEngine: null}]);
    setPatients([]);
    setMrnInput("");
  };

  const sendQuery = async (text) => {
    const q = text || query;
    if (!q.trim() || !activeMrn) return;
    setMessages(prev => [...prev, {sender:"user", text: q}]);
    setQuery("");
    setLoading(true);
    try {
      const res = await fetchJson("/copilot/ask", { method: "POST", body: JSON.stringify({ patientMrn: activeMrn, query: q }) });
      const d = res.data || {};
      setMessages(prev => [...prev, {sender:"ai", text: d.answer || "No response generated.", aiEngine: d.aiEngine, requiresDoctorApproval: d.requiresDoctorApproval}]);
    } catch (err) {
      setMessages(prev => [...prev, {sender:"ai", text: `Error: ${err.message}`, aiEngine: null}]);
    } finally { setLoading(false); }
  };

  const generateSummary = async () => {
    if (!activeMrn) return;
    setSummarizing(true);
    setMessages(prev => [...prev, {sender:"user", text:"Generate a clinical summary for this patient."}]);
    try {
      const res = await fetchJson(`/copilot/summarize/${activeMrn}`, { method: "POST" });
      const d = res.data || {};
      setMessages(prev => [...prev, {sender:"ai", text: d.answer || "Summary unavailable.", aiEngine: d.aiEngine, requiresDoctorApproval: d.requiresDoctorApproval}]);
    } catch (err) {
      setMessages(prev => [...prev, {sender:"ai", text: `Error: ${err.message}`, aiEngine: null}]);
    } finally { setSummarizing(false); }
  };

  const compareLabs = async () => {
    if (!activeMrn) return;
    setLoading(true);
    setMessages(prev => [...prev, {sender:"user", text:"Compare current lab results with previous results."}]);
    try {
      const res = await fetchJson(`/copilot/compare/${activeMrn}`, { method: "POST" });
      const d = res.data || {};
      setMessages(prev => [...prev, {sender:"ai", text: d.answer || "Comparison unavailable.", aiEngine: d.aiEngine, requiresDoctorApproval: d.requiresDoctorApproval}]);
    } catch (err) {
      setMessages(prev => [...prev, {sender:"ai", text: `Error: ${err.message}`, aiEngine: null}]);
    } finally { setLoading(false); }
  };

  const quickQuestions = ["What are the latest lab abnormalities?", "Are there any medication interactions to watch?", "What follow-up tests are recommended?", "Summarize the patient's chronic conditions."];

  return (
    <div className="py-6 max-w-6xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center"><Brain className="w-5 h-5 text-violet-400"/></div>
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">Doctor AI Copilot <Sparkles className="w-4 h-4 text-amber-400"/></h1>
          <p className="text-xs text-slate-400">Grounded clinical summaries · Doctor approval required for all AI outputs</p>
        </div>
        {activeMrn && <span className="ml-auto text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full">Patient: {activeMrn}</span>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[600px]">
        {/* Left panel */}
        <div className="space-y-3 flex flex-col">
          {/* Patient search */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
            <h3 className="text-xs font-bold text-slate-300 mb-3 flex items-center gap-2"><Search className="w-3.5 h-3.5 text-sky-400"/>Patient Search</h3>
            <form onSubmit={searchPatients} className="flex gap-2">
              <input value={mrnInput} onChange={e=>setMrnInput(e.target.value)} placeholder="MRN or name..." className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-sky-500"/>
              <button type="submit" disabled={searching} className="px-3 py-2 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-xs font-bold cursor-pointer disabled:opacity-50">{searching?"...":"Go"}</button>
            </form>
            {patients.length > 0 && <div className="mt-2 space-y-1">
              {patients.map(p => <button key={p.mrn} onClick={()=>selectPatient(p)} className="w-full text-left p-2 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer">
                <p className="text-xs font-semibold text-slate-100">{p.firstName} {p.lastName}</p>
                <p className="text-[10px] text-slate-400">{p.mrn} · {p.gender}</p>
              </button>)}
            </div>}
          </div>

          {/* AI Actions */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex-1">
            <h3 className="text-xs font-bold text-slate-300 mb-3 flex items-center gap-2"><Stethoscope className="w-3.5 h-3.5 text-violet-400"/>AI Actions</h3>
            <div className="space-y-2">
              <button onClick={generateSummary} disabled={!activeMrn||summarizing} className="w-full p-2.5 bg-violet-500/10 hover:bg-violet-500/20 border border-violet-500/30 text-violet-300 rounded-xl text-xs flex items-center gap-2 cursor-pointer disabled:opacity-40 transition-colors">
                <Brain className="w-3.5 h-3.5"/>{summarizing?"Generating...":"Generate Clinical Summary"}
              </button>
              <button onClick={compareLabs} disabled={!activeMrn||loading} className="w-full p-2.5 bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-sky-300 rounded-xl text-xs flex items-center gap-2 cursor-pointer disabled:opacity-40 transition-colors">
                <FlaskConical className="w-3.5 h-3.5"/>{loading?"Comparing...":"Compare Lab Results"}
              </button>
            </div>
            <div className="mt-4">
              <p className="text-[10px] font-semibold text-slate-500 mb-2">Quick Questions</p>
              <div className="space-y-1">
                {quickQuestions.map((q,i) => <button key={i} onClick={()=>sendQuery(q)} disabled={!activeMrn} className="w-full text-left p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-[10px] text-slate-400 hover:text-sky-300 cursor-pointer disabled:opacity-40 transition-colors flex items-center gap-1.5"><ChevronRight className="w-3 h-3 shrink-0"/>{q}</button>)}
              </div>
            </div>
          </div>
        </div>

        {/* Chat panel */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl flex flex-col overflow-hidden">
          <div className="p-3 border-b border-slate-800 flex items-center gap-2">
            <Brain className="w-4 h-4 text-violet-400"/>
            <span className="text-xs font-bold text-slate-200">AI Clinical Copilot Chat</span>
            <span className="ml-auto flex items-center gap-1 text-[10px] text-amber-400"><AlertTriangle className="w-3 h-3"/>Requires doctor approval</span>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
            {messages.map((m,i) => <MsgBubble key={i} msg={m}/>)}
            {loading && <div className="flex gap-2 items-center text-slate-400 text-xs"><Brain className="w-4 h-4 animate-pulse text-violet-400"/>Analysing patient record with Gemini AI...</div>}
            <div ref={messagesEndRef}/>
          </div>
          <form onSubmit={e=>{e.preventDefault();sendQuery();}} className="p-3 border-t border-slate-800 flex gap-2">
            <input value={query} onChange={e=>setQuery(e.target.value)} placeholder={activeMrn?"Ask about this patient...":"Select a patient first"} disabled={!activeMrn} className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-violet-500 disabled:opacity-40"/>
            <button type="submit" disabled={!query.trim()||!activeMrn||loading} className="px-4 py-2 bg-violet-500 hover:bg-violet-400 disabled:opacity-40 text-white rounded-xl text-xs font-bold cursor-pointer transition-all">Send</button>
          </form>
        </div>
      </div>
    </div>
  );
}
