"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import StatsCards from "@/components/StatsCards";
import Charts from "@/components/Charts";
import AppointmentsTable from "@/components/AppointmentsTable";
import NotificationsPanel from "@/components/NotificationsPanel";
import AddPatientModal from "@/components/AddPatientModal";
import PatientsView from "@/components/PatientsView";
import {
  initialAppointments,
  initialNotifications,
  initialPatients,
  Patient,
} from "@/lib/data";
import { Search, Siren } from "lucide-react";

export default function Home() {
  const [active, setActive] = useState("Dashboard");
  const [patients, setPatients] = useState<Patient[]>(initialPatients);

  const emergencyCases = 6;

  function handleAddPatient(patient: Patient) {
    setPatients((prev) => [patient, ...prev]);
  }

  return (
    <div className="lg:pl-64">
      <Sidebar active={active} onSelect={setActive} />

      <main className="px-4 sm:px-6 lg:px-8 pt-20 lg:pt-8 pb-10 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-7">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              {active}
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              {active === "Dashboard"
                ? "Live overview of hospital operations — Sunday, July 27, 2026."
                : `Manage ${active.toLowerCase()} from a single place.`}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                placeholder="Search anything..."
                className="focus-ring bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 outline-none w-56"
              />
            </div>
            <AddPatientModal onAdd={handleAddPatient} />
          </div>
        </div>

        {active === "Dashboard" && (
          <div className="flex flex-col gap-5">
            <StatsCards totalPatients={patients.length + 1204} emergencyCases={emergencyCases} />

            <div className="flex items-center gap-2 glass rounded-xl px-4 py-3 border-l-2 border-l-vital-rose animate-fade-in">
              <Siren size={16} className="text-vital-rose shrink-0" />
              <p className="text-sm text-slate-300">
                <span className="font-semibold text-vital-rose">{emergencyCases} emergency cases</span>{" "}
                currently active — ICU capacity at 92%.
              </p>
            </div>

            <Charts />

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
              <div className="xl:col-span-2">
                <AppointmentsTable appointments={initialAppointments} />
              </div>
              <NotificationsPanel notifications={initialNotifications} />
            </div>
          </div>
        )}

        {active === "Patients" && (
          <PatientsView patients={patients} onAdd={handleAddPatient} />
        )}

        {active === "Appointments" && (
          <AppointmentsTable appointments={initialAppointments} />
        )}

        {(active === "Doctors" || active === "Billing" || active === "Reports") && (
          <div className="glass rounded-2xl p-10 text-center animate-fade-in">
            <p className="text-slate-400 text-sm">
              {active} module — plug in your data source here. This view follows the same
              glassmorphism layout as the rest of the dashboard.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
