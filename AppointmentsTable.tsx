"use client";

import { useState } from "react";
import { Search, MoreVertical } from "lucide-react";
import { Appointment, AppointmentStatus } from "@/lib/data";

const statusStyles: Record<AppointmentStatus, string> = {
  Confirmed: "bg-vital-emerald/10 text-vital-emerald border-vital-emerald/20",
  Pending: "bg-vital-amber/10 text-vital-amber border-vital-amber/20",
  Completed: "bg-vital-indigo/10 text-vital-indigo border-vital-indigo/20",
  Cancelled: "bg-vital-rose/10 text-vital-rose border-vital-rose/20",
};

export default function AppointmentsTable({
  appointments,
}: {
  appointments: Appointment[];
}) {
  const [query, setQuery] = useState("");
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const filtered = appointments.filter(
    (a) =>
      a.patient.toLowerCase().includes(query.toLowerCase()) ||
      a.doctor.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="glass glass-hover rounded-2xl p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <div>
          <h3 className="font-display font-semibold text-white">Appointments</h3>
          <p className="text-xs text-slate-500 mt-0.5">{filtered.length} scheduled today</p>
        </div>
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search patient or doctor"
            className="focus-ring bg-white/5 border border-white/10 rounded-lg pl-9 pr-3 py-2 text-sm text-slate-200 placeholder:text-slate-500 outline-none w-56"
          />
        </div>
      </div>

      <div className="overflow-x-auto -mx-2">
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="text-left text-xs text-slate-500 uppercase tracking-wide">
              <th className="px-2 pb-3 font-medium">Patient Name</th>
              <th className="px-2 pb-3 font-medium">Doctor</th>
              <th className="px-2 pb-3 font-medium">Date</th>
              <th className="px-2 pb-3 font-medium">Status</th>
              <th className="px-2 pb-3 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((appt) => (
              <tr
                key={appt.id}
                className="border-t border-white/5 hover:bg-white/[0.03] transition-colors"
              >
                <td className="px-2 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="grid place-items-center h-8 w-8 rounded-full bg-gradient-to-br from-vital-teal/30 to-vital-indigo/30 text-xs font-semibold text-white">
                      {appt.patient.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <span className="text-slate-200 font-medium">{appt.patient}</span>
                  </div>
                </td>
                <td className="px-2 py-3.5 text-slate-400">{appt.doctor}</td>
                <td className="px-2 py-3.5 text-slate-400">
                  {appt.date} <span className="text-slate-600">·</span> {appt.time}
                </td>
                <td className="px-2 py-3.5">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${statusStyles[appt.status]}`}
                  >
                    {appt.status}
                  </span>
                </td>
                <td className="px-2 py-3.5 relative text-right">
                  <button
                    onClick={() => setOpenMenu(openMenu === appt.id ? null : appt.id)}
                    className="focus-ring rounded-lg p-1.5 text-slate-500 hover:text-slate-200 hover:bg-white/5"
                    aria-label="Row actions"
                  >
                    <MoreVertical size={16} />
                  </button>
                  {openMenu === appt.id && (
                    <div className="absolute right-2 top-10 z-10 glass rounded-lg py-1.5 w-36 text-left shadow-glass">
                      <button className="w-full px-3 py-1.5 text-xs text-slate-300 hover:bg-white/5 text-left">
                        View details
                      </button>
                      <button className="w-full px-3 py-1.5 text-xs text-slate-300 hover:bg-white/5 text-left">
                        Reschedule
                      </button>
                      <button className="w-full px-3 py-1.5 text-xs text-vital-rose hover:bg-white/5 text-left">
                        Cancel
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center text-slate-500 py-8 text-sm">
                  No appointments match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
