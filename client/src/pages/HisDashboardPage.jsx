import React, { useState, useEffect } from 'react';
import { Building2, Users, Calendar, Clock, FileText, Pill, DollarSign, Activity, AlertTriangle, CheckCircle, ShieldAlert, ArrowRight } from 'lucide-react';
import { fetchJson } from '../api/client';

export default function HisDashboardPage() {
  const [activeTab, setActiveTab] = useState('patients');
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [timeline, setTimeline] = useState(null);
  const [selectedMrn, setSelectedMrn] = useState('HOSP-2026-00001234');
  const [pharmacy, setPharmacy] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [ptsRes, aptsRes, pharmRes, invRes, timeRes] = await Promise.all([
          fetchJson('/his/patients'),
          fetchJson('/his/appointments'),
          fetchJson('/his/pharmacy'),
          fetchJson('/his/billing'),
          fetchJson(`/his/timeline/${selectedMrn}`)
        ]);

        setPatients(ptsRes.data || []);
        setAppointments(aptsRes.data || []);
        setPharmacy(pharmRes.data || []);
        setInvoices(invRes.data || []);
        setTimeline(timeRes.data || null);
      } catch (err) {
        console.error('Failed loading HIS data', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [selectedMrn]);

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12">
      {/* Header Banner */}
      <div className="glass-panel p-8 rounded-3xl border border-slate-700/80 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900">
        <div className="absolute -right-12 -top-12 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-semibold mb-3">
              <Building2 className="w-4 h-4" /> Hospital Information System (HIS / HMS) Console
            </div>
            <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">
              Clinical Operations & Master Patient Index
            </h1>
            <p className="text-sm text-slate-400 max-w-2xl mt-1">
              Enterprise clinical workflow management: Master Patient Index (MRN), OPD Queue Tokens, Electronic Medical Records (EMR), Pharmacy Stock, Billing & Clinical Timeline.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-slate-900 rounded-2xl border border-slate-800 text-center min-w-[100px]">
              <span className="text-xs text-slate-400 block">Total Patients</span>
              <span className="text-xl font-bold text-sky-400">{patients.length}</span>
            </div>
            <div className="p-3 bg-slate-900 rounded-2xl border border-slate-800 text-center min-w-[100px]">
              <span className="text-xs text-slate-400 block">OPD Tokens</span>
              <span className="text-xl font-bold text-emerald-400">{appointments.length}</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 mt-8 border-b border-slate-800/80 pb-3 overflow-x-auto scrollbar-none">
          {[
            { id: 'patients', label: 'Master Patient Index', icon: Users },
            { id: 'appointments', label: 'OPD Queue Tokens', icon: Calendar },
            { id: 'timeline', label: 'Patient Timeline', icon: Activity },
            { id: 'pharmacy', label: 'Pharmacy & Stock', icon: Pill },
            { id: 'billing', label: 'Billing & Claims', icon: DollarSign }
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                  active
                    ? 'bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: Master Patient Index */}
      {activeTab === 'patients' && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-700/80 bg-slate-950/80">
          <h2 className="text-lg font-bold text-slate-100 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-sky-400" /> Registered Master Patient Index (MPI)
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-900/60">
                  <th className="p-3">Hospital MRN</th>
                  <th className="p-3">Patient Name</th>
                  <th className="p-3">DOB / Gender</th>
                  <th className="p-3">Blood Group</th>
                  <th className="p-3">Chronic Conditions</th>
                  <th className="p-3">Insurance</th>
                  <th className="p-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {patients.map((p) => (
                  <tr key={p.mrn} className="hover:bg-slate-900/40 transition-colors">
                    <td className="p-3 font-mono font-bold text-sky-400">{p.mrn}</td>
                    <td className="p-3 font-semibold text-slate-100">{p.firstName} {p.lastName}</td>
                    <td className="p-3">{p.dateOfBirth} ({p.gender})</td>
                    <td className="p-3"><span className="px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 font-bold border border-rose-500/20">{p.bloodGroup}</span></td>
                    <td className="p-3">{p.chronicConditions.join(', ') || 'None'}</td>
                    <td className="p-3">{p.insuranceProvider}</td>
                    <td className="p-3 text-right">
                      <button
                        onClick={() => {
                          setSelectedMrn(p.mrn);
                          setActiveTab('timeline');
                        }}
                        className="px-3 py-1 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 text-[11px] font-semibold border border-sky-500/30 transition-colors cursor-pointer"
                      >
                        View Timeline
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: OPD Queue Tokens */}
      {activeTab === 'appointments' && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-700/80 bg-slate-950/80 space-y-4">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-400" /> OPD Appointments & Token Queue
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {appointments.map((apt) => (
              <div key={apt.appointmentId} className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center border border-emerald-500/30">
                      #{apt.tokenNumber}
                    </span>
                    <span className="text-xs font-bold text-slate-100">{apt.patientName}</span>
                    <span className="text-[10px] font-mono text-slate-400">({apt.patientMrn})</span>
                  </div>
                  <p className="text-xs text-slate-300">{apt.department} • {apt.doctorName}</p>
                  <p className="text-[11px] text-slate-400 mt-1">Time Slot: {apt.slotTime}</p>
                </div>

                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                  apt.status === 'CHECKED_IN' ? 'bg-sky-500/10 text-sky-400 border-sky-500/30' : 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                }`}>
                  {apt.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Patient Timeline */}
      {activeTab === 'timeline' && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-700/80 bg-slate-950/80 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <Activity className="w-5 h-5 text-amber-400" /> Patient Clinical Timeline
            </h2>
            <span className="text-xs font-mono bg-slate-900 text-sky-400 px-3 py-1 rounded-lg border border-slate-800">
              MRN: {selectedMrn}
            </span>
          </div>

          <div className="relative pl-6 border-l border-slate-800 space-y-6">
            {timeline && timeline.events && timeline.events.map((evt, idx) => (
              <div key={idx} className="relative group">
                <div className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-sky-500 border-2 border-slate-950"></div>
                <div className="p-4 bg-slate-900/80 border border-slate-800 rounded-2xl space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-sky-400">{evt.title}</span>
                    <span className="text-[10px] text-slate-500">{evt.date}</span>
                  </div>
                  <p className="text-xs text-slate-300">{evt.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Pharmacy Inventory */}
      {activeTab === 'pharmacy' && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-700/80 bg-slate-950/80 space-y-4">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <Pill className="w-5 h-5 text-purple-400" /> Pharmacy Inventory & Reorder Alerts
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold bg-slate-900/60">
                  <th className="p-3">Item Code</th>
                  <th className="p-3">Medication Name</th>
                  <th className="p-3">Form / Strength</th>
                  <th className="p-3">Batch & Expiry</th>
                  <th className="p-3">Stock Qty</th>
                  <th className="p-3 text-right">Unit Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-slate-300">
                {pharmacy.map((item) => (
                  <tr key={item.itemCode} className="hover:bg-slate-900/40 transition-colors">
                    <td className="p-3 font-mono text-purple-400 font-semibold">{item.itemCode}</td>
                    <td className="p-3 font-bold text-slate-100">{item.brandName} <span className="font-normal text-slate-400">({item.genericName})</span></td>
                    <td className="p-3">{item.form} • {item.strength}</td>
                    <td className="p-3">{item.batchNumber} (Exp: {item.expiryDate})</td>
                    <td className="p-3">
                      <span className={`px-2.5 py-0.5 rounded font-bold ${
                        item.stockQuantity <= item.reorderLevel
                          ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}>
                        {item.stockQuantity} units {item.stockQuantity <= item.reorderLevel && '(LOW STOCK)'}
                      </span>
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-slate-200">${item.unitPrice.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 5: Billing & Invoices */}
      {activeTab === 'billing' && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-700/80 bg-slate-950/80 space-y-4">
          <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-400" /> Patient Invoices & Insurance Claims
          </h2>

          <div className="space-y-3">
            {invoices.map((inv) => (
              <div key={inv.invoiceNumber} className="p-4 bg-slate-900 border border-slate-800 rounded-2xl space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-emerald-400">{inv.invoiceNumber}</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/20">
                    {inv.paymentStatus} ({inv.paymentMethod})
                  </span>
                </div>
                <p className="text-xs text-slate-200 font-semibold">{inv.patientName} <span className="font-mono text-slate-400 text-[10px]">({inv.patientMrn})</span></p>

                <div className="pt-2 border-t border-slate-800/60 space-y-1">
                  {inv.items.map((it, i) => (
                    <div key={i} className="flex justify-between text-[11px] text-slate-400">
                      <span>• {it.description}</span>
                      <span className="font-mono text-slate-200">${it.amount.toFixed(2)}</span>
                    </div>
                  ))}
                  <div className="flex justify-between text-xs font-bold text-slate-100 pt-1 border-t border-slate-800">
                    <span>Total Amount</span>
                    <span className="font-mono text-emerald-400">${inv.totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
