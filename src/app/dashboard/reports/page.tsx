"use client";

import { useState } from "react";
import { ChevronDown, Ban, LogOut, X, Search } from "lucide-react";
import { reports } from "@/lib/data";

const statusColors = {
  pending: "bg-warning/20 text-warning",
  resolved: "bg-success/20 text-success",
  dismissed: "bg-text-muted/20 text-text-muted",
};

const sourceColors = {
  F7: "bg-accent-blue/20 text-accent-blue",
  UI: "bg-info/20 text-info",
  API: "bg-bg-secondary text-text-secondary",
};

export default function ReportsPage() {
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = reports.filter((r) =>
    statusFilter === "all" || r.status === statusFilter
  );

  const pendingCount = reports.filter(r => r.status === "pending").length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Reports</h1>
          <p className="text-sm text-text-secondary mt-1">{pendingCount} pending · {reports.length} total</p>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none pl-4 pr-10 py-2.5 bg-bg-card rounded-lg border border-border text-sm text-text-secondary focus:outline-none focus:border-accent-blue/50 cursor-pointer"
          >
            <option value="all">All statuses</option>
            <option value="pending">Pending</option>
            <option value="resolved">Resolved</option>
            <option value="dismissed">Dismissed</option>
          </select>
          <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map((report) => (
          <div key={report.id} className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5 hover:border-border-hover transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className={`px-2.5 py-1 rounded-md text-xs font-medium uppercase ${statusColors[report.status]}`}>
                  {report.status}
                </span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${sourceColors[report.source]}`}>
                  {report.source}
                </span>
                <span className="text-xs text-text-muted">{report.server} · {report.time}</span>
              </div>
              <div className="text-xs font-mono text-text-muted">#{report.id}</div>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-bg-secondary flex items-center justify-center text-xs font-medium text-text-secondary">
                  {report.reporter[0]}
                </div>
                <div>
                  <div className="text-sm font-medium text-text-primary">{report.reporter}</div>
                  <div className="text-[10px] font-mono text-text-muted">{report.reporterSteamId}</div>
                </div>
              </div>
              <span className="text-text-muted mx-2">→</span>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-danger/20 flex items-center justify-center text-xs font-medium text-danger">
                  {report.target[0]}
                </div>
                <div>
                  <div className="text-sm font-medium text-text-primary">{report.target}</div>
                  <div className="text-[10px] font-mono text-text-muted">{report.targetSteamId}</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-3">
              <span className="px-2 py-0.5 rounded text-xs bg-danger/15 text-danger font-medium">{report.reason}</span>
            </div>

            <p className="text-sm text-text-secondary mb-4">{report.message}</p>

            {report.status === "pending" && (
              <div className="flex items-center gap-2 pt-3 border-t border-border">
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-danger/20 text-danger rounded-lg text-xs font-medium hover:bg-danger/30 transition-colors">
                  <Ban className="w-3.5 h-3.5" /> Ban
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-warning/20 text-warning rounded-lg text-xs font-medium hover:bg-warning/30 transition-colors">
                  <LogOut className="w-3.5 h-3.5" /> Kick
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-accent-blue/20 text-accent-blue rounded-lg text-xs font-medium hover:bg-accent-blue/30 transition-colors">
                  <Search className="w-3.5 h-3.5" /> Inspect
                </button>
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-bg-secondary text-text-muted rounded-lg text-xs font-medium hover:bg-bg-secondary/80 transition-colors ml-auto border border-border">
                  <X className="w-3.5 h-3.5" /> Dismiss
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
