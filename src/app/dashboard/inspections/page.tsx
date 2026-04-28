"use client";

import { Search, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { inspections } from "@/lib/data";

const statusConfig = {
  in_progress: { label: "In Progress", color: "bg-warning/20 text-warning", icon: Clock },
  completed: { label: "Completed", color: "bg-success/20 text-success", icon: CheckCircle },
  pending: { label: "Pending", color: "bg-text-muted/20 text-text-muted", icon: AlertCircle },
};

export default function InspectionsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Inspections</h1>
          <p className="text-sm text-text-secondary mt-1">Player check system with RCC integration</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg text-sm font-medium transition-colors">
          <Search className="w-4 h-4" />
          New inspection
        </button>
      </div>

      <div className="space-y-3">
        {inspections.map((inspection) => {
          const status = statusConfig[inspection.status];
          const StatusIcon = status.icon;
          return (
            <div key={inspection.id} className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5 hover:border-border-hover transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-bg-secondary flex items-center justify-center text-sm font-medium text-text-secondary">
                    {inspection.player[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-text-primary">{inspection.player}</div>
                    <div className="text-xs font-mono text-text-muted">{inspection.steamId}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-xs text-text-muted">{inspection.server}</div>
                    <div className="text-xs text-text-muted">{inspection.time}</div>
                  </div>
                  <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium ${status.color}`}>
                    <StatusIcon className="w-3.5 h-3.5" />
                    {status.label}
                  </span>
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-4 text-xs text-text-muted">
                  <span>Initiated by: <span className="text-text-secondary">{inspection.initiatedBy}</span></span>
                  <span>RCC: <span className="text-text-secondary">{inspection.rccStatus}</span></span>
                </div>
                {inspection.status === "in_progress" && (
                  <button className="text-xs text-accent-blue hover:text-accent-blue-hover transition-colors font-medium">
                    View details
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
