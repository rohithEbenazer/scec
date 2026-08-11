import React, { useState } from "react";
import { User, Calendar, FlaskConical, Pill, CreditCard, MessageSquare, Clock, Shield, ChevronRight } from "lucide-react";

const NAV_ITEMS = [
  { id:"appointments", icon:Calendar, label:"Appointments", color:"sky" },
  { id:"reports", icon:FlaskConical, label:"Lab Reports", color:"emerald" },
  { id:"prescriptions", icon:Pill, label:"Prescriptions", color:"violet" },
  { id:"bills", icon:CreditCard, label:"Bills", color:"amber" },
  { id:"timeline", icon:Clock, label:"Medical Timeline", color:"rose" },
  { id:"consent", icon:Shield, label:"My Consent", color:"indigo" },
  { id:"messages", icon:MessageSquare, label:"Messages", color:"teal" },
  { id:"profile", icon:User, label:"Profile", color:"slate" }
];

export default function PatientPortalPage() {
  const [activeTab, setActiveTab] = useState("appointments");
  const active = NAV_ITEMS.find(n=>n.id===activeTab);

  return (
    <div className="py-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center"><User className="w-5 h-5 text-sky-400"/></div>
        <div><h1 className="text-xl font-bold text-slate-100">Patient Portal</h1><p className="text-xs text-slate-400">Your health dashboard · View appointments, reports, and more</p></div>
      </div>

      {/* Login notice */}
      <div className="mb-6 p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-300 text-xs flex items-center gap-3">
        <Shield className="w-4 h-4 shrink-0"/>
        <span>Patient portal requires login. Register or log in to access your personal health data. JWT-secured with patient-role access control.</span>
        <a href="/login" className="ml-auto text-amber-400 font-bold hover:text-amber-300 whitespace-nowrap flex items-center gap-1">Login <ChevronRight className="w-3 h-3"/></a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Side nav */}
        <div className="space-y-1">
          {NAV_ITEMS.map(item=>{
            const Icon = item.icon;
            return (
              <button key={item.id} onClick={()=>setActiveTab(item.id)} className={`w-full flex items-center gap-3 p-3 rounded-xl text-sm cursor-pointer transition-colors ${activeTab===item.id?`bg-${item.color}-500/20 border border-${item.color}-500/30 text-${item.color}-300`:"text-slate-400 hover:bg-slate-800 hover:text-slate-200"}`}>
                <Icon className="w-4 h-4 shrink-0"/>
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Content panel */}
        <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-sm font-bold text-slate-100 mb-4 flex items-center gap-2">
            {active && React.createElement(active.icon, {className:`w-4 h-4 text-${active.color}-400`})}
            {active?.label}
          </h2>
          <div className="text-center py-12">
            <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto mb-3">
              {active && React.createElement(active.icon, {className:"w-6 h-6 text-slate-500"})}
            </div>
            <p className="text-slate-400 text-sm">Please log in to view your {active?.label?.toLowerCase()}.</p>
            <p className="text-slate-600 text-xs mt-1">Your health data is encrypted and accessible only to you and your authorized care team.</p>
            <a href="/login" className="inline-block mt-4 px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-white rounded-xl text-xs font-bold">Login to Portal</a>
          </div>
        </div>
      </div>
    </div>
  );
}
