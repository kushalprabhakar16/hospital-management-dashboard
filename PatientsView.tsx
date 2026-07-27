"use client";

import { Patient } from "@/lib/data";
import AddPatientModal from "./AddPatientModal";

export default function PatientsView({
  patients,
  onAdd,
}: {
  patients: Patient[];
  onAdd: (p: Patient) => void;
}) {
  return (
    <div className="glass rounded-2xl p-5 animate-fade-in">
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <div>
          <h3 className="font-display font-semibold text-white text-lg">Patient Records</h3>
          <p className="text-xs text-slate-500 mt-0.5">{patients.length} patients on file</p>
        </div>
        <AddPatientModal onAdd={onAdd} />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="text-left text-xs text-slate-500 uppercase tracking-wide">
              <th className="pb-3 font-medium">ID</th>
              <th className="pb-3 font-medium">Name</th>
              <th className="pb-3 font-medium">Age</th>
              <th className="pb-3 font-medium">Gender</th>
              <th className="pb-3 font-medium">Condition</th>
              <th className="pb-3 font-medium">Admitted</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((p) => (
              <tr key={p.id} className="border-t border-white/5 hover:bg-white/[0.03]">
                <td className="py-3.5 text-slate-500">{p.id}</td>
                <td className="py-3.5 text-slate-200 font-medium">{p.name}</td>
                <td className="py-3.5 text-slate-400">{p.age}</td>
                <td className="py-3.5 text-slate-400">{p.gender}</td>
                <td className="py-3.5 text-slate-400">{p.condition}</td>
                <td className="py-3.5 text-slate-400">{p.admitted}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
