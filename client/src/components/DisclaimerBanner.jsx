import React, { useState } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function DisclaimerBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-amber-950/80 border-b border-amber-500/30 text-amber-200 px-4 py-2 text-xs flex items-center justify-between z-50 relative">
      <div className="flex items-center gap-2 max-w-6xl mx-auto">
        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
        <span>
          <strong>EDUCATIONAL & DECISION SUPPORT PLATFORM ONLY</strong>: This application does not diagnose disease, replace a doctor, or make clinical decisions. Laboratory results vary by laboratory method and must be evaluated with clinical context by a qualified healthcare professional.
        </span>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="text-amber-400 hover:text-amber-100 p-1 rounded transition-colors shrink-0"
        title="Dismiss warning"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
