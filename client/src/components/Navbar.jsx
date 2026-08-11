import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Activity, Upload, Search, Layers, Columns, ShieldCheck, UserCheck, Settings, Building2, ChevronDown, Bell, Brain, Bed, AlertTriangle, Calendar, Heart, FlaskConical, Clock, Shield, User } from "lucide-react";
import { fetchJson } from "../api/client";

const CLINICAL_LINKS = [
  { name:"Doctor AI Copilot", path:"/copilot", icon:Brain, color:"violet" },
  { name:"Patient Timeline", path:"/timeline", icon:Clock, color:"sky" },
  { name:"Appointment Queue", path:"/appointments", icon:Calendar, color:"sky" },
  { name:"Nurse Station", path:"/nurse", icon:Heart, color:"emerald" },
  { name:"Lab Order Sets", path:"/lab-orders", icon:FlaskConical, color:"emerald" },
  { name:"Emergency", path:"/emergency", icon:AlertTriangle, color:"rose" },
  { name:"Bed Board", path:"/beds", icon:Bed, color:"amber" },
];

const ADMIN_LINKS = [
  { name:"Hospital HIS", path:"/his", icon:Building2 },
  { name:"Admin Console", path:"/admin", icon:Settings },
  { name:"Consent Mgmt", path:"/consent", icon:Shield },
  { name:"Security Monitor", path:"/security", icon:ShieldCheck },
  { name:"Patient Portal", path:"/patient-portal", icon:User },
];

function Dropdown({ label, icon: Icon, links, color = "sky" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const loc = useLocation();
  useEffect(() => { const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }; document.addEventListener("mousedown", h); return () => document.removeEventListener("mousedown", h); }, []);
  const isActive = links.some(l => loc.pathname === l.path);
  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen(!open)} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${isActive ? `bg-${color}-500/10 text-${color}-400 border border-${color}-500/30` : "text-slate-300 hover:text-white hover:bg-slate-800/60"}`}>
        <Icon className="w-4 h-4"/>{label}<ChevronDown className={`w-3 h-3 transition-transform ${open?"rotate-180":""}`}/>
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 w-52 bg-slate-950 border border-slate-800 rounded-xl shadow-2xl shadow-black/50 z-50 py-1 overflow-hidden">
          {links.map(l => {
            const LIcon = l.icon;
            return (
              <Link key={l.path} to={l.path} onClick={() => setOpen(false)} className={`flex items-center gap-2.5 px-3 py-2 text-xs transition-colors ${loc.pathname===l.path?"text-sky-400 bg-sky-500/10":"text-slate-300 hover:text-white hover:bg-slate-800"}`}>
                <LIcon className="w-3.5 h-3.5"/>{l.name}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

function NotificationBell() {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);
  useEffect(() => {
    fetchJson("/notifications?unreadOnly=true&limit=5").then(r => { setCount(r.unreadCount||0); setNotifications(r.data||[]); }).catch(()=>{});
    const iv = setInterval(() => fetchJson("/notifications?unreadOnly=true&limit=5").then(r=>{ setCount(r.unreadCount||0); setNotifications(r.data||[]); }).catch(()=>{}), 30000);
    return () => clearInterval(iv);
  }, []);
  const markRead = async (id) => {
    await fetchJson(`/notifications/${id}/read`, { method:"PATCH" }).catch(()=>{});
    setNotifications(n=>n.filter(x=>x._id!==id)); setCount(c=>Math.max(0,c-1));
  };
  return (
    <div className="relative" ref={ref}>
      <button onClick={()=>setOpen(!open)} className="relative p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer">
        <Bell className="w-5 h-5"/>
        {count > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">{count > 9?"9+":count}</span>}
      </button>
      {open && (
        <div className="absolute top-full right-0 mt-1 w-72 bg-slate-950 border border-slate-800 rounded-xl shadow-2xl z-50 overflow-hidden">
          <div className="p-3 border-b border-slate-800 flex justify-between items-center">
            <span className="text-xs font-bold text-slate-200">Notifications</span>
            {count>0&&<span className="text-[10px] text-rose-400 font-bold">{count} unread</span>}
          </div>
          {notifications.length > 0 ? notifications.map(n=>(
            <div key={n._id} className="px-3 py-2.5 border-b border-slate-800/60 hover:bg-slate-900 flex items-start gap-2">
              <div className="flex-1 min-w-0"><p className="text-xs font-semibold text-slate-100 truncate">{n.title}</p><p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{n.body}</p><p className="text-[10px] text-slate-600 mt-0.5">{n.type}</p></div>
              <button onClick={()=>markRead(n._id)} className="text-[10px] text-sky-400 hover:text-sky-300 shrink-0 cursor-pointer">✓</button>
            </div>
          )) : <p className="text-center text-slate-500 text-xs py-6">No new notifications</p>}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const location = useLocation();
  const baseLinks = [
    { name:"Research Catalog", path:"/tests", icon:Search },
    { name:"Categories", path:"/categories", icon:Layers },
    { name:"Compare Tests", path:"/compare", icon:Columns },
    { name:"Panels", path:"/panels", icon:Activity },
    { name:"Sources", path:"/sources", icon:ShieldCheck },
  ];
  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-emerald-400 p-0.5 shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center"><Activity className="w-5 h-5 text-sky-400"/></div>
          </div>
          <div className="hidden sm:block">
            <span className="text-base font-bold bg-gradient-to-r from-white via-slate-200 to-sky-400 bg-clip-text text-transparent">SCEC Platform</span>
            <span className="block text-[10px] text-sky-400 font-mono tracking-wider">HIS + LIS + EMR + AI</span>
          </div>
        </Link>
        <nav className="hidden lg:flex items-center gap-0.5">
          {baseLinks.map(link=>{
            const Icon=link.icon; const isActive=location.pathname===link.path;
            return <Link key={link.path} to={link.path} className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${isActive?"bg-sky-500/10 text-sky-400 border border-sky-500/30":"text-slate-300 hover:text-white hover:bg-slate-800/60"}`}><Icon className="w-4 h-4"/>{link.name}</Link>;
          })}
          <Dropdown label="Clinical" icon={Heart} links={CLINICAL_LINKS} color="emerald"/>
          <Dropdown label="Hospital" icon={Building2} links={ADMIN_LINKS} color="sky"/>
        </nav>
        <div className="flex items-center gap-2">
          <NotificationBell/>
          <Link to="/upload" className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-slate-950 font-semibold text-xs shadow-md shadow-sky-500/10 transition-all hover:scale-105"><Upload className="w-4 h-4"/>Analyze Report</Link>
          <Link to="/login" className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors" title="Login"><UserCheck className="w-5 h-5"/></Link>
        </div>
      </div>
    </header>
  );
}
