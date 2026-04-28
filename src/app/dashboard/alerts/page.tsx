"use client";

import { useState } from "react";
import { Shield, Globe, AlertTriangle, Eye, ChevronDown } from "lucide-react";
import { alerts } from "@/lib/data";

const typeConfig = {
  vpn: { label: "VPN Detected", icon: Globe, color: "bg-danger/20 text-danger" },
  cross_ban: { label: "Cross-Ban", icon: Shield, color: "bg-warning/20 text-warning" },
  suspicious: { label: "Suspicious", icon: AlertTriangle, color: "bg-info/20 text-info" },
  restricted: { label: "Restricted Profile", icon: Eye, color: "bg-text-muted/20 text-text-secondary" },
};

const severityColors = {
  high: "border-l-danger",
  medium: "border-l-warning",
  low: "border-l-text-muted",
};

export default function AlertsPage() {
  const [severityFilter, setSeverityFilter] = useState("all");

  const filtered = alerts.filter((a) =>
    severityFilter === "all" || a.severity === severityFilter
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Alerts</h1>
          <p className="text-sm text-text-secondary mt-1">Automatic alerts for suspicious activity</p>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="relative">
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="appearance-none pl-4 pr-10 py-2.5 bg-bg-card rounded-lg border border-border text-sm text-text-secondary focus:outline-none focus:border-accent-blue/50 cursor-pointer"
          >
            <option value="all">All severity</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((alert) => {
          const config = typeConfig[alert.type];
          const Icon = config.icon;
          return (
            <div key={alert.id} className={`rounded-xl border border-border border-l-4 ${severityColors[alert.severity]} bg-bg-card backdrop-blur-xl p-5 hover:border-border-hover transition-all`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${config.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-medium uppercase ${config.color}`}>
                        {config.label}
                      </span>
                      <span className="text-sm font-medium text-text-primary">{alert.player}</span>
                    </div>
                    <div className="text-sm text-text-secondary mt-1">{alert.message}</div>
                    <div className="text-xs font-mono text-text-muted mt-1">{alert.steamId}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-text-muted">{alert.server}</div>
                  <div className="text-xs text-text-muted">{alert.time}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
