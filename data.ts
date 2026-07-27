export type AppointmentStatus = "Confirmed" | "Pending" | "Completed" | "Cancelled";

export interface Appointment {
  id: string;
  patient: string;
  doctor: string;
  date: string;
  time: string;
  status: AppointmentStatus;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: "info" | "warning" | "success" | "emergency";
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  condition: string;
  admitted: string;
}

export const admissionsTrend = [
  { month: "Jan", admissions: 62, discharges: 54 },
  { month: "Feb", admissions: 78, discharges: 66 },
  { month: "Mar", admissions: 71, discharges: 70 },
  { month: "Apr", admissions: 95, discharges: 80 },
  { month: "May", admissions: 88, discharges: 85 },
  { month: "Jun", admissions: 104, discharges: 92 },
  { month: "Jul", admissions: 118, discharges: 101 },
];

export const departmentData = [
  { name: "Cardiology", value: 186, color: "#fb7185" },
  { name: "Neurology", value: 142, color: "#818cf8" },
  { name: "Pediatrics", value: 128, color: "#2dd4bf" },
  { name: "Orthopedics", value: 96, color: "#fbbf24" },
  { name: "General", value: 154, color: "#34d399" },
];

export const initialAppointments: Appointment[] = [
  { id: "AP-1042", patient: "Ananya Rao", doctor: "Dr. Meera Nair", date: "2026-07-27", time: "09:30 AM", status: "Confirmed" },
  { id: "AP-1043", patient: "Rohit Sharma", doctor: "Dr. Arvind Kapoor", date: "2026-07-27", time: "10:15 AM", status: "Pending" },
  { id: "AP-1044", patient: "Kavya Iyer", doctor: "Dr. Sana Sheikh", date: "2026-07-27", time: "11:00 AM", status: "Completed" },
  { id: "AP-1045", patient: "Vikram Singh", doctor: "Dr. Meera Nair", date: "2026-07-27", time: "01:30 PM", status: "Cancelled" },
  { id: "AP-1046", patient: "Priya Desai", doctor: "Dr. Farhan Ali", date: "2026-07-27", time: "02:45 PM", status: "Confirmed" },
  { id: "AP-1047", patient: "Nikhil Menon", doctor: "Dr. Arvind Kapoor", date: "2026-07-27", time: "03:30 PM", status: "Pending" },
];

export const initialNotifications: Notification[] = [
  { id: "N-1", title: "Emergency admitted", message: "Trauma case arriving in Bay 3, ETA 5 min.", time: "2 min ago", type: "emergency" },
  { id: "N-2", title: "Lab results ready", message: "Blood panel for Rohit Sharma is ready for review.", time: "18 min ago", type: "info" },
  { id: "N-3", title: "Bed availability low", message: "ICU at 92% capacity — 2 beds remaining.", time: "42 min ago", type: "warning" },
  { id: "N-4", title: "Surgery completed", message: "Dr. Sana Sheikh finished appendectomy successfully.", time: "1 hr ago", type: "success" },
  { id: "N-5", title: "New patient registered", message: "Kavya Iyer completed intake for Cardiology.", time: "2 hr ago", type: "info" },
];

export const initialPatients: Patient[] = [
  { id: "PT-3391", name: "Ananya Rao", age: 34, gender: "Female", condition: "Hypertension", admitted: "2026-07-20" },
  { id: "PT-3392", name: "Rohit Sharma", age: 45, gender: "Male", condition: "Post-op recovery", admitted: "2026-07-22" },
  { id: "PT-3393", name: "Kavya Iyer", age: 28, gender: "Female", condition: "Appendicitis", admitted: "2026-07-24" },
];
