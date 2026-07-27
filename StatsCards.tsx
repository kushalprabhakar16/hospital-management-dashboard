"use client";

import { Users, Stethoscope, CalendarCheck2, Siren, ArrowUpRight, ArrowDownRight } from "lucide-react";

interface StatCard {
  label: string;
  value: string;
  delta: string;
  trend: "up" | "down";
  icon: React.ElementType;
  accent: string;
  glow: string;
}

export default function StatsCards({
  totalPatients,
  emergencyCases,
}: {
  totalPatients: number;
  emergencyCases: number;
}) {
  const stats: StatCard[] = [
    {
      label: "Total Patients",
      value: totalPatients.toLocaleString(),
      delta: "+4.2%",
      trend: "up",
      icon: Users,
      accent: "from-vital-teal/20 to-vital-teal/0 text-vital-teal",
      glow: "shadow-glow-teal",
    },
    {
      label: "Available Doctors",
      value: "24",
      delta: "+2",
      trend: "up",
      icon: Stethoscope,
      accent: "from-vital-indigo/20 to-vital-indigo/0 text-vital-indigo",
      glow: "shadow-glow-indigo",
    },
    {
      label: "Today's Appointments",
      value: "58",
      delta: "-3.1%",
      trend: "down",
      icon: CalendarCheck2,
      accent: "from-vital-amber/20 to-vital-amber/0 text-vital-amber",
      glow: "",
    },
    {
      label: "Emergency Cases",
      value: emergencyCases.toString(),
      delta: "+1",
      trend: "up",
      icon: Siren,
      accent: "from-vital-rose/20 to-vital-rose/0 text-vital-rose",
      glow: "shadow-glow-rose",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map(({ label, value, delta, trend, icon: Icon, accent, glow }) => (
        <div
          key={label}
          className={`glass glass-hover rounded-2xl p-5 relative overflow-hidden animate-fade-in`}
        >
          <div className={`absolute -top-6 -right-6 h-24 w-24 rounded-full bg-gradient-to-br ${accent} blur-2xl`} />
          <div className="relative flex items-start justify-between">
            <div className={`grid place-items-center h-11 w-11 rounded-xl bg-gradient-to-br ${accent} ${glow}`}>
              <Icon size={20} strokeWidth={2} />
            </div>
            <span
              className={`flex items-center gap-0.5 text-xs font-medium rounded-full px-2 py-1 ${
                trend === "up" ? "text-vital-emerald bg-vital-emerald/10" : "text-vital-rose bg-vital-rose/10"
              }`}
            >
              {trend === "up" ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
              {delta}
            </span>
          </div>
          <p className="relative mt-4 text-3xl font-display font-semibold text-white">{value}</p>
          <p className="relative mt-1 text-sm text-slate-400">{label}</p>
        </div>
      ))}
    </div>
  );
}
