"use client";

import { Bell, Siren, Info, CheckCircle2, AlertTriangle } from "lucide-react";
import { Notification } from "@/lib/data";

const typeConfig: Record<
  Notification["type"],
  { icon: React.ElementType; color: string }
> = {
  emergency: { icon: Siren, color: "text-vital-rose bg-vital-rose/10" },
  info: { icon: Info, color: "text-vital-indigo bg-vital-indigo/10" },
  success: { icon: CheckCircle2, color: "text-vital-emerald bg-vital-emerald/10" },
  warning: { icon: AlertTriangle, color: "text-vital-amber bg-vital-amber/10" },
};

export default function NotificationsPanel({
  notifications,
}: {
  notifications: Notification[];
}) {
  return (
    <div className="glass glass-hover rounded-2xl p-5 animate-fade-in h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Bell size={17} className="text-slate-400" />
          <h3 className="font-display font-semibold text-white">Notifications</h3>
        </div>
        <span className="text-xs font-medium text-vital-teal bg-vital-teal/10 rounded-full px-2 py-0.5">
          {notifications.length} new
        </span>
      </div>

      <div className="flex flex-col gap-2 max-h-[340px] overflow-y-auto pr-1">
        {notifications.map((n) => {
          const { icon: Icon, color } = typeConfig[n.type];
          return (
            <div
              key={n.id}
              className="flex gap-3 rounded-xl p-3 hover:bg-white/[0.04] transition-colors cursor-pointer"
            >
              <div className={`grid place-items-center h-9 w-9 shrink-0 rounded-lg ${color}`}>
                <Icon size={16} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-200 truncate">{n.title}</p>
                <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{n.message}</p>
                <p className="text-[11px] text-slate-600 mt-1">{n.time}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
