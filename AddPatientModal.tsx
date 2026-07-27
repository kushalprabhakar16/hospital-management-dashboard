"use client";

import { useState } from "react";
import { Plus, X, UserPlus } from "lucide-react";
import { Patient } from "@/lib/data";

export default function AddPatientModal({
  onAdd,
}: {
  onAdd: (patient: Patient) => void;
}) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "Female",
    condition: "",
  });
  const [error, setError] = useState("");

  function reset() {
    setForm({ name: "", age: "", gender: "Female", condition: "" });
    setError("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name.trim() || !form.age.trim() || !form.condition.trim()) {
      setError("Please fill in every field.");
      return;
    }
    const newPatient: Patient = {
      id: `PT-${Math.floor(1000 + Math.random() * 9000)}`,
      name: form.name.trim(),
      age: Number(form.age),
      gender: form.gender,
      condition: form.condition.trim(),
      admitted: new Date().toISOString().slice(0, 10),
    };
    onAdd(newPatient);
    reset();
    setOpen(false);
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="focus-ring group flex items-center gap-2 rounded-xl bg-gradient-to-br from-vital-teal to-vital-indigo px-4 py-2.5 text-sm font-semibold text-base-950 shadow-glow-teal transition-transform hover:scale-[1.03] active:scale-[0.98]"
        aria-label="Add patient"
      >
        <Plus size={17} strokeWidth={2.5} />
        Add Patient
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 animate-fade-in"
          onClick={() => {
            setOpen(false);
            reset();
          }}
        >
          <div
            className="glass w-full max-w-md rounded-2xl p-6 shadow-glass"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <div className="grid place-items-center h-9 w-9 rounded-xl bg-gradient-to-br from-vital-teal/20 to-vital-indigo/20 text-vital-teal">
                  <UserPlus size={18} />
                </div>
                <h3 className="font-display font-semibold text-white text-lg">
                  Add New Patient
                </h3>
              </div>
              <button
                onClick={() => {
                  setOpen(false);
                  reset();
                }}
                className="focus-ring rounded-lg p-1.5 text-slate-500 hover:text-slate-200 hover:bg-white/5"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label className="text-xs font-medium text-slate-400 mb-1.5 block">
                  Full name
                </label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Aarav Mehta"
                  className="focus-ring w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-slate-400 mb-1.5 block">
                    Age
                  </label>
                  <input
                    value={form.age}
                    onChange={(e) => setForm({ ...form, age: e.target.value.replace(/\D/g, "") })}
                    placeholder="e.g. 32"
                    inputMode="numeric"
                    className="focus-ring w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-400 mb-1.5 block">
                    Gender
                  </label>
                  <select
                    value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}
                    className="focus-ring w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-slate-200 outline-none"
                  >
                    <option className="bg-base-900" value="Female">Female</option>
                    <option className="bg-base-900" value="Male">Male</option>
                    <option className="bg-base-900" value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs font-medium text-slate-400 mb-1.5 block">
                  Condition / Reason for visit
                </label>
                <input
                  value={form.condition}
                  onChange={(e) => setForm({ ...form, condition: e.target.value })}
                  placeholder="e.g. Routine checkup"
                  className="focus-ring w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2.5 text-sm text-slate-200 placeholder:text-slate-500 outline-none"
                />
              </div>

              {error && <p className="text-xs text-vital-rose">{error}</p>}

              <div className="flex gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    reset();
                  }}
                  className="focus-ring flex-1 rounded-xl border border-white/10 py-2.5 text-sm font-medium text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="focus-ring flex-1 rounded-xl bg-gradient-to-br from-vital-teal to-vital-indigo py-2.5 text-sm font-semibold text-base-950 shadow-glow-teal hover:scale-[1.02] transition-transform"
                >
                  Save patient
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
