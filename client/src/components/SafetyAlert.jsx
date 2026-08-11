import React from 'react';
import { ShieldAlert, PhoneCall } from 'lucide-react';

export default function SafetyAlert({ message }) {
  return (
    <div className="bg-rose-950/80 border border-rose-500/50 p-4 rounded-xl text-rose-200 space-y-2 my-4 shadow-lg shadow-rose-950/50 animate-pulse">
      <div className="flex items-center gap-2 text-rose-400 font-bold text-sm">
        <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />
        <span>POTENTIAL MEDICAL EMERGENCY ALERT</span>
      </div>
      <p className="text-xs text-rose-200 leading-relaxed font-medium">
        {message || 'The reported values or query indicate a potentially critical clinical threshold. Please contact your physician or seek urgent emergency medical evaluation immediately.'}
      </p>
      <div className="pt-2 border-t border-rose-500/30 flex items-center justify-between text-xs">
        <span className="font-mono text-rose-400">Emergency Services: 911 / 112</span>
        <span className="flex items-center gap-1 text-rose-300 font-semibold">
          <PhoneCall className="w-3.5 h-3.5 text-rose-400" /> Seek Immediate Clinical Care
        </span>
      </div>
    </div>
  );
}
