"use client";

import {
  LayoutDashboard,
  Stethoscope,
  Users,
  CalendarClock,
  Receipt,
  FileBarChart,
  Activity,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Doctors", icon: Stethoscope },
  { label: "Patients", icon: Users },
  { label: "Appointments", icon: CalendarClock },
  { label: "Billing", icon: Receipt },
  { label: "Reports", icon: FileBarChart },
];

export default function Sidebar({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (label: string) => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const NavList = (
    <nav className="flex flex-col gap-1.5 mt-8">
      {navItems.map(({ label, icon: Icon }) => {
        const isActive = active === label;
        return (
          <button
            key={label}
            onClick={() => {
              onSelect(label);
              setMobileOpen(false);
            }}
            className={`focus-ring group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
              isActive
                ? "bg-white/10 text-white shadow-glow-teal"
                : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
            }`}
          >
            {isActive && (
              <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-full bg-vital-teal" />
            )}
            <Icon size={18} strokeWidth={2} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between glass px-4 py-3">
        <div className="flex items-center gap-2">
          <Activity className="text-vital-teal" size={22} />
          <span className="font-display font-semibold text-white">Pulse</span>
        </div>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="focus-ring rounded-lg p-2 text-slate-300"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-screen w-64 glass border-r border-white/5 px-5 py-7 z-30">
        <div className="flex items-center gap-2.5 px-1">
          <div className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-vital-teal to-vital-indigo shadow-glow-teal">
            <Activity className="text-base-950" size={19} strokeWidth={2.5} />
          </div>
          <div>
            <p className="font-display font-semibold text-white leading-none">Pulse</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Hospital OS</p>
          </div>
        </div>
        {NavList}

        <div className="mt-auto glass rounded-xl p-4">
          <p className="text-xs text-slate-400 leading-relaxed">
            System status
          </p>
          <div className="flex items-center gap-2 mt-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vital-emerald opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-vital-emerald" />
            </span>
            <p className="text-xs font-medium text-slate-300">All systems operational</p>
          </div>
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-black/60" onClick={() => setMobileOpen(false)}>
          <aside
            className="glass h-full w-72 px-5 py-7 animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 px-1 mt-10">
              <div className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-vital-teal to-vital-indigo">
                <Activity className="text-base-950" size={19} strokeWidth={2.5} />
              </div>
              <p className="font-display font-semibold text-white">Pulse</p>
            </div>
            {NavList}
          </aside>
        </div>
      )}
    </>
  );
}
