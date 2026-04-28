"use client";

import { ScrollText, Ban, LogOut, VolumeX, Undo, Search, Settings } from "lucide-react";
import { auditLog } from "@/lib/data";

const actionConfig: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string }> = {
  ban: { icon: Ban, color: "bg-danger/20 text-danger" },
  kick: { icon: LogOut, color: "bg-warning/20 text-warning" },
  mute: { icon: VolumeX, color: "bg-info/20 text-info" },
  unban: { icon: Undo, color: "bg-success/20 text-success" },
  inspect: { icon: Search, color: "bg-accent-blue/20 text-accent-blue" },
  config: { icon: Settings, color: "bg-text-muted/20 text-text-secondary" },
  dismiss: { icon: ScrollText, color: "bg-text-muted/20 text-text-muted" },
};

export default function AuditLogPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Audit Log</h1>
          <p className="text-sm text-text-secondary mt-1">Complete history of administrative actions</p>
        </div>
      </div>

      <div className="rounded-xl border border-border overflow-hidden bg-bg-card backdrop-blur-xl">
        <div className="divide-y divide-border/50">
          {auditLog.map((entry) => {
            const config = actionConfig[entry.action] || actionConfig.config;
            const Icon = config.icon;
            return (
              <div key={entry.id} className="flex items-center gap-4 px-5 py-4 hover:bg-white/[0.02] transition-colors">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${config.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-text-primary">{entry.admin}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-medium uppercase ${config.color}`}>
                      {entry.action}
                    </span>
                    <span className="text-sm text-text-secondary">{entry.target}</span>
                  </div>
                  <div className="text-xs text-text-muted mt-0.5">{entry.details}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xs text-text-muted">{entry.time}</div>
                  <div className="text-xs text-text-muted">{entry.date}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
